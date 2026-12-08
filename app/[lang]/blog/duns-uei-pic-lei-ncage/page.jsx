import { notFound } from "next/navigation";
import BlogCTA from "../../../_components/BlogCTA";
import { ArticleShell, Lead, H2, P, List, Table, Note, In, Sources, Related } from "../../../_components/ArticleParts";
import { SITE_URL } from "../../../_lib/site";
import { articleAlternates } from "../../../_lib/blog";

const SLUG = "duns-uei-pic-lei-ncage";
const LANGS = ["fr", "en"];

const META = {
  fr: {
    title: "DUNS, UEI, PIC, LEI, NCAGE : quel identifiant pour quel usage ?",
    h1: "DUNS, UEI, PIC, LEI, NCAGE : quel identifiant pour quel usage ?",
    crumb: "DUNS, UEI, PIC, LEI, NCAGE",
    description: "Tableau comparatif des cinq identifiants d’entreprise demandés à l’international : qui les attribue, leur format, leur coût et où ils sont exigés. Sources officielles.",
  },
  en: {
    title: "DUNS vs UEI vs PIC vs LEI vs NCAGE: Which Identifier Do You Need?",
    h1: "DUNS vs UEI vs PIC vs LEI vs NCAGE: Which Identifier Do You Need?",
    crumb: "DUNS, UEI, PIC, LEI, NCAGE",
    description: "Side-by-side comparison of five business identifiers used internationally: who issues them, format, cost and where each one is required. Official sources.",
  },
};

const SOURCES = {
  fr: [
    ["SAM.gov — Unique Entity ID (gouvernement fédéral américain)", "https://sam.gov"],
    ["Commission européenne — Funding & Tenders Portal, Participant Register", "https://ec.europa.eu/info/funding-tenders/opportunities/portal/"],
    ["GLEIF — Global Legal Entity Identifier Foundation", "https://www.gleif.org"],
    ["NSPA (OTAN) — outil de demande de code NCAGE", "https://eportal.nspa.nato.int"],
    ["Apple Developer — numéro D-U-N-S", "https://developer.apple.com/help/account/membership/D-U-N-S/"],
    ["Dun & Bradstreet — obtenir un numéro D-U-N-S", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
  ],
  en: [
    ["SAM.gov — Unique Entity ID (US federal government)", "https://sam.gov"],
    ["European Commission — Funding & Tenders Portal, Participant Register", "https://ec.europa.eu/info/funding-tenders/opportunities/portal/"],
    ["GLEIF — Global Legal Entity Identifier Foundation", "https://www.gleif.org"],
    ["NSPA (NATO) — NCAGE code request tool", "https://eportal.nspa.nato.int"],
    ["Apple Developer — D-U-N-S Number", "https://developer.apple.com/help/account/membership/D-U-N-S/"],
    ["Dun & Bradstreet — get a D-U-N-S Number", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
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
        Cinq identifiants d’entreprise reviennent dans les démarches internationales et sont souvent confondus. Ils ne sont
        pas interchangeables : chacun est attribué par un organisme différent et répond à un guichet précis. Donner le mauvais
        bloque l’inscription.
      </Lead>

      <H2 id="tableau">Le tableau comparatif</H2>
      <Table
        caption="Comparaison des identifiants DUNS, UEI, PIC, LEI et NCAGE"
        head={["Identifiant", "Format", "Qui l’attribue", "Coût", "Demandé pour"]}
        rows={[
          ["DUNS", "9 chiffres", "Dun & Bradstreet ou son partenaire local (Altares en France)", "Gratuit chez D&B", "Comptes d’organisation Apple Developer et Google Play, référencement fournisseurs de grands groupes, évaluation de solvabilité"],
          ["UEI", "12 caractères alphanumériques", "SAM.gov, gouvernement fédéral américain", "Gratuit", "Marchés et subventions fédéraux américains (remplace le DUNS depuis le 4 avril 2022)"],
          ["PIC", "9 chiffres", "Commission européenne, via le Participant Register du Funding & Tenders Portal", "Gratuit", "Programmes de financement de l’UE (Horizon Europe…) et appels d’offres des institutions européennes"],
          ["LEI", "20 caractères (norme ISO 17442)", "Organismes accrédités par la GLEIF", "Payant : émission puis renouvellement annuel", "Opérations sur instruments financiers et déclarations réglementaires (règle « no LEI, no trade » de MiFID II)"],
          ["NCAGE", "5 caractères", "Bureau national de codification du pays, ou NSPA (OTAN) ; code CAGE aux États-Unis", "Gratuit (politique OTAN)", "Fournisseurs de la défense et de l’OTAN ; parfois exigé des entités non américaines sur SAM.gov"],
        ]}
      />
      <Note>Faites défiler le tableau horizontalement sur mobile. Sources officielles en fin d’article.</Note>

      <H2 id="selon-demarche">Quel identifiant selon votre démarche</H2>
      <List
        items={[
          <><strong>Publier une application au nom de votre société</strong> sur l’App Store ou Google Play : le DUNS.</>,
          <><strong>Répondre à un marché ou demander une subvention fédérale américaine</strong> : l’UEI, obtenu en s’inscrivant sur SAM.gov. Une entité hors des États-Unis peut aussi devoir fournir un NCAGE, surtout pour le département de la Défense.</>,
          <><strong>Participer à un projet Horizon Europe ou à un appel d’offres d’une institution européenne</strong> : le PIC.</>,
          <><strong>Négocier des instruments financiers</strong> par une banque ou un courtier européen : le LEI.</>,
          <><strong>Vendre à l’OTAN ou à un ministère de la Défense</strong> : le NCAGE.</>,
          <><strong>Être référencé comme fournisseur par un grand groupe</strong> : souvent le DUNS. Lisez le formulaire : certains demandent aussi le LEI ou le numéro de TVA intracommunautaire.</>,
        ]}
      />

      <H2 id="duns">DUNS : l’identifiant des plateformes et des grands acheteurs</H2>
      <P>
        Le DUNS (Data Universal Numbering System) est un numéro à 9 chiffres attribué par Dun &amp; Bradstreet aux
        entreprises répertoriées dans sa base. Apple l’exige pour un compte développeur d’organisation, Google Play pour les
        comptes d’organisation. En France, les numéros sont créés par Altares, partenaire de D&amp;B, à partir du RCS et du
        SIRET, avec un DUNS par établissement. L’attribution est gratuite chez Dun &amp; Bradstreet.
      </P>
      <P>
        Dans chaque pays, un organisme différent gère les numéros : voir{" "}
        <In href="/fr/blog/duns-number-by-country">qui gère le numéro DUNS dans votre pays</In>.
      </P>

      <H2 id="uei">UEI : uniquement pour SAM.gov</H2>
      <P>
        Depuis le 4 avril 2022, le gouvernement fédéral américain identifie ses fournisseurs et bénéficiaires par l’UEI
        (Unique Entity ID), un code de 12 caractères attribué gratuitement par SAM.gov au moment de l’inscription. Le DUNS
        n’y est plus utilisé, même si d’anciens documents le mentionnent encore. L’UEI n’a pas d’usage en dehors du système
        fédéral américain : Apple, Google ou un acheteur européen ne le demandent pas.
      </P>

      <H2 id="pic">PIC : pour les fonds et appels d’offres européens</H2>
      <P>
        Le PIC (Participant Identification Code) est un numéro à 9 chiffres que la Commission européenne attribue à chaque
        organisation inscrite dans le Participant Register du Funding &amp; Tenders Portal. L’inscription est gratuite et se
        fait avec un compte EU Login. Il sert aussi bien pour les subventions (Horizon Europe, par exemple) que pour les
        appels d’offres déposés sur le portail.
      </P>
      <P>
        Avant d’en créer un, cherchez si votre organisation n’a pas déjà un PIC, sous plusieurs orthographes de son nom :
        le portail demande de réutiliser le PIC existant. Dans un consortium, chaque membre a le sien. Des justificatifs
        légaux, comme un extrait Kbis, peuvent être demandés ensuite pour la validation.
      </P>

      <BlogCTA lang="fr" />

      <H2 id="lei">LEI : pour la finance</H2>
      <P>
        Le LEI (Legal Entity Identifier) est un code de 20 caractères défini par la norme ISO 17442. Il est délivré par des
        organismes accrédités par la GLEIF, la fondation qui supervise le système mondial. C’est le seul des cinq qui soit
        payant : des frais d’émission, puis un renouvellement chaque année, faute de quoi le code passe au statut
        « lapsed ».
      </P>
      <P>
        Dans l’Union européenne, MiFID II applique la règle « no LEI, no trade » : une banque ou un courtier soumis à
        l’obligation de déclaration ne peut pas exécuter d’opération sur instruments financiers pour une entreprise qui n’a
        pas de LEI.
      </P>

      <H2 id="ncage">NCAGE : pour la défense</H2>
      <P>
        Le NCAGE (NATO Commercial and Government Entity) est un code de 5 caractères qui identifie les fournisseurs dans le
        système de codification de l’OTAN. Il est attribué par le bureau national de codification du pays de l’entreprise,
        ou par la NSPA, l’agence de soutien de l’OTAN, pour les pays qui n’en ont pas. Aux États-Unis, l’équivalent est le
        code CAGE, géré par la Defense Logistics Agency.
      </P>
      <P>
        Selon la politique de l’OTAN, l’attribution et la mise à jour d’un NCAGE sont gratuites, et une entité ne peut avoir
        qu’un seul code actif. Pour une entreprise non américaine qui s’inscrit sur SAM.gov, le NCAGE peut être exigé, en
        particulier pour travailler avec le département de la Défense. Les consignes ont évolué depuis 2022 : vérifiez celles
        en vigueur au moment de votre inscription.
      </P>

      <H2 id="confusions">Les confusions fréquentes</H2>
      <List
        items={[
          <><strong>« SAM.gov demande un DUNS. »</strong> Plus depuis le 4 avril 2022 : c’est l’UEI. Détails dans <In href="/en/blog/duns-number-vs-uei-sam">DUNS number vs UEI</In> (en anglais).</>,
          <><strong>« Le PIC remplace le DUNS en Europe. »</strong> Non. Le PIC ne sert que sur le portail européen ; Apple, Google ou un grand groupe demanderont toujours le DUNS.</>,
          <><strong>« Le LEI est gratuit, comme le DUNS. »</strong> Non : il est payant et se renouvelle chaque année.</>,
          <><strong>« Un seul identifiant suffit. »</strong> Une même entreprise peut avoir besoin des cinq, selon ses clients et ses marchés.</>,
        ]}
      />

      <Sources lang="fr" asOf="Informations vérifiées sur les sites officiels, état au 8 décembre 2026." items={SOURCES.fr} />
      <Related
        lang="fr"
        items={[
          ["Qui gère le numéro DUNS dans votre pays ?", "/fr/blog/duns-number-by-country"],
          ["Apple refuse votre numéro DUNS : nom qui ne correspond pas", "/fr/blog/apple-duns-name-mismatch"],
          ["Numéro DUNS et marchés publics internationaux", "/fr/blog/numero-duns-marches-publics"],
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
        Five business identifiers come up again and again in international paperwork, and they are easy to mix up. They
        are not interchangeable: each one is issued by a different body and answers a specific portal. Giving the wrong one
        blocks your registration.
      </Lead>

      <H2 id="table">Side-by-side comparison</H2>
      <Table
        caption="Comparison of the DUNS, UEI, PIC, LEI and NCAGE identifiers"
        head={["Identifier", "Format", "Issued by", "Cost", "Required for"]}
        rows={[
          ["DUNS", "9 digits", "Dun & Bradstreet or its local partner (Altares in France)", "Free from D&B", "Apple Developer and Google Play organization accounts, supplier onboarding with large companies, credit assessment"],
          ["UEI", "12 alphanumeric characters", "SAM.gov, US federal government", "Free", "US federal contracts and grants (replaced the DUNS on April 4, 2022)"],
          ["PIC", "9 digits", "European Commission, through the Funding & Tenders Portal Participant Register", "Free", "EU funding programs (Horizon Europe…) and EU institution tenders"],
          ["LEI", "20 characters (ISO 17442)", "Organizations accredited by GLEIF", "Paid: issuance plus annual renewal", "Financial instrument transactions and regulatory reporting (MiFID II “no LEI, no trade” rule)"],
          ["NCAGE", "5 characters", "The country’s National Codification Bureau, or NSPA (NATO); CAGE code in the US", "Free (NATO policy)", "Defense and NATO suppliers; sometimes required for non-US entities on SAM.gov"],
        ]}
      />
      <Note>Scroll the table sideways on mobile. Official sources are listed at the end.</Note>

      <H2 id="by-task">Which identifier for which task</H2>
      <List
        items={[
          <><strong>Publishing an app under your company name</strong> on the App Store or Google Play: DUNS.</>,
          <><strong>Bidding on a US federal contract or applying for a federal grant</strong>: UEI, assigned when you register on SAM.gov. A non-US entity may also need an NCAGE, especially for the Department of Defense.</>,
          <><strong>Joining a Horizon Europe project or bidding on an EU institution tender</strong>: PIC.</>,
          <><strong>Trading financial instruments</strong> through a European bank or broker: LEI.</>,
          <><strong>Selling to NATO or a ministry of defense</strong>: NCAGE.</>,
          <><strong>Getting listed as a supplier by a large company</strong>: often DUNS. Read the form: some also ask for an LEI or a VAT number.</>,
        ]}
      />

      <H2 id="duns">DUNS: the identifier platforms and large buyers use</H2>
      <P>
        The DUNS (Data Universal Numbering System) is a 9-digit number assigned by Dun &amp; Bradstreet to businesses listed
        in its database. Apple requires it for organization developer accounts, and Google Play for organization accounts.
        In France, numbers are created by Altares, D&amp;B’s partner, from the company register (RCS and SIRET), with one
        DUNS per establishment. Dun &amp; Bradstreet assigns the number free of charge.
      </P>
      <P>
        A different organization manages numbers in each country: see{" "}
        <In href="/en/blog/duns-number-by-country">who manages D-U-N-S numbers in your country</In>.
      </P>

      <H2 id="uei">UEI: for SAM.gov only</H2>
      <P>
        Since April 4, 2022, the US federal government has identified contractors and award recipients with the UEI (Unique
        Entity ID), a 12-character code assigned free of charge by SAM.gov during registration. The DUNS is no longer used
        there, even if older documents still mention it. The UEI has no use outside the US federal system: Apple, Google or
        a European buyer will not ask for it. More in <In href="/en/blog/duns-number-vs-uei-sam">DUNS number vs UEI</In>.
      </P>

      <H2 id="pic">PIC: for EU funding and EU tenders</H2>
      <P>
        The PIC (Participant Identification Code) is a 9-digit number the European Commission gives to every organization
        registered in the Participant Register of the Funding &amp; Tenders Portal. Registration is free and requires an EU
        Login account. The PIC is used both for grants (Horizon Europe, for example) and for tenders submitted through the
        portal.
      </P>
      <P>
        Before creating one, search the register under several spellings of your organization’s name: the portal asks you
        to reuse an existing PIC. In a consortium, each member has its own. Legal documents may be requested later for
        validation.
      </P>

      <BlogCTA lang="en" />

      <H2 id="lei">LEI: for finance</H2>
      <P>
        The LEI (Legal Entity Identifier) is a 20-character code defined by the ISO 17442 standard. It is issued by
        organizations accredited by GLEIF, the foundation that oversees the global system. It is the only one of the five
        that you pay for: an issuance fee, then a yearly renewal, otherwise the code’s status becomes “lapsed”.
      </P>
      <P>
        In the European Union, MiFID II applies a “no LEI, no trade” rule: a bank or broker subject to transaction reporting
        cannot execute a trade in financial instruments for a company that has no LEI.
      </P>

      <H2 id="ncage">NCAGE: for defense</H2>
      <P>
        The NCAGE (NATO Commercial and Government Entity) code is a 5-character code that identifies suppliers in the NATO
        Codification System. It is assigned by the National Codification Bureau of the company’s country, or by NSPA, the
        NATO Support and Procurement Agency, for countries without one. In the United States, the equivalent is the CAGE
        code, managed by the Defense Logistics Agency.
      </P>
      <P>
        Under NATO policy, assigning and updating an NCAGE code is free, and an entity can only have one active code. A
        non-US company registering on SAM.gov may be asked for an NCAGE, especially to work with the Department of Defense.
        The rules have changed since 2022: check the current instructions when you register.
      </P>

      <H2 id="mix-ups">Common mix-ups</H2>
      <List
        items={[
          <><strong>“SAM.gov asks for a DUNS.”</strong> Not since April 4, 2022: it uses the UEI.</>,
          <><strong>“The PIC replaces the DUNS in Europe.”</strong> No. The PIC only works on the EU portal; Apple, Google or a large company will still ask for a DUNS.</>,
          <><strong>“The LEI is free, like the DUNS.”</strong> No: it is paid and renewed every year.</>,
          <><strong>“One identifier is enough.”</strong> The same company may need all five, depending on its customers and markets.</>,
        ]}
      />

      <Sources lang="en" asOf="Checked against official websites as of December 8, 2026." items={SOURCES.en} />
      <Related
        lang="en"
        items={[
          ["Who manages D-U-N-S numbers in your country?", "/en/blog/duns-number-by-country"],
          ["Apple rejects your D-U-N-S number: name mismatch fixes", "/en/blog/apple-duns-name-mismatch"],
          ["DUNS number vs UEI: SAM.gov transition", "/en/blog/duns-number-vs-uei-sam"],
          ["DUNS number and international public procurement", "/en/blog/numero-duns-marches-publics"],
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
