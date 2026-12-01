import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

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
    sitemap({
      filter: (page) => !/\/404(\.html)?\/?$/.test(page),
      serialize: (item) => ({ ...item, url: publicUrl(item.url) }),
    }),
  ],
});
