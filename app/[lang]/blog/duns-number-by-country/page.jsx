import { notFound } from "next/navigation";
import BlogCTA from "../../../_components/BlogCTA";
import { ArticleShell, Lead, H2, P, List, Table, Note, Ext, In, Sources, Related } from "../../../_components/ArticleParts";
import { SITE_URL } from "../../../_lib/site";
import { articleAlternates } from "../../../_lib/blog";

const SLUG = "duns-number-by-country";
const LANGS = ["fr", "en"];
const NETWORK_URL = "https://www.dnb.com/en-us/why-dnb/partnerships/worldwide-network/partners.html";

const META = {
  fr: {
    title: "Qui gère le numéro DUNS dans votre pays ? Partenaires D&B",
    h1: "Qui gère le numéro DUNS dans votre pays ?",
    crumb: "Le DUNS pays par pays",
    description: "Dun & Bradstreet attribue le DUNS en direct ou via un partenaire local : Altares en France et en Belgique, Informa D&B en Espagne… Liste par pays d’après le réseau officiel D&B.",
  },
  en: {
    title: "Who Manages D-U-N-S Numbers in Your Country? D&B Partners",
    h1: "Who Manages D-U-N-S Numbers in Your Country?",
    crumb: "D-U-N-S by country",
    description: "Dun & Bradstreet issues D-U-N-S numbers directly or through a local partner: Altares in France and Belgium, Informa D&B in Spain… Country list based on D&B’s official network.",
  },
};

const ROWS = {
  fr: [
    ["France", "Altares", "Numéros créés à partir du RCS et du SIRET ; un DUNS par établissement"],
    ["Belgique, Pays-Bas", "Altares", ""],
    ["Maroc, Tunisie, Algérie", "Altares", ""],
    ["Espagne, Portugal", "Informa D&B", ""],
    ["Colombie", "Informa D&B", ""],
    ["Royaume-Uni", "Dun & Bradstreet, en direct", ""],
    ["États-Unis, Canada", "Dun & Bradstreet, en direct", ""],
    ["Allemagne, Autriche, Suisse", "Dun & Bradstreet, en direct", "Ex-Bisnode, racheté en janvier 2021"],
    ["Suède, Norvège, Danemark, Finlande", "Dun & Bradstreet, en direct", "Ex-Bisnode, racheté en janvier 2021"],
    ["Russie, Kazakhstan, Ukraine", "Interfax D&B", ""],
    ["Australie, Nouvelle-Zélande", "Equifax", ""],
    ["Afrique du Sud", "TransUnion", ""],
    ["Japon", "TSR (Tokyo Shoko Research)", ""],
    ["Corée du Sud", "NICE D&B", ""],
    ["Israël", "D&B Israel", ""],
    ["Indonésie", "D&B Indonesia", ""],
    ["Singapour, Malaisie", "Dun & Bradstreet Singapore / Malaysia", ""],
  ],
  en: [
    ["France", "Altares", "Numbers created from the company register (RCS, SIRET); one DUNS per establishment"],
    ["Belgium, Netherlands", "Altares", ""],
    ["Morocco, Tunisia, Algeria", "Altares", ""],
    ["Spain, Portugal", "Informa D&B", ""],
    ["Colombia", "Informa D&B", ""],
    ["United Kingdom", "Dun & Bradstreet, directly", ""],
    ["United States, Canada", "Dun & Bradstreet, directly", ""],
    ["Germany, Austria, Switzerland", "Dun & Bradstreet, directly", "Formerly Bisnode, acquired January 2021"],
    ["Sweden, Norway, Denmark, Finland", "Dun & Bradstreet, directly", "Formerly Bisnode, acquired January 2021"],
    ["Russia, Kazakhstan, Ukraine", "Interfax D&B", ""],
    ["Australia, New Zealand", "Equifax", ""],
    ["South Africa", "TransUnion", ""],
    ["Japan", "TSR (Tokyo Shoko Research)", ""],
    ["South Korea", "NICE D&B", ""],
    ["Israel", "D&B Israel", ""],
    ["Indonesia", "D&B Indonesia", ""],
    ["Singapore, Malaysia", "Dun & Bradstreet Singapore / Malaysia", ""],
  ],
};

const SOURCES = {
  fr: [
    ["Dun & Bradstreet — partenaires du réseau mondial (Worldwide Network)", NETWORK_URL],
    ["Dun & Bradstreet — obtenir un numéro D-U-N-S", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
    ["Altares — partenaire de Dun & Bradstreet en France", "https://www.altares.com"],
  ],
  en: [
    ["Dun & Bradstreet — Worldwide Network partners", NETWORK_URL],
    ["Dun & Bradstreet — get a D-U-N-S Number", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
    ["Altares — Dun & Bradstreet partner in France", "https://www.altares.com"],
  ],
};

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = META[lang];
  if (!m) return {};
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: articleAlternates(SLUG, lang),
    openGraph: {
      title: m.title,
      description: m.description,
      url: `${SITE_URL}/${lang}/blog/${SLUG}`,
      siteName: "DUNS Verify",
      type: "article",
      images: ["/og-image.png"],
    },
  };
}

function ContentFR() {
  return (
    <>
      <Lead>
        Le numéro DUNS est attribué par Dun &amp; Bradstreet. Dans certains pays, D&amp;B opère en direct ; dans beaucoup
        d’autres, il s’appuie sur un partenaire local de son réseau mondial, le « D&amp;B Worldwide Network ». C’est ce
        partenaire qui crée les numéros et tient les fiches à jour. Savoir qui gère votre pays évite de frapper à la mauvaise
        porte pour corriger une fiche.
      </Lead>

      <H2 id="tableau">Qui gère le DUNS, pays par pays</H2>
      <Table
        caption="Organisme qui gère le numéro DUNS dans chaque pays"
        head={["Pays", "Organisme", "Remarque"]}
        rows={ROWS.fr}
      />
      <Note>
        D’après la <Ext href={NETWORK_URL}>liste officielle des partenaires du réseau D&amp;B</Ext>, état au 8 décembre 2026.
        Pour les autres pays (Italie, Grèce, Roumanie, Irlande, Luxembourg, Pologne…), nous n’avons pas pu confirmer
        l’organisme actuel : consultez cette liste avant toute démarche. Les partenariats peuvent changer.
      </Note>

      <H2 id="consequences">Ce que ça change pour vous</H2>
      <List
        items={[
          <><strong>Le numéro est le même partout.</strong> Un DUNS créé en France par Altares est celui que voient Apple, Google ou un acheteur américain.</>,
          <><strong>Pour corriger une fiche, passez par l’organisme de votre pays.</strong> En France, c’est Altares ; au Royaume-Uni ou en Allemagne, Dun &amp; Bradstreet directement.</>,
          <><strong>En France, un établissement = un DUNS.</strong> Le siège et chaque établissement secondaire ont leur propre numéro. Pour Apple, c’est celui de l’entité juridique qui compte : voir <In href="/fr/blog/apple-duns-name-mismatch">Apple refuse votre numéro DUNS</In>.</>,
          <><strong>L’attribution est gratuite</strong> chez Dun &amp; Bradstreet, quel que soit le pays.</>,
        ]}
      />

      <H2 id="bisnode">Le rachat de Bisnode</H2>
      <P>
        En janvier 2021, Dun &amp; Bradstreet a finalisé le rachat de Bisnode, son ancien partenaire dans les pays nordiques,
        les pays germanophones et une partie de l’Europe centrale. Ces pays sont depuis gérés en direct par D&amp;B. L’activité
        belge de Bisnode ne faisait pas partie de l’opération : en Belgique, c’est aujourd’hui Altares qui représente
        D&amp;B.
      </P>

      <BlogCTA lang="fr" />

      <Sources lang="fr" asOf="Informations vérifiées sur les sites officiels, état au 8 décembre 2026." items={SOURCES.fr} />
      <Related
        lang="fr"
        items={[
          ["Comment obtenir un numéro DUNS en France", "/fr/blog/obtenir-numero-duns-france"],
          ["Apple refuse votre numéro DUNS : nom qui ne correspond pas", "/fr/blog/apple-duns-name-mismatch"],
          ["DUNS, UEI, PIC, LEI, NCAGE : quel identifiant pour quel usage ?", "/fr/blog/duns-uei-pic-lei-ncage"],
          ["Différence entre DUNS et SIRET", "/fr/blog/difference-duns-siret"],
        ]}
      />
    </>
  );
}

function ContentEN() {
  return (
    <>
      <Lead>
        D-U-N-S numbers are issued by Dun &amp; Bradstreet. In some countries D&amp;B operates directly; in many others it
        works through a local partner in its global network, the D&amp;B Worldwide Network. That partner creates the numbers
        and keeps company records up to date. Knowing who covers your country saves you from knocking on the wrong door
        when a record needs fixing.
      </Lead>

      <H2 id="table">Who manages D-U-N-S numbers, country by country</H2>
      <Table
        caption="Organization managing D-U-N-S numbers in each country"
        head={["Country", "Organization", "Note"]}
        rows={ROWS.en}
      />
      <Note>
        Based on the <Ext href={NETWORK_URL}>official list of D&amp;B network partners</Ext>, as of December 8, 2026. For other
        countries (Italy, Greece, Romania, Ireland, Luxembourg, Poland…), we could not confirm the current organization:
        check that list before you start. Partnerships can change.
      </Note>

      <H2 id="what-it-means">What it means for you</H2>
      <List
        items={[
          <><strong>The number is the same everywhere.</strong> A DUNS created in France by Altares is the one Apple, Google or a US buyer will see.</>,
          <><strong>To fix a record, go through the organization for your country.</strong> In France that is Altares; in the UK or Germany, Dun &amp; Bradstreet directly.</>,
          <><strong>In France, one establishment = one DUNS.</strong> Headquarters and each secondary establishment have their own number. Apple wants the legal entity’s: see <In href="/en/blog/apple-duns-name-mismatch">Apple rejects your D-U-N-S number</In>.</>,
          <><strong>The number is free</strong> from Dun &amp; Bradstreet, whatever the country.</>,
        ]}
      />

      <H2 id="bisnode">The Bisnode acquisition</H2>
      <P>
        In January 2021, Dun &amp; Bradstreet completed its acquisition of Bisnode, its former partner in the Nordic
        countries, the German-speaking countries and part of Central Europe. Those countries have been served directly by
        D&amp;B since then. Bisnode’s Belgian business was not part of the deal: in Belgium, Altares now represents D&amp;B.
      </P>

      <BlogCTA lang="en" />

      <Sources lang="en" asOf="Checked against official websites as of December 8, 2026." items={SOURCES.en} />
      <Related
        lang="en"
        items={[
          ["How to get a DUNS number", "/en/blog/how-to-get-a-duns-number"],
          ["Apple rejects your D-U-N-S number: name mismatch fixes", "/en/blog/apple-duns-name-mismatch"],
          ["DUNS vs UEI vs PIC vs LEI vs NCAGE: which identifier do you need?", "/en/blog/duns-uei-pic-lei-ncage"],
          ["DUNS number and Dun & Bradstreet", "/en/blog/duns-number-dun-bradstreet"],
        ]}
      />
    </>
  );
}

export default async function Article({ params }) {
  const { lang } = await params;
  if (!LANGS.includes(lang)) notFound();
  return (
    <ArticleShell slug={SLUG} lang={lang} meta={META[lang]}>
      {lang === "fr" ? <ContentFR /> : <ContentEN />}
    </ArticleShell>
  );
}
