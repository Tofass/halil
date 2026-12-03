# FahriYOS.EDU design system

Soft direction, chosen by the owner from the MotionSites "Mostar Guide" style. Every page reads this file and `src/styles/tokens.css`.

## Idea

A warm evening in Istanbul that leads into a calm, clear school. The first screen is the owner's photograph of the Galata bridge with cream type over it; everything below is soft cream with black type, and burgundy marks only what matters.

## Colour (all in `src/styles/tokens.css`)

- Paper: `--color-paper` (cream close to white), `--color-paper-2` for soft bands, `--color-surface` for cards.
- Ink: `--color-ink` for text, `--color-ink-2` and `--color-muted` for secondary text.
- Accent: `--color-accent` (burgundy) for the main action, prices, picked answers and numbers that matter.
- Over the photograph: `--color-on-photo` for text and `--color-photo-shade` for the shade.
- No dark theme, no blue, no gradients except the shade over the photograph.

## Type

- Headings: Prata 400. Never bold, never huge: h1 tops out around 76px, h2 around 52px.
- Body and labels: Golos Text 400, 500 and 600, sentence case.

## Shapes

- Buttons are pills (`--radius-pill`). Cards have 24px corners (`--radius-card`) and one soft shadow (`--shadow-card`). Inner tiles use 14 to 16px.
- No hard black rules or square frames. Parts are told apart by soft bands and space.
- Answer options carry a small lettered tile that fills burgundy when picked.

## Motion

- The first-screen photograph drifts slowly on scroll; each block fades up once. Transform and opacity only.
- Everything is visible without JavaScript and under reduced motion.

## Rules for new pages

- One filled burgundy button per screen; other buttons are cream pills.
- Never invent a number, a quote or a logo.
- Check with `node <hallmark>/scripts/sloplint.mjs src --genre editorial --render --tier floor --url <page>`.
