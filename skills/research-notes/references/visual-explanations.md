# Visual Explanations

Use a visual when spatial structure, sequence, comparison, causality, quantities, or relationships are easier to understand at a glance than in prose. A visual is part of the explanation and must be as accurate as the text around it.

## Choose the form for the question

- Use a **diagram** for parts, boundaries, relationships, states, or data flow.
- Use a **sequence or timeline** for events, ordering, retries, or change over time.
- Use a **chart** when values, distributions, trends, uncertainty, or comparisons matter.
- Use a **table** for aligned comparisons, definitions, or exact values.
- Use a **worked trace** when a small sequence of concrete state changes is clearer than a diagram.
- Use prose when a visual would add decoration without reducing the reader's effort.

Choose the simplest representation that preserves the meaning. Do not require a specific library, rendering engine, diagram syntax, or image-generation tool. Follow the repository's available formats when publishing.

## Make the visual truthful

For every visual, identify its source of truth: cited data, inspected system behavior, a stated model, or an illustrative scenario. Label the visual accordingly.

For empirical or quantitative visuals:

- preserve the original values and transformation path;
- label axes, units, denominator, population, time window, and grouping where relevant;
- define error bars, intervals, sample size, and independent unit when shown;
- use a scale and baseline that support the intended comparison;
- do not infer zero or absence from missing, censored, filtered, or unobserved values;
- distinguish estimates, observations, predictions, and simulated values.

For conceptual visuals:

- define what nodes, shapes, arrows, colors, and boundaries mean;
- use causal arrows only when the evidence supports causality;
- keep chronology, direction, ownership, and cardinality accurate;
- do not remove a qualification from prose by drawing an unconditional arrow or boundary;
- label illustrative examples so they cannot be mistaken for measured results.

Color must not be the only carrier of meaning. Keep labels readable, supply a text equivalent, and ensure the figure remains understandable in grayscale or for readers who cannot distinguish the chosen colors.

## Connect the visual to the note

Introduce the question the visual answers. Explain non-obvious choices in the caption or nearby prose. Keep the legend, labels, and annotations consistent with the source and surrounding explanation.

Use alt text or an equivalent accessible description that communicates the information needed to understand the visual. For a complex figure, provide a concise summary plus an adjacent data table or detailed explanation when readers need exact values or relationships.

When rendering or previewing is available and authorized, inspect the final size and state. Check for clipped labels, unreadable legends, broken references, misleading proportions, and differences between the rendered figure and its source data. If it was not rendered, do not claim visual verification.

## Avoid visual overclaim

A polished diagram does not verify the underlying facts. A syntactically valid chart does not establish the analysis is correct. A model or simulation may clarify a hypothesis without proving that it describes the world. Keep the validation statement matched to the evidence actually checked.
