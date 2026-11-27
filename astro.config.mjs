import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkRepoLinks from "./src/lib/remark-repo-links.mjs";

// Served by GitHub Pages at https://yamato6.github.io/VNRevival-web/.
// With a custom domain, set SITE to it and BASE to "/".
const site = process.env.SITE ?? "https://yamato6.github.io";
const base = process.env.BASE ?? "/VNRevival-web";

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  integrations: [sitemap()],
  markdown: {
    remarkPlugins: [[remarkRepoLinks, { base }]],
    shikiConfig: { theme: "css-variables", wrap: false },
  },
});
