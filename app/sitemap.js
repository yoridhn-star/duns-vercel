import { LOCALES } from "./i18n";
import { SITE_URL, SITE_UPDATED } from "./_lib/site";
import { BLOG_ARTICLES, articleUrl } from "./_lib/blog";

// Only indexable, non-redirecting URLs. Legal, contact and success pages are noindex and stay out.
export default function sitemap() {
  const homeLanguages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}`])),
    "x-default": `${SITE_URL}/`,
  };
  const blogLanguages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}/blog`])),
    "x-default": `${SITE_URL}/en/blog`,
  };
  const lastArticleUpdate = Object.values(BLOG_ARTICLES)
    .map((a) => a.modified)
    .sort()
    .at(-1);

  const homePages = LOCALES.map((lang) => ({
    url: `${SITE_URL}/${lang}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 1.0,
    alternates: { languages: homeLanguages },
  }));

  const blogIndexPages = LOCALES.map((lang) => ({
    url: `${SITE_URL}/${lang}/blog`,
    lastModified: lastArticleUpdate,
    changeFrequency: "weekly",
    priority: 0.7,
    alternates: { languages: blogLanguages },
  }));

  const articlePages = Object.entries(BLOG_ARTICLES).flatMap(([slug, a]) => {
    const languages =
      a.langs.length > 1
        ? {
            ...Object.fromEntries(a.langs.map((l) => [l, articleUrl(slug, l)])),
            "x-default": articleUrl(slug, a.langs.includes("en") ? "en" : a.langs[0]),
          }
        : undefined;
    return a.langs.map((lang) => ({
      url: articleUrl(slug, lang),
      lastModified: a.modified,
      changeFrequency: "monthly",
      priority: 0.8,
      ...(languages ? { alternates: { languages } } : {}),
    }));
  });

  return [...homePages, ...blogIndexPages, ...articlePages];
}
