// Alle festen Texte der Seite, je Sprache. Beiträge stehen in src/content/posts/.
// TEXT: markiert Stellen, die Florian noch in eigenen Worten schreibt.

export type Lang = "de" | "en";

export const t = {
  de: {
    htmlLang: "de",
    name: "Florian Huber",
    nav: { posts: "Beiträge", projects: "Projekte", work: "Arbeitsweise", about: "Über mich" },
    // TEXT: Platzhalter vom 28.11.2026, Florian schreibt die Zeile noch selbst.
    heroTitle: "Meine Projekte und wie ich arbeite",
    heroText: "Hier schreibe ich über meine Projekte und darüber, wie ich arbeite.",
    sectionPosts: "Beiträge",
    sectionProjects: "Projekte",
    noPosts: "Noch keine Beiträge.",
    earlier: "Früher",
    later: "Später",
    draft: "Entwurf",
    projectPage: "Projektseite",
    repoLink: "Repo auf GitHub",
    pageLink: "Seite",
    timeline: "Chronik",
    readMore: "Weiterlesen",
    otherLang: "English",
    allPosts: "Alle Beiträge",
    footer: "Kornwestheim",
    privacy: "Datenschutz",
    imprint: "Impressum",
    rssTitle: "Florian Huber",
    rssDescription: "Beiträge von Florian Huber",
  },
  en: {
    htmlLang: "en",
    name: "Florian Huber",
    nav: { posts: "Posts", projects: "Projects", work: "How I work", about: "About" },
    heroTitle: "My projects and how I work",
    heroText: "I write about my projects and about how I work.",
    sectionPosts: "Posts",
    sectionProjects: "Projects",
    noPosts: "No posts yet.",
    earlier: "Earlier",
    later: "Later",
    draft: "Draft",
    projectPage: "Project page",
    repoLink: "Repo on GitHub",
    pageLink: "Page",
    timeline: "Timeline",
    readMore: "Read",
    otherLang: "Deutsch",
    allPosts: "All posts",
    footer: "Kornwestheim, Germany",
    privacy: "Privacy",
    imprint: "Imprint",
    rssTitle: "Florian Huber",
    rssDescription: "Posts by Florian Huber",
  },
} as const;

// Projekte auf der Startseite, in der Reihenfolge, in der sie begonnen haben.
// `key` steht im Kopf eines Beitrags als `project:` und verbindet beide.
// `url` zeigt auf die Projektseite, `repo` auf das öffentliche Repo bei GitHub (null, wenn es privat ist).
export const projects = [
  {
    key: "mise-en-place",
    name: "Mise en Place",
    url: "https://dragondiver.github.io/mise-en-place/projekt/",
    repo: "https://github.com/dragondiver/mise-en-place",
    de: "Rezepte und Einkaufsliste für die Familie.",
    en: "Recipes and shopping list for the family.",
  },
  {
    key: "ki-telefon",
    name: "KI-Telefon",
    url: "https://dragondiver.github.io/ki-telefon/projekt/",
    repo: "https://github.com/dragondiver/ki-telefon",
    de: "Ein altes Telefon, mit dem man mit einer KI spricht.",
    en: "An old telephone you can talk to an AI with.",
  },
  {
    key: "heim-agent",
    name: "Heim-Agent",
    url: "https://dragondiver.github.io/heim-agent/projekt/",
    repo: "https://github.com/dragondiver/heim-agent",
    de: "Warteschlange und MCP-Server, über die Claude im Haus etwas erledigt.",
    en: "Queue and MCP server that let Claude get things done at home.",
  },
  {
    key: "elektra",
    name: "Elektra",
    url: "https://dragondiver.github.io/elektra/projekt/",
    repo: "https://github.com/dragondiver/elektra",
    de: "Ein Sprachgerät mit rundem Display fürs Wohnzimmer.",
    en: "A voice device with a round display for the living room.",
  },
  {
    key: "status-display",
    name: "Status-Display",
    url: "https://dragondiver.github.io/status-display/projekt/",
    repo: "https://github.com/dragondiver/status-display",
    de: "Arbeitsstatus, Agenten und Pull Requests auf dem Schreibtisch.",
    en: "Work status, agents and pull requests on the desk.",
  },
  {
    key: "kuechen-display",
    name: "Küchen-Display",
    url: "https://dragondiver.github.io/kuechen-display/projekt/",
    repo: "https://github.com/dragondiver/kuechen-display",
    de: "Ein Display für die Küche mit Sprachsteuerung.",
    en: "A voice-controlled display for the kitchen.",
  },
  // Kein Projekt, aber ein Filter wie eines: Beiträge über die Arbeitsweise. Der Pfeil führt auf die Seite dazu.
  {
    key: "arbeitsweise",
    nr: "A",
    name: "Arbeitsweise",
    nameEn: "How I work",
    url: null,
    page: "work",
    repo: null,
    de: "Wie ich mit Claude arbeite.",
    en: "How I work with Claude.",
  },
] as const;

export function projectOf(key: string | undefined) {
  const i = projects.findIndex((p) => p.key === key);
  if (i < 0) return null;
  const p = projects[i];
  return { ...p, nr: "nr" in p ? p.nr : `P${i + 1}` };
}

// Name eines Eintrags der Projektliste in der Sprache der Seite.
export function nameOf(p: { name: string; nameEn?: string }, lang: Lang) {
  return lang === "en" && p.nameEn ? p.nameEn : p.name;
}

// Seitenaufrufe zählt GoatCounter unter https://<code>.goatcounter.com (docs/goatcounter.md).
export const goatcounter = "fhuber";

// Mastodon-Profil, z. B. "https://chaos.social/@name". Gesetzt erscheint es als rel="me"
// im Kopf und in der Fußzeile, damit Mastodon fhuber.com als bestätigt anzeigt.
export const mastodon: string | null = null;

// Angaben fürs Impressum, an einer Stelle für beide Sprachen.
export const imprint = {
  name: "Florian Huber",
  street: "Nebraskastr. 8",
  city: "70806 Kornwestheim",
  mail: "kontakt@fhuber.com",
};

// Mail-Adresse als HTML-Entitäten: Leser sehen und kopieren sie normal,
// einfache Adress-Sammler finden kein @ im Quelltext.
export function mailLink(mail: string) {
  const enc = (t: string) => [...t].map((c) => `&#${c.codePointAt(0)};`).join("");
  return `<a href="${enc("mailto:" + mail)}">${enc(mail)}</a>`;
}

export const paths = {
  de: { home: "/", post: (slug: string) => `/blog/${slug}/`, about: "/ueber/", work: "/arbeitsweise/", privacy: "/datenschutz/", imprint: "/impressum/" },
  en: { home: "/en/", post: (slug: string) => `/en/blog/${slug}/`, about: "/en/about/", work: "/en/how-i-work/", privacy: "/en/privacy/", imprint: "/en/imprint/" },
};

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", {
    day: "2-digit",
    month: lang === "de" ? "2-digit" : "short",
    year: "numeric",
  });
}

// Kurzes Datum für die Chronik-Leiste: „18.04.“ bzw. „18 Apr“.
export function shortDate(d: Date, lang: Lang) {
  return lang === "de"
    ? d.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" })
    : d.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}
