import BlogHeader from "./BlogHeader";
import BlogFooter from "./BlogFooter";
import { articleJsonLd, BLOG_ARTICLES } from "../_lib/blog";

const LABELS = {
  fr: { home: "Accueil", updated: "Mis à jour le", sources: "Sources", related: "À lire aussi" },
  en: { home: "Home", updated: "Updated", sources: "Sources", related: "Related guides" },
};

function formatDate(iso, lang) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ArticleShell({ slug, lang, meta, children }) {
  const t = LABELS[lang] || LABELS.en;
  const jsonLd = articleJsonLd({
    slug,
    lang,
    title: meta.h1,
    description: meta.description,
    breadcrumbLabel: meta.crumb,
    homeLabel: t.home,
  });
  const modified = BLOG_ARTICLES[slug].modified;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col">
        <BlogHeader lang={lang} />
        <main className="flex-1 py-12 px-4">
          <article className="max-w-3xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-6">
              <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">{t.home}</a>
              <span className="mx-2">›</span>
              <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
              <span className="mx-2">›</span>
              <span className="text-slate-700">{meta.crumb}</span>
            </nav>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-3">{meta.h1}</h1>
            <p className="text-sm text-slate-500 mb-8">
              {t.updated} <time dateTime={modified}>{formatDate(modified, lang)}</time> · DUNS Verify
            </p>
            {children}
          </article>
        </main>
        <BlogFooter lang={lang} />
      </div>
    </>
  );
}

export function Lead({ children }) {
  return <p className="text-lg text-slate-600 mb-8 leading-relaxed">{children}</p>;
}

export function H2({ id, children }) {
  return (
    <h2 id={id} className="text-2xl font-bold text-[#1E3A5F] mt-12 mb-4 scroll-mt-24">
      {children}
    </h2>
  );
}

export function P({ children }) {
  return <p className="text-slate-700 leading-relaxed mb-4">{children}</p>;
}

export function List({ items, ordered = false }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`${ordered ? "list-decimal" : "list-disc"} pl-6 space-y-3 text-slate-700 leading-relaxed mb-6 marker:text-slate-400`}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </Tag>
  );
}

export function Table({ head, rows, caption }) {
  return (
    <div className="overflow-x-auto mb-4 -mx-4 sm:mx-0">
      <table className="w-full text-sm border-collapse min-w-[640px]">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead>
          <tr className="border-b-2 border-[#1E3A5F] text-left text-[#1E3A5F]">
            {head.map((h) => (
              <th key={h} scope="col" className="py-3 pr-4 font-semibold align-bottom">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-slate-200 align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3 pr-4 font-semibold text-slate-900 text-left">{cell}</th>
                ) : (
                  <td key={i} className="py-3 pr-4 text-slate-700">{cell}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Note({ children }) {
  return <p className="text-sm text-slate-500 mb-8">{children}</p>;
}

export function Ext({ href, children }) {
  return (
    <a href={href} rel="noopener" target="_blank" className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
      {children}
    </a>
  );
}

export function In({ href, children }) {
  return (
    <a href={href} className="text-emerald-700 underline underline-offset-2 hover:text-emerald-800">
      {children}
    </a>
  );
}

export function Sources({ lang, asOf, items }) {
  const t = LABELS[lang] || LABELS.en;
  return (
    <section className="mt-12 pt-6 border-t border-slate-200">
      <h2 className="text-lg font-bold text-[#1E3A5F] mb-1">{t.sources}</h2>
      <p className="text-sm text-slate-500 mb-3">{asOf}</p>
      <ul className="space-y-1.5 text-sm text-slate-700">
        {items.map(([label, href]) => (
          <li key={href}>
            <Ext href={href}>{label}</Ext>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Related({ lang, items }) {
  const t = LABELS[lang] || LABELS.en;
  return (
    <section className="mt-10">
      <h2 className="text-lg font-bold text-[#1E3A5F] mb-3">{t.related}</h2>
      <ul className="space-y-2 text-sm">
        {items.map(([label, href]) => (
          <li key={href}>
            <a href={href} className="text-emerald-700 hover:underline">→ {label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
