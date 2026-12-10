// Build-time typography for Russian text: keeps short words, dashes, numbers and
// "TR-YÖS" from being split across lines. Used on the built HTML (astro.config.mjs)
// and on strings that scripts put on the page (the mini-test questions).
const NB = " ";
// One- and two-letter words that stick to the next word. Particles that attach
// to the previous word (же, ли, бы) are left out.
const SHORT = /(?<=^|[\s(«„" —])(?!(?:же|ли|бы)[\s,.!?;:])([а-яё]{1,2})[ \t\r\n]+(?=[^\s—–-]|$)/giu;

/** Non-breaking spaces in plain text. */
export function nbsp(text) {
  return text
    .replace(SHORT, `$1${NB}`)
    .replace(/[ \t\r\n]+—/g, `${NB}—`)
    .replace(/(\d)[ \t\r\n]+\+[ \t\r\n]+(?=[$\d])/g, `$1${NB}+${NB}`)
    .replace(/(\d)[ \t\r\n]+(?=[а-яёa-z$€%№]|\(?[а-яё])/giu, `$1${NB}`);
}

const SKIP = new Set(["script", "style", "textarea", "title", "pre", "code", "svg"]);
const NOSPAN = new Set(["option", "select"]);
const TAG = /(<!--[\s\S]*?-->|<(?:[^"'>]|"[^"]*"|'[^']*')*>)/;

/** Applies nbsp() to every text node of an HTML page and wraps TR-YÖS in a no-wrap span. */
export function typografHtml(html) {
  const parts = html.split(TAG);
  const stack = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (i % 2 === 1) {
      const m = /^<(\/?)([a-zA-Z][\w-]*)/.exec(part);
      if (!m) continue;
      const name = m[2].toLowerCase();
      if (!SKIP.has(name) && !NOSPAN.has(name)) continue;
      if (m[1]) { const at = stack.lastIndexOf(name); if (at >= 0) stack.length = at; }
      else if (!part.endsWith("/>")) stack.push(name);
      continue;
    }
    if (!part || stack.some((t) => SKIP.has(t))) continue;
    let text = nbsp(part);
    if (!stack.length) text = text.replace(/TR-YÖS/g, '<span class="nw">TR-YÖS</span>');
    parts[i] = text;
  }
  return parts.join("");
}
