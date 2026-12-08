import { SITE_URL } from "./site";

const NATIVE = ["fr", "en", "de", "es", "it"];

// Languages each article is really written in, with dates taken from the git history.
export const BLOG_ARTICLES = {
  "numero-duns": { langs: NATIVE, published: "2026-04-03", modified: "2026-12-08" },
  "numero-duns-definition": { langs: NATIVE, published: "2026-04-03", modified: "2026-12-08" },
  "obtenir-numero-duns-france": { langs: ["fr"], published: "2026-04-03", modified: "2026-12-08" },
  "numero-duns-gratuit": { langs: NATIVE, published: "2026-04-03", modified: "2026-04-03" },
  "numero-duns-apple-developer": { langs: NATIVE, published: "2026-04-03", modified: "2026-04-03" },
  "difference-duns-siret": { langs: ["fr"], published: "2026-04-03", modified: "2026-12-08" },
  "numero-duns-google-play": { langs: NATIVE, published: "2026-04-03", modified: "2026-04-03" },
  "numero-duns-marches-publics": { langs: NATIVE, published: "2026-04-03", modified: "2026-12-08" },
  "verifier-numero-duns": { langs: NATIVE, published: "2026-04-03", modified: "2026-04-03" },
  "duns-number-dun-bradstreet": { langs: NATIVE, published: "2026-04-03", modified: "2026-04-03" },
  "how-to-get-a-duns-number": { langs: ["en"], published: "2026-04-03", modified: "2026-12-08" },
  "duns-number-vs-ein": { langs: ["en"], published: "2026-04-03", modified: "2026-12-08" },
  "duns-number-vs-uei-sam": { langs: ["en"], published: "2026-04-03", modified: "2026-12-08" },
  "duns-uei-pic-lei-ncage": { langs: ["fr", "en"], published: "2026-12-08", modified: "2026-12-08" },
  "apple-duns-name-mismatch": { langs: ["fr", "en"], published: "2026-12-08", modified: "2026-12-08" },
  "duns-number-by-country": { langs: ["fr", "en"], published: "2026-12-08", modified: "2026-12-08" },
};

export function articleUrl(slug, lang) {
  return `${SITE_URL}/${lang}/blog/${slug}`;
}

// Language a visitor of /{lang}/blog/{slug} should actually read.
export function readableLang(slug, lang) {
  const langs = BLOG_ARTICLES[slug]?.langs || [];
  if (langs.includes(lang)) return lang;
  return langs.includes("en") ? "en" : langs[0];
}

export function articleAlternates(slug, lang) {
  const langs = BLOG_ARTICLES[slug]?.langs || [lang];
  const alternates = { canonical: articleUrl(slug, lang) };
  if (langs.length > 1) {
    alternates.languages = Object.fromEntries(langs.map((l) => [l, articleUrl(slug, l)]));
    alternates.languages["x-default"] = articleUrl(slug, langs.includes("en") ? "en" : langs[0]);
  }
  return alternates;
}

export function articleJsonLd({ slug, lang, title, description, breadcrumbLabel, homeLabel = "DUNS Verify" }) {
  const a = BLOG_ARTICLES[slug];
  const url = articleUrl(slug, lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: title,
        description,
        inLanguage: lang,
        url,
        mainEntityOfPage: url,
        image: `${SITE_URL}/og-image.png`,
        datePublished: a.published,
        dateModified: a.modified,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: homeLabel, item: `${SITE_URL}/${lang}` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/${lang}/blog` },
          { "@type": "ListItem", position: 3, name: breadcrumbLabel || title, item: url },
        ],
      },
    ],
  };
}
