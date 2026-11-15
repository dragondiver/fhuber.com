import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://fhuber.com",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  // Codeblöcke in zwei Farbschemata; global.css schaltet im dunklen Modus um.
  markdown: {
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
  },
});
