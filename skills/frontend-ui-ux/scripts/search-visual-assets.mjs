#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CATALOG = join(ROOT, 'catalog');
const ARGS = process.argv.slice(2);
const get = (name, fallback = '') => {
  const i = ARGS.indexOf(`--${name}`);
  return i >= 0 && ARGS[i + 1] && !ARGS[i + 1].startsWith('--') ? ARGS[i + 1] : fallback;
};
const has = (name) => ARGS.includes(`--${name}`);
const usage = () => {
  console.error('usage: node scripts/search-visual-assets.mjs --domain theme|photo|effect|diagram|background --query "<terms>" [--n 3] [--genre <genre>] [--ratio landscape|portrait|square] [--budget light|all] [--json]');
};
const domain = get('domain');
const query = get('query').trim();
const n = Number(get('n', '3'));
const genre = get('genre').trim().toLowerCase();
const ratio = get('ratio').trim().toLowerCase();
const budget = get('budget', 'light').trim().toLowerCase();
const jsonOutput = has('json');
const staticRequested = domain === 'effect' && /\b(?:static|still|motionless|no[-\s]motion|non[-\s]animated)\b/i.test(query);
const validDomains = new Set(['theme', 'photo', 'effect', 'diagram', 'background']);

if (!validDomains.has(domain) || !query || !Number.isInteger(n) || n < 1 || n > 20 || !['light', 'all'].includes(budget) || (ratio && !['landscape', 'portrait', 'square'].includes(ratio))) {
  usage();
  process.exit(2);
}

const normalize = (value) => String(value || '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase();
const words = (value) => normalize(value).match(/[\p{L}\p{N}]+/gu) || [];
const stop = new Set(['a', 'an', 'and', 'for', 'from', 'in', 'into', 'of', 'on', 'or', 'the', 'to', 'with', 'website', 'page', 'design']);
const terms = [...new Set(words(query).filter((word) => word.length > 2 && !stop.has(word)))];
const overlap = (item, fields) => {
  const blob = normalize(fields.filter(Boolean).join(' '));
  const tokens = new Set(words(blob));
  const hits = terms.filter((term) => tokens.has(term) || blob.includes(term));
  const phrase = normalize(query);
  const phraseMatch = phrase.length > 4 && blob.includes(phrase);
  return { score: hits.length * 2 + (phraseMatch ? 4 : 0), hits };
};
const readJson = (file) => JSON.parse(readFileSync(join(CATALOG, file), 'utf8'));

function readTheme(file) {
  const source = readFileSync(join(CATALOG, 'themes', file), 'utf8');
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
  if (!match) return null;
  const header = Object.fromEntries(match[1].split(/\r?\n/).map((line) => {
    const colon = line.indexOf(':');
    return colon < 0 ? [] : [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
  }).filter((entry) => entry.length === 2));
  return { ...header, file: `catalog/themes/${file}` };
}

function sourceItems() {
  if (domain === 'theme') {
    return readdirSync(join(CATALOG, 'themes')).filter((file) => file.endsWith('.md') && file !== 'README.md').map(readTheme).filter(Boolean);
  }
  if (domain === 'photo') return readJson('photos.json').photos;
  if (domain === 'effect') return readJson('taste/effects.json').effects;
  if (domain === 'diagram') return Object.entries(readJson('taste/diagrams.json').presets).map(([id, item]) => ({ id, ...item }));
  if (domain === 'background') return readJson('taste/backgrounds.json').grounds;
  return [];
}

function fields(item) {
  if (domain === 'theme') return [item.name, item.genre, item.paper, item.display, item.accent, item.posture, item.keywords, item.material, item.photo, item.pictured];
  if (domain === 'photo') return [item.subject, item.tags?.join(' '), item.cat, item.tone, item.temp, item.people];
  if (domain === 'effect') return [item.id, item.name, item.family, item.look, item.motion, item.bestOn?.join(' '), item.palettes?.join(' ')];
  if (domain === 'diagram') return [item.id, item.layout, item.alt, item.types?.join(' '), JSON.stringify(item)];
  return [item.id, item.name, item.kind, item.mood, item.where, item.roles?.join(' '), item.types?.join(' '), item.animated ? 'animated motion' : 'static still'];
}

let items = sourceItems();
if (domain === 'theme' && genre) items = items.filter((item) => item.genre === genre);
if (domain === 'photo' && ratio) items = items.filter((item) => {
  const aspect = item.w / item.h;
  return ratio === 'landscape' ? aspect >= 1.2 : ratio === 'portrait' ? aspect <= 0.82 : aspect > 0.82 && aspect < 1.2;
});
if (domain === 'effect' && budget === 'light') items = items.filter((item) => item.cost === 'low');
if (staticRequested) items = items.filter((item) => item.motion === 'still');

const minimumHits = terms.length >= 3 && (domain === 'photo' || staticRequested) ? 2 : 1;
let results = items.map((item) => ({ item, ...overlap(item, fields(item)) }))
  .filter((result) => result.score > 0 && result.hits.length >= minimumHits)
  .sort((a, b) => b.score - a.score || String(a.item.name || a.item.id).localeCompare(String(b.item.name || b.item.id)));

if (domain === 'theme') {
  const selected = [];
  const axes = (item) => `${item.paper?.split(/\s+/)[0]}/${item.display?.split(/\s+/)[0]}/${item.accent?.split(/\s+/)[0]}`;
  for (const result of results) {
    if (selected.length >= n) break;
    if (!selected.some((pick) => axes(pick.item) === axes(result.item))) selected.push(result);
  }
  for (const result of results) {
    if (selected.length >= n) break;
    if (!selected.includes(result)) selected.push(result);
  }
  results = selected;
} else {
  results = results.slice(0, n);
}

if (!results.length) {
  console.error(`No ${domain} catalog matches for: ${query}`);
  console.error('Retry once with broader product or material terms. Do not invent a catalog match.');
  process.exit(1);
}

function outputItem({ item, score, hits }) {
  if (domain === 'theme') return {
    name: item.name,
    slug: item.slug,
    genre: item.genre,
    axes: `${item.paper} / ${item.display} / ${item.accent}`,
    material: item.material,
    keywords: item.keywords,
    recipe: item.file,
    matched: hits,
    score,
  };
  if (domain === 'photo') return {
    subject: item.subject,
    url: item.file,
    source: item.page,
    author: item.author,
    license: item.license,
    dimensions: `${item.w}x${item.h}`,
    category: item.cat,
    matched: hits,
    score,
  };
  if (domain === 'effect') return {
    name: item.name,
    id: item.id,
    description: item.look,
    bestOn: item.bestOn,
    motion: item.motion,
    catalogCost: item.cost,
    palettes: item.palettes,
    matched: hits,
    score,
    implementationNote: 'Metadata only. The source runtime is not bundled; implement a project-native equivalent and measure it before shipping.',
  };
  if (domain === 'diagram') return {
    id: item.id,
    layout: item.layout,
    description: item.alt,
    types: item.types,
    matched: hits,
    score,
    implementationNote: 'Structural reference only. Replace every label, icon, and value with verified product content.',
  };
  return {
    name: item.name,
    id: item.id,
    mood: item.mood,
    roles: item.roles,
    types: item.types,
    animated: item.animated,
    catalogWeight: item.weight,
    matched: hits,
    score,
    implementationNote: 'Taste runtime classes are not bundled; treat this as visual research and implement only when it fits the product.',
  };
}

const output = results.map(outputItem);
if (jsonOutput) {
  process.stdout.write(`${JSON.stringify({ domain, query, results: output }, null, 2)}\n`);
} else {
  console.log(`# ${domain} catalog matches for “${query}”`);
  output.forEach((item, index) => {
    console.log(`\n## ${index + 1}. ${item.name || item.subject || item.id} ${item.id && item.name ? `(${item.id})` : ''}`);
    for (const [key, value] of Object.entries(item)) {
      if (['name', 'subject', 'id', 'score'].includes(key) || value == null || key === 'matched') continue;
      console.log(`- ${key}: ${Array.isArray(value) ? value.join(', ') : value}`);
    }
    console.log(`- matched: ${item.matched.join(', ')}`);
  });
}
