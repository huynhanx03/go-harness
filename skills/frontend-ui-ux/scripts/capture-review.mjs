#!/usr/bin/env node
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const args = process.argv.slice(2);
const values = (name) => {
  const found = [];
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === `--${name}` && args[i + 1] && !args[i + 1].startsWith('--')) found.push(args[i + 1]);
  }
  return found;
};
const get = (name, fallback = '') => values(name)[0] || fallback;
const usage = () => {
  console.error('usage: node scripts/capture-review.mjs --url <url> [--url <url>] [--project-root <path>] [--storage-state <path>] [--widths 320,360,390,768,1440] [--height 1000] [--wait-for <selector>] [--settle 300] [--output-dir <path>] [--channel chrome|msedge] [--color-scheme light|dark] [--full-page]');
};

const urls = values('url');
const projectRoot = resolve(get('project-root', process.cwd()));
const storageState = get('storage-state');
const widths = get('widths', '320,360,390,768,1440').split(',').map(Number);
const height = Number(get('height', '1000'));
const waitFor = get('wait-for');
const settle = Number(get('settle', '300'));
const channel = get('channel');
const colorScheme = get('color-scheme', 'light');
const fullPage = args.includes('--full-page');

if (!urls.length || widths.some((width) => !Number.isInteger(width) || width < 240 || width > 3840) || !Number.isInteger(height) || height < 320 || height > 4320 || !Number.isInteger(settle) || settle < 0 || settle > 10000 || !['light', 'dark'].includes(colorScheme)) {
  usage();
  process.exit(2);
}

function loadPlaywright() {
  const require = createRequire(join(projectRoot, 'package.json'));
  for (const name of ['playwright', '@playwright/test', 'playwright-core']) {
    try {
      return require(name);
    } catch {}
  }
  throw new Error(`Playwright was not found from ${projectRoot}. Install it in the target project or run this script from a project that already has Playwright.`);
}

function slug(url, index) {
  const path = new URL(url).pathname.split('/').filter(Boolean).join('-') || 'home';
  return `${String(index + 1).padStart(2, '0')}-${path.replace(/[^a-zA-Z0-9-]/g, '-').slice(0, 60)}`;
}

const outputDir = get('output-dir') ? resolve(get('output-dir')) : await mkdtemp(join(tmpdir(), 'frontend-ui-review-'));
await mkdir(outputDir, { recursive: true });

try {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true, ...(channel ? { channel } : {}) });
  const results = [];

  for (const [urlIndex, url] of urls.entries()) {
    for (const width of widths) {
      const page = await browser.newPage({
        viewport: { width, height },
        colorScheme,
        ...(storageState ? { storageState: resolve(storageState) } : {}),
      });
      const consoleErrors = [];
      const pageErrors = [];
      const requestFailures = [];
      const badResponses = [];

      page.on('console', (message) => {
        if (message.type() === 'error') consoleErrors.push(message.text());
      });
      page.on('pageerror', (error) => pageErrors.push(error.message));
      page.on('requestfailed', (request) => requestFailures.push({ url: request.url(), error: request.failure()?.errorText || 'request failed' }));
      page.on('response', (response) => {
        if (response.status() >= 400) badResponses.push({ status: response.status(), url: response.url() });
      });
      await page.addInitScript(() => {
        const review = { lcp: null, cls: 0, longTasks: [] };
        window.__frontendReview = review;
        const observe = (type, onEntry) => {
          try {
            new PerformanceObserver((list) => list.getEntries().forEach(onEntry)).observe({ type, buffered: true });
          } catch {}
        };
        observe('largest-contentful-paint', (entry) => { review.lcp = entry.startTime; });
        // Long tasks reach observers only; performance.getEntriesByType('longtask') is always empty.
        observe('longtask', (entry) => { review.longTasks.push(entry.duration); });
        // CLS is the worst burst of shifts: gaps under 1 s, at most 5 s long.
        let burst = { start: 0, end: 0, total: 0 };
        observe('layout-shift', (entry) => {
          if (entry.hadRecentInput) return;
          const joins = entry.startTime - burst.end < 1000 && entry.startTime - burst.start < 5000;
          burst = joins
            ? { ...burst, end: entry.startTime, total: burst.total + entry.value }
            : { start: entry.startTime, end: entry.startTime, total: entry.value };
          review.cls = Math.max(review.cls, burst.total);
        });
      });

      let navigationError = null;
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.evaluate(() => document.fonts?.ready);
      } catch (error) {
        navigationError = error.message;
      }

      let readyError = null;
      if (!navigationError) {
        try {
          if (waitFor) await page.locator(waitFor).first().waitFor({ state: 'visible', timeout: 15000 });
        } catch (error) {
          readyError = error.message;
        }
        if (settle) await page.waitForTimeout(settle);
      }

      let diagnostics = null;
      if (!navigationError) {
        diagnostics = await page.evaluate(() => {
          const nav = performance.getEntriesByType('navigation')[0];
          const paint = performance.getEntriesByType('paint');
          const images = [...document.images];
          const controls = [...document.querySelectorAll('button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"]')]
            .filter((element) => element.checkVisibility?.() ?? true);
          const describe = (element) => `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}`;
          const hasName = (element) => Boolean(
            element.getAttribute('aria-label')?.trim()
            || element.getAttribute('aria-labelledby')
            || element.getAttribute('title')?.trim()
            || element.labels?.length
            || element.innerText?.trim()
            || (/^(?:submit|button|reset)$/.test(element.type) && element.value?.trim())
            || [...element.querySelectorAll('img[alt], svg[aria-label]')].some((child) => child.getAttribute('alt')?.trim() || child.getAttribute('aria-label')?.trim()),
          );
          const resources = performance.getEntriesByType('resource');
          const scripts = resources.filter((resource) => resource.initiatorType === 'script' || /\.(?:m?js)(?:[?#]|$)/i.test(resource.name));
          const stylesheets = resources.filter((resource) => resource.initiatorType === 'css' || /\.css(?:[?#]|$)/i.test(resource.name));
          const longTasks = window.__frontendReview?.longTasks || [];
          const isSmallTarget = (element) => {
            const { width: targetWidth, height: targetHeight } = element.getBoundingClientRect();
            return targetWidth < 24 || targetHeight < 24;
          };
          return {
            title: document.title,
            viewportWidth: window.innerWidth,
            documentWidth: document.documentElement.scrollWidth,
            horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
            documentHeight: document.documentElement.scrollHeight,
            domNodes: document.getElementsByTagName('*').length,
            imageCount: images.length,
            imagesWithoutAlt: images.filter((image) => !image.hasAttribute('alt')).map((image) => image.currentSrc || image.src),
            brokenImages: images.filter((image) => image.complete && image.naturalWidth === 0 && image.src).map((image) => image.currentSrc || image.src),
            controlsWithoutName: controls.filter((control) => !hasName(control)).map(describe),
            targetsUnder24px: controls.filter(isSmallTarget).map(describe),
            resourceCount: resources.length,
            transferredBytes: resources.reduce((total, resource) => total + (resource.transferSize || 0), 0),
            scriptResourceCount: scripts.length,
            scriptTransferredBytes: scripts.reduce((total, resource) => total + (resource.transferSize || 0), 0),
            stylesheetResourceCount: stylesheets.length,
            stylesheetTransferredBytes: stylesheets.reduce((total, resource) => total + (resource.transferSize || 0), 0),
            longTaskCount: longTasks.length,
            longestTaskMs: Math.max(0, ...longTasks),
            domContentLoadedMs: nav?.domContentLoadedEventEnd || null,
            loadEventMs: nav?.loadEventEnd || null,
            firstContentfulPaintMs: paint.find((entry) => entry.name === 'first-contentful-paint')?.startTime || null,
            largestContentfulPaintMs: window.__frontendReview?.lcp || null,
            cumulativeLayoutShift: window.__frontendReview?.cls || 0,
          };
        });
        await page.screenshot({ path: join(outputDir, `${slug(url, urlIndex)}-${width}.png`), fullPage });
      }

      results.push({ url, width, colorScheme, navigationError, readyError, diagnostics, consoleErrors, pageErrors, requestFailures, badResponses });
      await page.close();
    }
  }

  await browser.close();
  const failed = results.filter((result) => result.navigationError || result.readyError);
  if (failed.length) process.exitCode = 1;
  const report = { outputDir, projectRoot, checkedAt: new Date().toISOString(), results };
  await writeFile(join(outputDir, 'review.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({ outputDir, screenshots: results.filter((result) => !result.navigationError).length, results }, null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
