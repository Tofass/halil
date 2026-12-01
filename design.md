# FahriYOS.EDU design system

Locked after the Hallmark redesign. Every page reads this file and `src/styles/tokens.css`.

## Idea

The site is an exam paper and burgundy is the teacher's pen. Paper, black type, and one colour that marks what matters: the current answer, a pick, a price, the main action.

## Colour (all in `src/styles/tokens.css`)

- Paper: `--color-paper` (cream close to white), `--color-paper-2` for bands, `--color-paper-3` for fills.
- Ink: `--color-ink` for text and rules, `--color-ink-2` and `--color-muted` for secondary text.
- Accent: `--color-accent` (burgundy). Use it only for prices, the primary button, the current row and picked answers. Never for labels, icons or decoration.
- No dark theme, no blue, no gradients.

## Type

- Display: Fira Sans Extra Condensed 800, sentence case, for h1, h2 and large figures.
- Body: Golos Text 400 and 600. Labels are body text one step smaller, never capitals.
- Outlier: PT Serif, for the text of an exam task and nothing else.
- Three weights only: 400, 600, 800.

## Surfaces

- Rules, not boxes: a 2px ink rule opens a block, 1px rules part rows. Corners are 2px or square.
- Photographs sit in a hairline ink frame with a caption below.
- Answers and choices are lettered circles (A to E) that fill burgundy when picked.
- One column gap (`--gap-columns`), one container (`--container`).

## Rules for new pages

- No eyebrow labels above headings, no numbered section labels, no cards inside cards.
- One filled burgundy button per screen; other buttons are outlined in ink.
- Never invent a number, a quote or a logo.
- Check with `node <hallmark>/scripts/sloplint.mjs src --genre editorial --render --url <page>`.
