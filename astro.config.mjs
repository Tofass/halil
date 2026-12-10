import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { typografHtml } from "./src/lib/typograf.mjs";

// Non-breaking spaces after short words, before dashes, between numbers and words,
// and a no-wrap span around TR-YÖS, applied to every built page (src/lib/typograf.mjs).
const typograf = {
  name: "typograf",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith(".html"));
      for (const f of files) {
        const path = join(root, f);
        await writeFile(path, typografHtml(await readFile(path, "utf8")));
      }
    },
  },
};

const site = "https://tofass.github.io";
const base = "/halil";
const home = `${site}${base}/`;

// One public address per page: the home page ends with "/", every other page ends with ".html".
// src/data/site.ts (canonicalPath) applies the same rule to canonical and og:url.
const publicUrl = (href) => {
  const clean = href.replace(/\/index\.html$/, "/").replace(/\/$/, "");
  if (`${clean}/` === home) return home;
  return clean.endsWith(".html") ? clean : `${clean}.html`;
};

export default defineConfig({
  site,
  base,
  build: { format: "file" },
  integrations: [
    typograf,
    sitemap({
      filter: (page) => !/\/404(\.html)?\/?$/.test(page),
      serialize: (item) => ({ ...item, url: publicUrl(item.url) }),
    }),
  ],
});
