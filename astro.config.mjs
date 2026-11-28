import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import { defineHastPlugin } from "satteri";

// Ein Bild, das allein in seinem Absatz steht und einen Titel hat, wird zur
// Abbildung mit sichtbarer Unterschrift:  ![Alt-Text](./bild.jpg "Unterschrift")
// Beginnt der Titel mit "schmal:", steht die Unterschrift neben einem kleineren Bild.
const bildunterschrift = defineHastPlugin({
  name: "bildunterschrift",
  element: {
    filter: ["p"],
    visit(node, ctx) {
    const real = node.children.filter((c) => !(c.type === "text" && c.value.trim() === ""));
    const img = real.length === 1 && real[0].type === "element" && real[0].tagName === "img" ? real[0] : null;
    const title = img?.properties?.title;
    if (typeof title !== "string" || !title.trim()) return;
    const narrow = title.startsWith("schmal:");
    const text = (narrow ? title.slice(7) : title).trim();
    const { title: _weg, ...properties } = img.properties;
    ctx.replaceNode(node, {
      type: "element",
      tagName: "figure",
      properties: narrow ? { className: ["narrow"] } : {},
      children: [
        { ...img, properties },
        { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: text }] },
      ],
    });
    },
  },
});

export default defineConfig({
  site: "https://fhuber.com",
  trailingSlash: "ignore",
  integrations: [sitemap()],
  markdown: {
    // Codeblöcke in zwei Farbschemata; global.css schaltet im dunklen Modus um.
    shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
    processor: satteri({ hastPlugins: [bildunterschrift] }),
  },
});
