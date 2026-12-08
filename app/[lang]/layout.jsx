import { Inter } from "next/font/google";
import { getDictionary, LOCALES } from '../i18n';
import { SITE_URL, SITE_NAME, WEBSITE_ID, ORG_ID, organizationJsonLd } from "../_lib/site";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const OG_LOCALES = {
  fr: "fr_FR", en: "en_GB", de: "de_DE", es: "es_ES", it: "it_IT", nl: "nl_NL", pt: "pt_PT", pl: "pl_PL",
  sv: "sv_SE", da: "da_DK", no: "nb_NO", fi: "fi_FI", cs: "cs_CZ", hu: "hu_HU", ro: "ro_RO", el: "el_GR",
};

// Unknown first segments (e.g. /foo or /file.png without a real file) must 404 instead of rendering the homepage.
export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = getDictionary(lang);

  const languages = Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE_URL}/${l}`])
  );
  languages["x-default"] = `${SITE_URL}/`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s | DUNS Verify`,
    },
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: `${SITE_URL}/${lang}`,
      languages,
    },
    openGraph: {
      title: t.meta.ogTitle,
      description: t.meta.ogDescription,
      url: `${SITE_URL}/${lang}`,
      siteName: SITE_NAME,
      locale: OG_LOCALES[lang] || "en_GB",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: t.meta.ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.twitterTitle,
      description: t.meta.twitterDescription,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const resolvedLang = LOCALES.includes(lang) ? lang : "fr";

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": ORG_ID },
        inLanguage: LOCALES,
      },
    ],
  };

  return (
    <html lang={resolvedLang} className="scroll-smooth">
      <body className={`${inter.className} bg-white text-gray-900 antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
