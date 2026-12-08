import { notFound } from "next/navigation";
import BlogCTA from "../../../_components/BlogCTA";
import { ArticleShell, Lead, H2, P, List, In, Sources, Related } from "../../../_components/ArticleParts";
import { SITE_URL } from "../../../_lib/site";
import { articleAlternates } from "../../../_lib/blog";

const SLUG = "apple-duns-name-mismatch";
const LANGS = ["fr", "en"];

const META = {
  fr: {
    title: "Apple refuse votre numéro DUNS : nom qui ne correspond pas",
    h1: "Apple refuse votre numéro DUNS : nom qui ne correspond pas",
    crumb: "Apple refuse votre DUNS",
    description: "Message « did not match your D&B profile » à l’inscription Apple Developer : pourquoi le nom bloque, comment corriger la fiche D&B et quels délais Apple annonce.",
  },
  en: {
    title: "Apple Rejects Your D-U-N-S Number: Name Mismatch Fixes",
    h1: "Apple Rejects Your D-U-N-S Number: Name Mismatch Fixes",
    crumb: "Apple D-U-N-S name mismatch",
    description: "“The information you entered did not match your D&B profile” during Apple Developer enrollment: why the name fails, how to fix the D&B record, and Apple’s stated delays.",
  },
};

const SOURCES = {
  fr: [
    ["Apple Developer — numéro D-U-N-S (conditions, outil de recherche, délais)", "https://developer.apple.com/help/account/membership/D-U-N-S/"],
    ["Apple Developer — s’inscrire au programme", "https://developer.apple.com/programs/enroll/"],
    ["Dun & Bradstreet — numéro D-U-N-S", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
    ["Altares — partenaire de Dun & Bradstreet en France", "https://www.altares.com"],
  ],
  en: [
    ["Apple Developer — D-U-N-S Number (requirements, lookup tool, timing)", "https://developer.apple.com/help/account/membership/D-U-N-S/"],
    ["Apple Developer — enrollment", "https://developer.apple.com/programs/enroll/"],
    ["Dun & Bradstreet — D-U-N-S Number", "https://www.dnb.com/en-us/smb/duns/get-a-duns.html"],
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
        Pendant l’inscription d’une organisation au programme Apple Developer, l’étape du numéro D-U-N-S peut bloquer sur ce
        message : <em>« The information you entered did not match your D&amp;B profile »</em>. Il signifie que ce que vous avez
        saisi ne correspond pas à la fiche de votre entreprise chez Dun &amp; Bradstreet. Voici d’où vient l’écart et comment le
        corriger.
      </Lead>

      <H2 id="ce-qu-apple-verifie">Ce qu’Apple vérifie</H2>
      <P>
        Pour un compte d’organisation, Apple demande trois choses : que l’entreprise soit une entité juridique, qu’elle ait
        un numéro D-U-N-S, et que le nom légal saisi corresponde à celui enregistré chez Dun &amp; Bradstreet. Apple n’accepte
        ni les noms commerciaux, ni les DBA (<em>doing business as</em>), ni les succursales.
      </P>
      <P>
        Si vous travaillez seul en entreprise individuelle, Apple prévoit l’inscription en tant que particulier : le compte
        est alors à votre nom et le numéro D-U-N-S n’est pas demandé.
      </P>

      <H2 id="causes">Les causes du refus</H2>
      <List
        ordered
        items={[
          <><strong>Le nom commercial au lieu de la dénomination sociale.</strong> Sur l’extrait Kbis, c’est la « dénomination » qui compte, pas le nom commercial ni l’enseigne.</>,
          <><strong>Une orthographe différente de la fiche D&amp;B.</strong> Forme juridique ajoutée ou omise (« SAS »), accents, tirets, abréviations. Des développeurs signalent aussi des échecs dus à un espace en trop ou à un caractère spécial : recopiez le nom exactement tel qu’il figure dans la fiche.</>,
          <><strong>Le numéro d’un établissement au lieu de l’entité.</strong> En France, Altares attribue un DUNS par établissement : le siège et chaque établissement secondaire ont leur propre numéro. Apple n’accepte pas les succursales ; donnez le numéro de l’entité juridique.</>,
          <><strong>Une fiche D&amp;B qui n’est pas à jour.</strong> Changement de dénomination ou de forme juridique, transfert du siège, fusion : Apple compare avec ce que Dun &amp; Bradstreet a enregistré, pas avec le registre du commerce.</>,
        ]}
      />

      <H2 id="corriger">Comment corriger</H2>
      <List
        ordered
        items={[
          <><strong>Retrouvez la fiche exacte.</strong> Apple propose un outil de recherche D-U-N-S pendant l’inscription. DUNS Verify retrouve aussi le numéro, le nom et l’adresse enregistrés à partir du nom de l’entreprise.</>,
          <><strong>Recopiez le nom légal</strong> tel qu’il apparaît dans cette fiche, au caractère près.</>,
          <><strong>Si la fiche elle-même est fausse, demandez sa mise à jour</strong> sur le site de Dun &amp; Bradstreet (mise à jour des informations d’entreprise) ou, en France, auprès d’Altares, qui gère les fiches à partir du RCS et du SIRET. Gardez un justificatif officiel sous la main, comme un extrait Kbis.</>,
          <><strong>Laissez le temps à la mise à jour d’arriver chez Apple.</strong> Apple indique qu’il peut falloir jusqu’à 2 jours ouvrés pour recevoir les modifications de D&amp;B. Pour un numéro tout juste demandé via l’outil d’Apple, comptez jusqu’à 5 jours ouvrés.</>,
          <><strong>Réessayez avec exactement le même nom.</strong> Si le blocage persiste, contactez le support Apple Developer en indiquant votre numéro D-U-N-S.</>,
        ]}
      />

      <BlogCTA lang="fr" />

      <H2 id="faq">Questions fréquentes</H2>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Puis-je m’inscrire sous mon nom commercial ?</h3>
      <P>Non. Apple n’accepte que le nom légal de l’entité, celui de la fiche Dun &amp; Bradstreet.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Mon entreprise a plusieurs établissements : quel numéro donner ?</h3>
      <P>Celui de l’entité juridique. Les succursales ne sont pas acceptées par Apple.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Combien de temps après la correction de ma fiche ?</h3>
      <P>Apple indique jusqu’à 2 jours ouvrés pour recevoir les mises à jour de Dun &amp; Bradstreet.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Le numéro D-U-N-S est-il payant ?</h3>
      <P>
        Non, Dun &amp; Bradstreet l’attribue gratuitement. DUNS Verify facture la recherche d’un numéro existant (4,99 €,
        remboursés si aucun numéro n’est trouvé), pas le numéro lui-même.
      </P>

      <Sources lang="fr" asOf="Informations vérifiées sur les sites officiels, état au 8 décembre 2026." items={SOURCES.fr} />
      <Related
        lang="fr"
        items={[
          ["Numéro DUNS pour Apple Developer : le guide", "/fr/blog/numero-duns-apple-developer"],
          ["Qui gère le numéro DUNS dans votre pays ?", "/fr/blog/duns-number-by-country"],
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
        When you enroll an organization in the Apple Developer Program, the D-U-N-S step can stop on this message:{" "}
        <em>“The information you entered did not match your D&amp;B profile.”</em> It means what you typed does not match your
        company’s record at Dun &amp; Bradstreet. Here is where the gap comes from and how to fix it.
      </Lead>

      <H2 id="what-apple-checks">What Apple checks</H2>
      <P>
        For an organization account, Apple asks for three things: the company must be a legal entity, it must have a
        D-U-N-S Number, and the legal name you enter must match the one Dun &amp; Bradstreet has on file. Apple does not accept
        trade names, DBAs (doing business as) or branches.
      </P>
      <P>
        If you work alone as a sole proprietor, Apple lets you enroll as an individual: the account is in your own name and
        no D-U-N-S Number is required.
      </P>

      <H2 id="causes">Why the name is rejected</H2>
      <List
        ordered
        items={[
          <><strong>A trade name instead of the legal name.</strong> Apple wants the registered legal name, not a brand, store name or DBA.</>,
          <><strong>Spelling that differs from the D&amp;B record.</strong> Legal suffix added or missing (“Inc.”, “Ltd”, “SAS”), accents, hyphens, abbreviations. Developers also report failures caused by an extra space or a special character: copy the name exactly as it appears on the record.</>,
          <><strong>A branch number instead of the entity’s.</strong> In some countries, such as France, each establishment has its own DUNS. Apple does not accept branches: use the legal entity’s number.</>,
          <><strong>An outdated D&amp;B record.</strong> Name change, new legal form, moved headquarters, merger: Apple compares your entry with what Dun &amp; Bradstreet holds, not with the company register.</>,
        ]}
      />

      <H2 id="fix">How to fix it</H2>
      <List
        ordered
        items={[
          <><strong>Find the exact record.</strong> Apple offers a D-U-N-S lookup tool during enrollment. DUNS Verify can also find the number, name and address on file from your company name.</>,
          <><strong>Copy the legal name</strong> exactly as it appears on that record, character for character.</>,
          <><strong>If the record itself is wrong, ask for an update</strong> on the Dun &amp; Bradstreet website (update company information) or through D&amp;B’s partner in your country, such as Altares in France. Keep an official registration document at hand. See <In href="/en/blog/duns-number-by-country">who manages D-U-N-S numbers in your country</In>.</>,
          <><strong>Give the update time to reach Apple.</strong> Apple says it can take up to 2 business days to receive D&amp;B updates. For a number just requested through Apple’s tool, allow up to 5 business days.</>,
          <><strong>Try again with exactly the same name.</strong> If it still fails, contact Apple Developer support with your D-U-N-S Number.</>,
        ]}
      />

      <BlogCTA lang="en" />

      <H2 id="faq">Frequently asked questions</H2>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Can I enroll under my trade name?</h3>
      <P>No. Apple only accepts the entity’s legal name, as it appears on the Dun &amp; Bradstreet record.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">My company has several locations. Which number do I use?</h3>
      <P>The legal entity’s number. Apple does not accept branches.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">How long after my D&amp;B record is corrected?</h3>
      <P>Apple says up to 2 business days to receive updates from Dun &amp; Bradstreet.</P>
      <h3 className="font-semibold text-slate-900 mt-6 mb-1">Does a D-U-N-S Number cost money?</h3>
      <P>
        No, Dun &amp; Bradstreet assigns it free of charge. DUNS Verify charges for looking up an existing number (€4.99,
        refunded if no number is found), not for the number itself.
      </P>

      <Sources lang="en" asOf="Checked against official websites as of December 8, 2026." items={SOURCES.en} />
      <Related
        lang="en"
        items={[
          ["DUNS number for Apple Developer: the guide", "/en/blog/numero-duns-apple-developer"],
          ["Who manages D-U-N-S numbers in your country?", "/en/blog/duns-number-by-country"],
          ["DUNS vs UEI vs PIC vs LEI vs NCAGE: which identifier do you need?", "/en/blog/duns-uei-pic-lei-ncage"],
          ["DUNS number vs EIN", "/en/blog/duns-number-vs-ein"],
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
