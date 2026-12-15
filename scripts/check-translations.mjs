// Jeder Beitrag muss auf Deutsch und Englisch vorliegen, mit gleichem Dateinamen.
// Außerdem darf keine veröffentlichte Fassung auf eine Entwurfsfassung zeigen:
// src/posts.ts (postsFor) baut im Build nur Beiträge ohne `draft: true`, Base.astro
// verlinkt aber immer die Gegenseite (hreflang, Sprachwechsel). Sind beide Fassungen
// Entwurf, ist das in Ordnung.
import { readdirSync, readFileSync } from "node:fs";

const dir = (lang) => `src/content/posts/${lang}`;
const list = (lang) =>
  new Set(readdirSync(dir(lang)).filter((f) => f.endsWith(".md") && !f.startsWith("_")));

// Wie das Schema in src/content.config.ts: `draft` ist ein Boolean, Standard false.
const isDraft = (lang, f) => {
  const fm = readFileSync(`${dir(lang)}/${f}`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return !!fm && /^draft:[ \t]*true[ \t]*(#.*)?\r?$/m.test(fm[1]);
};

const de = list("de");
const en = list("en");
const missing = [
  ...[...de].filter((f) => !en.has(f)).map((f) => `en/${f} fehlt (zu de/${f})`),
  ...[...en].filter((f) => !de.has(f)).map((f) => `de/${f} fehlt (zu en/${f})`),
];
const lopsided = [...de]
  .filter((f) => en.has(f))
  .flatMap((f) => {
    const d = isDraft("de", f);
    const e = isDraft("en", f);
    if (d === e) return [];
    const [live, draft] = d ? ["en", "de"] : ["de", "en"];
    return [`${f}: ${live} ist veröffentlicht, ${draft} ist noch draft: true (Link auf ${draft}/${f} liefe ins Leere)`];
  });
if (missing.length || lopsided.length) {
  if (missing.length) console.error("Übersetzung fehlt:\n  " + missing.join("\n  "));
  if (lopsided.length) console.error("Entwurfsstatus je Sprache verschieden:\n  " + lopsided.join("\n  "));
  process.exit(1);
}
console.log(`Übersetzungen vollständig (${de.size} Beiträge).`);
