import { notFound } from "next/navigation";
import BlogHeader from "../../../_components/BlogHeader";
import BlogFooter from "../../../_components/BlogFooter";
import BlogCTA from "../../../_components/BlogCTA";

import { SITE_URL } from "../../../_lib/site";
import { articleAlternates, articleJsonLd } from "../../../_lib/blog";
const SLUG = "numero-duns-marches-publics";
const AVAILABLE_LANGS = ['fr','en','de','es','it'];

const META = {
  fr: { title: "Numéro DUNS et marchés publics : DUNS, UEI ou PIC ? | DUNS Verify", description: "Le numéro DUNS est souvent demandé dans les appels d'offres internationaux. Ce qui a changé : UEI sur SAM.gov depuis 2022, PIC pour les programmes européens." },
  en: { title: "DUNS Number and Public Procurement: DUNS, UEI or PIC? | DUNS Verify", description: "The DUNS number is often requested in international tenders. What changed: UEI on SAM.gov since 2022, PIC for EU funding programs." },
  de: { title: "DUNS-Nummer und öffentliche Ausschreibungen: DUNS, UEI oder PIC? | DUNS Verify", description: "Die DUNS-Nummer wird bei internationalen Ausschreibungen häufig verlangt. Was sich geändert hat: UEI auf SAM.gov seit 2022, PIC für EU-Förderprogramme." },
  es: { title: "Número DUNS y licitaciones públicas: ¿DUNS, UEI o PIC? | DUNS Verify", description: "El número DUNS se pide a menudo en licitaciones internacionales. Qué ha cambiado: UEI en SAM.gov desde 2022, PIC para los programas europeos." },
  it: { title: "Numero DUNS e appalti pubblici: DUNS, UEI o PIC? | DUNS Verify", description: "Il numero DUNS è spesso richiesto nelle gare internazionali. Cosa è cambiato: UEI su SAM.gov dal 2022, PIC per i programmi europei." },
};

export async function generateStaticParams() {
  return AVAILABLE_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!AVAILABLE_LANGS.includes(lang)) return {};
  const m = META[lang] || META.en;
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

function ContentFR({ lang }) {
  return (
    <>
      <nav className="text-sm text-slate-500 mb-6">
        <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">Accueil</a>
        <span className="mx-2">›</span>
        <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
        <span className="mx-2">›</span>
        <span className="text-slate-700">DUNS et marchés publics</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-6">
        Numéro DUNS et Marchés Publics : Votre Sésame pour l&apos;International
      </h1>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Vous visez des contrats avec des organisations internationales ou de grands acheteurs étrangers ? Le numéro DUNS est souvent demandé pour identifier les fournisseurs. Mais tous les guichets ne l&apos;utilisent pas : les marchés fédéraux américains et les programmes européens ont leurs propres identifiants. Voici ce qu&apos;il faut savoir pour ne pas perdre de temps.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Pourquoi les marchés publics internationaux exigent le DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Les grandes organisations internationales — Nations Unies, Banque Mondiale, OTAN — et de nombreux grands groupes reçoivent des candidatures d&apos;entreprises du monde entier. Ils ont besoin d&apos;un moyen fiable et standardisé pour identifier chaque candidat, vérifier son existence légale et accéder à des informations sur sa santé financière.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Le numéro DUNS est le standard international qui répond à ce besoin. En utilisant D&amp;B comme base de référence, ces organisations peuvent instantanément vérifier qu&apos;une entreprise existe, où elle est localisée, qui la dirige, et dans certains cas, quel est son historique de paiements. C&apos;est une garantie de sécurité pour les acheteurs publics.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Les principaux guichets : qui demande quoi</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Programmes européens (Horizon Europe, LIFE) — le PIC, pas le DUNS</p>
          <p className="text-sm text-slate-600">Les programmes de financement de l&apos;Union européenne passent par le portail Funding &amp; Tenders. Chaque organisation y est identifiée par un PIC (Participant Identification Code) à 9 chiffres, obtenu gratuitement en s&apos;enregistrant dans le Participant Register. La validation se fait ensuite sur documents légaux. Le DUNS n&apos;est pas l&apos;identifiant de référence de ce portail.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">SAM.gov — l&apos;UEI a remplacé le DUNS en avril 2022</p>
          <p className="text-sm text-slate-600">Pour vendre au gouvernement fédéral américain, il faut s&apos;enregistrer sur SAM.gov (System for Award Management). Depuis le 4 avril 2022, SAM.gov n&apos;utilise plus le numéro DUNS : chaque entité reçoit un Unique Entity ID (UEI) de 12 caractères, attribué gratuitement par SAM.gov. Les entreprises établies hors des États-Unis peuvent aussi devoir fournir un code NCAGE, notamment pour les marchés de défense.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Nations Unies — UNGM</p>
          <p className="text-sm text-slate-600">Le Global Marketplace de l&apos;ONU (UNGM) permet aux entreprises de se référencer comme fournisseurs potentiels des agences onusiennes. L&apos;enregistrement sur UNGM nécessite un numéro DUNS pour les organisations.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">OTAN — Marchés de défense</p>
          <p className="text-sm text-slate-600">Les marchés liés à la défense et à la sécurité de l&apos;OTAN exigent systématiquement un numéro DUNS, en plus de diverses accréditations de sécurité.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Banque Mondiale et institutions de développement</p>
          <p className="text-sm text-slate-600">La Banque Mondiale, la Banque Africaine de Développement, la Banque Asiatique de Développement et d&apos;autres institutions financières internationales utilisent le DUNS pour identifier les fournisseurs dans leurs processus d&apos;appel d&apos;offres.</p>
        </div>
      </div>

      <BlogCTA lang={lang} />

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Comment répondre à un appel d&apos;offres international avec votre DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Voici les étapes générales pour utiliser votre numéro DUNS dans le cadre d&apos;une candidature à un marché public international :
      </p>

      <div className="space-y-4 mb-6">
        {[
          { step: "1", title: "Obtenez votre numéro DUNS en avance", desc: "Ne découvrez pas au dernier moment que vous avez besoin d'un DUNS. Obtenez-le dès maintenant, avant même d'identifier un appel d'offres spécifique. Avec DUNS Verify, c'est l'affaire de 2 minutes." },
          { step: "2", title: "Vérifiez et mettez à jour votre profil D&B", desc: "Assurez-vous que les informations associées à votre DUNS dans la base D&B sont exactes et à jour : raison sociale, adresse, dirigeant, secteur d'activité. Des informations incorrectes peuvent entraîner le rejet de votre candidature." },
          { step: "3", title: "Lisez attentivement les conditions de l'appel d'offres", desc: "Chaque appel d'offres peut avoir ses propres exigences concernant le DUNS : certains demandent uniquement le numéro, d'autres peuvent exiger un rapport D&B complet ou un score de crédit minimum." },
          { step: "4", title: "Enregistrez-vous sur la plateforme concernée", desc: "Chaque plateforme a son identifiant : UEI (et parfois NCAGE hors des États-Unis) pour SAM.gov, PIC pour les programmes européens, DUNS lorsque l'acheteur ou la plateforme le demande." },
          { step: "5", title: "Soumettez votre dossier dans les délais", desc: "Avec votre DUNS en main et votre profil à jour, vous pouvez soumettre votre candidature en toute confiance. Respectez scrupuleusement les dates limites." },
        ].map(({ step, title, desc }) => (
          <div key={step} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</div>
            <div>
              <p className="font-semibold text-slate-800">{title}</p>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Le rôle du DUNS dans la vérification fournisseur</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Au-delà du simple rôle d&apos;identifiant, le numéro DUNS est la clé d&apos;accès au profil D&amp;B de votre entreprise. Ce profil contient des informations précieuses que les acheteurs publics utilisent pour évaluer les candidats :
      </p>
      <ul className="list-disc list-inside text-slate-700 space-y-2 mb-6 ml-2">
        <li><strong>Informations légales :</strong> existence, forme juridique, date de création</li>
        <li><strong>Informations financières :</strong> chiffre d&apos;affaires, nombre d&apos;employés (si disponibles)</li>
        <li><strong>Historique de paiements :</strong> délais de paiement moyens (Paydex score)</li>
        <li><strong>Liens capitalistiques :</strong> actionnaires, filiales, groupes</li>
        <li><strong>Actualités :</strong> changements de direction, procédures collectives, etc.</li>
      </ul>

      <p className="text-slate-700 leading-relaxed mb-4">
        Plus votre profil D&amp;B est complet et positif, plus vous avez de chances d&apos;être sélectionné. C&apos;est une raison supplémentaire d&apos;obtenir votre DUNS et de maintenir votre profil à jour.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">À retenir avant de candidater</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Vérifiez l&apos;identifiant demandé dans le règlement de consultation avant toute démarche. Un consortium Horizon Europe vous demandera votre PIC ; un enregistrement SAM.gov, votre UEI ; un grand groupe ou une organisation internationale, souvent votre DUNS. Préparer le bon identifiant à l&apos;avance évite de manquer une date limite.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Les cinq identifiants sont comparés dans notre <a href="/fr/blog/duns-uei-pic-lei-ncage" className="text-emerald-600 hover:underline">tableau DUNS, UEI, PIC, LEI et NCAGE</a>.
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-6 mt-10 mb-8">
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Articles connexes</h3>
        <ul className="space-y-2">
          {[
            { slug: "numero-duns", title: "Numéro DUNS : Le Guide Complet 2026" },
            { slug: "obtenir-numero-duns-france", title: "Comment Obtenir un Numéro DUNS en France" },
            { slug: "verifier-numero-duns", title: "Comment Vérifier le Numéro DUNS d'une Entreprise" },
          ].map((a) => (
            <li key={a.slug}>
              <a href={`/${lang}/blog/${a.slug}`} className="text-emerald-600 hover:underline text-sm">
                → {a.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <BlogCTA lang={lang} />
    </>
  );
}

function ContentEN({ lang }) {
  return (
    <>
      <nav className="text-sm text-slate-500 mb-6">
        <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">Home</a>
        <span className="mx-2">›</span>
        <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
        <span className="mx-2">›</span>
        <span className="text-slate-700">DUNS and Public Procurement</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-6">
        DUNS Number and Public Procurement: Your Key to International Contracts
      </h1>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Looking to win contracts with international organizations or large foreign buyers? The DUNS number is often requested to identify suppliers. But not every portal uses it: US federal contracts and EU funding programs have their own identifiers. Here is what you need to know to avoid wasting time.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Why International Public Procurement Requires DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Major international organizations — the United Nations, the World Bank, NATO — and many large corporations receive applications from companies worldwide. They need a reliable and standardized way to identify each applicant, verify its legal existence, and access information about its financial health.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        The DUNS number is the international standard that meets this need. By using D&amp;B as the reference database, these organizations can instantly verify that a company exists, where it is located, who leads it, and in some cases, what its payment history looks like. It is a security guarantee for public buyers.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">The Main Portals: Who Asks for What</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">EU programs (Horizon Europe, LIFE) — the PIC, not the DUNS</p>
          <p className="text-sm text-slate-600">European Union funding programs run through the Funding &amp; Tenders Portal. Each organization is identified there by a 9-digit PIC (Participant Identification Code), obtained free of charge by registering in the Participant Register. Validation is then based on legal documents. The DUNS number is not the reference identifier of this portal.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">SAM.gov — the UEI replaced the DUNS in April 2022</p>
          <p className="text-sm text-slate-600">To sell to the US federal government, you must register on SAM.gov (System for Award Management). Since 4 April 2022, SAM.gov no longer uses the DUNS number: each entity receives a 12-character Unique Entity ID (UEI), assigned free of charge by SAM.gov. Companies based outside the United States may also need an NCAGE code, especially for defense contracts.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">United Nations — UNGM</p>
          <p className="text-sm text-slate-600">The UN Global Marketplace (UNGM) allows companies to register as potential suppliers for UN agencies. Registration on UNGM requires a DUNS number for organizations.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">NATO — Defense Procurement</p>
          <p className="text-sm text-slate-600">NATO defense and security contracts systematically require a DUNS number, in addition to various security accreditations.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">World Bank and Development Institutions</p>
          <p className="text-sm text-slate-600">The World Bank, African Development Bank, Asian Development Bank, and other international financial institutions use DUNS to identify suppliers in their tendering processes.</p>
        </div>
      </div>

      <BlogCTA lang={lang} />

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">How to Respond to an International Tender with Your DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Here are the general steps for using your DUNS number when applying for an international public contract:
      </p>

      <div className="space-y-4 mb-6">
        {[
          { step: "1", title: "Get your DUNS number in advance", desc: "Do not discover at the last minute that you need a DUNS. Get it now, before even identifying a specific tender. With DUNS Verify, it takes 2 minutes." },
          { step: "2", title: "Verify and update your D&B profile", desc: "Make sure the information linked to your DUNS in the D&B database is accurate and up to date: company name, address, director, industry. Incorrect information can lead to your application being rejected." },
          { step: "3", title: "Read the tender requirements carefully", desc: "Each tender may have its own DUNS requirements: some only ask for the number, others may require a complete D&B report or a minimum credit score." },
          { step: "4", title: "Register on the relevant platform", desc: "Each platform has its own identifier: the UEI (sometimes plus an NCAGE code outside the US) for SAM.gov, the PIC for EU programs, and the DUNS whenever the buyer or platform asks for it." },
          { step: "5", title: "Submit your application on time", desc: "With your DUNS in hand and your profile up to date, you can submit your application with confidence. Always respect deadlines strictly." },
        ].map(({ step, title, desc }) => (
          <div key={step} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</div>
            <div>
              <p className="font-semibold text-slate-800">{title}</p>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">The Role of DUNS in Supplier Verification</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Beyond its simple role as an identifier, the DUNS number is the key to your company&apos;s D&amp;B profile. This profile contains valuable information that public buyers use to evaluate applicants:
      </p>
      <ul className="list-disc list-inside text-slate-700 space-y-2 mb-6 ml-2">
        <li><strong>Legal information:</strong> existence, legal form, date of incorporation</li>
        <li><strong>Financial information:</strong> revenue, number of employees (when available)</li>
        <li><strong>Payment history:</strong> average payment terms (Paydex score)</li>
        <li><strong>Ownership structure:</strong> shareholders, subsidiaries, corporate groups</li>
        <li><strong>News:</strong> management changes, insolvency proceedings, etc.</li>
      </ul>

      <p className="text-slate-700 leading-relaxed mb-4">
        The more complete and positive your D&amp;B profile, the better your chances of being selected. This is an additional reason to get your DUNS and keep your profile up to date.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Key Takeaway Before You Apply</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Check which identifier the tender documents ask for before you start. A Horizon Europe consortium will ask for your PIC; a SAM.gov registration, your UEI; a large corporation or international organization will often ask for your DUNS. Preparing the right identifier in advance avoids missing a deadline.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        All five identifiers are compared in our <a href="/en/blog/duns-uei-pic-lei-ncage" className="text-emerald-600 hover:underline">DUNS, UEI, PIC, LEI and NCAGE table</a>.
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-6 mt-10 mb-8">
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Related articles</h3>
        <ul className="space-y-2">
          {[
            { slug: "numero-duns", title: "DUNS Number: The Complete Guide 2026" },
            { slug: "verifier-numero-duns", title: "How to Verify a Company's DUNS Number" },
            { slug: "numero-duns-gratuit", title: "Free DUNS Number: How to Get One Without Paying" },
          ].map((a) => (
            <li key={a.slug}>
              <a href={`/${lang}/blog/${a.slug}`} className="text-emerald-600 hover:underline text-sm">
                → {a.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <BlogCTA lang={lang} />
    </>
  );
}

function ContentDE({ lang }) {
  return (
    <>
      <nav className="text-sm text-slate-500 mb-6">
        <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">Startseite</a>
        <span className="mx-2">›</span>
        <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
        <span className="mx-2">›</span>
        <span className="text-slate-700">DUNS und öffentliche Ausschreibungen</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-6">
        DUNS-Nummer und Öffentliche Ausschreibungen: Ihr Schlüssel zu Internationalen Aufträgen
      </h1>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Sie möchten Aufträge von internationalen Organisationen oder großen ausländischen Einkäufern gewinnen? Die DUNS-Nummer wird häufig zur Identifizierung von Lieferanten verlangt. Doch nicht jedes Portal nutzt sie: US-Bundesaufträge und EU-Förderprogramme haben eigene Kennungen. Hier erfahren Sie, was Sie wissen müssen, um keine Zeit zu verlieren.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Warum Internationale Öffentliche Ausschreibungen DUNS Verlangen</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Große internationale Organisationen — die Vereinten Nationen, die Weltbank, die NATO — und viele Großkonzerne erhalten Bewerbungen von Unternehmen aus aller Welt. Sie benötigen einen zuverlässigen und standardisierten Weg, um jeden Bewerber zu identifizieren, seine rechtliche Existenz zu überprüfen und auf Informationen über seine finanzielle Gesundheit zuzugreifen.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Die DUNS-Nummer ist der internationale Standard, der diesem Bedürfnis entspricht. Durch die Nutzung von D&amp;B als Referenzdatenbank können diese Organisationen sofort überprüfen, ob ein Unternehmen existiert, wo es ansässig ist, wer es leitet, und in einigen Fällen, wie seine Zahlungshistorie aussieht. Es ist eine Sicherheitsgarantie für öffentliche Auftraggeber.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Die wichtigsten Portale: Wer verlangt was</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">EU-Programme (Horizon Europe, LIFE) — der PIC, nicht die DUNS</p>
          <p className="text-sm text-slate-600">Die Förderprogramme der Europäischen Union laufen über das Funding &amp; Tenders Portal. Jede Organisation wird dort durch einen 9-stelligen PIC (Participant Identification Code) identifiziert, den sie bei der Registrierung im Participant Register kostenlos erhält. Die Validierung erfolgt anschließend anhand rechtlicher Dokumente. Die DUNS-Nummer ist nicht die Referenzkennung dieses Portals.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">SAM.gov — die UEI hat die DUNS im April 2022 ersetzt</p>
          <p className="text-sm text-slate-600">Um an die US-Bundesregierung zu verkaufen, ist eine Registrierung auf SAM.gov (System for Award Management) erforderlich. Seit dem 4. April 2022 verwendet SAM.gov die DUNS-Nummer nicht mehr: Jede Einheit erhält eine 12-stellige Unique Entity ID (UEI), die SAM.gov kostenlos vergibt. Unternehmen mit Sitz außerhalb der USA benötigen unter Umständen zusätzlich einen NCAGE-Code, insbesondere für Verteidigungsaufträge.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Vereinte Nationen — UNGM</p>
          <p className="text-sm text-slate-600">Der UN Global Marketplace (UNGM) ermöglicht es Unternehmen, sich als potenzielle Lieferanten für UN-Agenturen zu registrieren. Die Registrierung auf dem UNGM erfordert eine DUNS-Nummer für Organisationen.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">NATO — Verteidigungsaufträge</p>
          <p className="text-sm text-slate-600">NATO-Verteidigungs- und Sicherheitsaufträge erfordern systematisch eine DUNS-Nummer, zusätzlich zu verschiedenen Sicherheitszulassungen.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Weltbank und Entwicklungsinstitutionen</p>
          <p className="text-sm text-slate-600">Die Weltbank, die Afrikanische Entwicklungsbank, die Asiatische Entwicklungsbank und andere internationale Finanzinstitutionen verwenden DUNS, um Lieferanten in ihren Ausschreibungsverfahren zu identifizieren.</p>
        </div>
      </div>

      <BlogCTA lang={lang} />

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">So Bewerben Sie Sich auf eine Internationale Ausschreibung mit Ihrer DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Hier sind die allgemeinen Schritte für die Verwendung Ihrer DUNS-Nummer bei der Bewerbung auf einen internationalen öffentlichen Auftrag:
      </p>

      <div className="space-y-4 mb-6">
        {[
          { step: "1", title: "DUNS-Nummer im Voraus beschaffen", desc: "Entdecken Sie nicht im letzten Moment, dass Sie eine DUNS benötigen. Holen Sie sie sich jetzt, noch bevor Sie eine bestimmte Ausschreibung identifiziert haben. Mit DUNS Verify dauert es 2 Minuten." },
          { step: "2", title: "D&B-Profil prüfen und aktualisieren", desc: "Stellen Sie sicher, dass die mit Ihrer DUNS in der D&B-Datenbank verknüpften Informationen korrekt und aktuell sind: Firmenname, Adresse, Geschäftsführer, Branche. Falsche Informationen können zur Ablehnung Ihrer Bewerbung führen." },
          { step: "3", title: "Ausschreibungsbedingungen sorgfältig lesen", desc: "Jede Ausschreibung kann eigene DUNS-Anforderungen haben: Einige verlangen nur die Nummer, andere können einen vollständigen D&B-Bericht oder eine Mindestbonität verlangen." },
          { step: "4", title: "Auf der relevanten Plattform registrieren", desc: "Jede Plattform hat ihre eigene Kennung: die UEI (außerhalb der USA teils zusätzlich ein NCAGE-Code) für SAM.gov, der PIC für EU-Programme und die DUNS, wenn der Auftraggeber oder die Plattform sie verlangt." },
          { step: "5", title: "Bewerbung fristgerecht einreichen", desc: "Mit Ihrer DUNS in der Hand und einem aktuellen Profil können Sie Ihre Bewerbung vertrauensvoll einreichen. Halten Sie Fristen stets strikt ein." },
        ].map(({ step, title, desc }) => (
          <div key={step} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</div>
            <div>
              <p className="font-semibold text-slate-800">{title}</p>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Die Rolle der DUNS bei der Lieferantenprüfung</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Über die einfache Rolle als Identifikator hinaus ist die DUNS-Nummer der Schlüssel zum D&amp;B-Profil Ihres Unternehmens. Dieses Profil enthält wertvolle Informationen, die öffentliche Auftraggeber zur Bewertung von Bewerbern verwenden:
      </p>
      <ul className="list-disc list-inside text-slate-700 space-y-2 mb-6 ml-2">
        <li><strong>Rechtliche Informationen:</strong> Existenz, Rechtsform, Gründungsdatum</li>
        <li><strong>Finanzielle Informationen:</strong> Umsatz, Mitarbeiterzahl (wenn verfügbar)</li>
        <li><strong>Zahlungshistorie:</strong> durchschnittliche Zahlungsfristen (Paydex-Score)</li>
        <li><strong>Eigentümerstruktur:</strong> Aktionäre, Tochtergesellschaften, Konzerne</li>
        <li><strong>Aktuelles:</strong> Führungswechsel, Insolvenzverfahren usw.</li>
      </ul>

      <p className="text-slate-700 leading-relaxed mb-4">
        Je vollständiger und positiver Ihr D&amp;B-Profil ist, desto besser sind Ihre Chancen, ausgewählt zu werden. Dies ist ein weiterer Grund, Ihre DUNS zu beschaffen und Ihr Profil aktuell zu halten.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Das Wichtigste vor der Bewerbung</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Prüfen Sie vor jedem Schritt, welche Kennung in den Ausschreibungsunterlagen verlangt wird. Ein Horizon-Europe-Konsortium fragt nach Ihrem PIC, eine SAM.gov-Registrierung nach Ihrer UEI, ein Großkonzern oder eine internationale Organisation häufig nach Ihrer DUNS. Wer die richtige Kennung rechtzeitig vorbereitet, verpasst keine Frist.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Alle fünf Kennungen vergleicht unsere <a href="/en/blog/duns-uei-pic-lei-ncage" className="text-emerald-600 hover:underline">Übersicht DUNS, UEI, PIC, LEI und NCAGE</a> (auf Englisch).
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-6 mt-10 mb-8">
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Verwandte Artikel</h3>
        <ul className="space-y-2">
          {[
            { slug: "numero-duns", title: "DUNS-Nummer: Der vollständige Leitfaden 2026" },
            { slug: "verifier-numero-duns", title: "So überprüfen Sie die DUNS-Nummer eines Unternehmens" },
            { slug: "numero-duns-gratuit", title: "Kostenlose DUNS-Nummer: So erhalten Sie eine ohne zu zahlen" },
          ].map((a) => (
            <li key={a.slug}>
              <a href={`/${lang}/blog/${a.slug}`} className="text-emerald-600 hover:underline text-sm">
                → {a.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <BlogCTA lang={lang} />
    </>
  );
}

function ContentES({ lang }) {
  return (
    <>
      <nav className="text-sm text-slate-500 mb-6">
        <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">Inicio</a>
        <span className="mx-2">›</span>
        <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
        <span className="mx-2">›</span>
        <span className="text-slate-700">DUNS y licitaciones públicas</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-6">
        Número DUNS y Licitaciones Públicas: Tu Pasaporte para los Contratos Internacionales
      </h1>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        ¿Quieres conseguir contratos con organizaciones internacionales o grandes compradores extranjeros? El número DUNS se pide a menudo para identificar a los proveedores. Pero no todos los portales lo utilizan: los contratos federales de EE. UU. y los programas de financiación europeos tienen sus propios identificadores. Esto es lo que necesitas saber para no perder tiempo.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Por Qué las Licitaciones Públicas Internacionales Exigen el DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Las grandes organizaciones internacionales — las Naciones Unidas, el Banco Mundial, la OTAN — y muchas grandes empresas reciben candidaturas de empresas de todo el mundo. Necesitan una forma fiable y estandarizada de identificar a cada candidato, verificar su existencia legal y acceder a información sobre su salud financiera.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        El número DUNS es el estándar internacional que satisface esta necesidad. Al utilizar D&amp;B como base de referencia, estas organizaciones pueden verificar de inmediato que una empresa existe, dónde está ubicada, quién la dirige y, en algunos casos, cuál es su historial de pagos. Es una garantía de seguridad para los compradores públicos.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Los principales portales: quién pide qué</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Programas europeos (Horizon Europe, LIFE): el PIC, no el DUNS</p>
          <p className="text-sm text-slate-600">Los programas de financiación de la Unión Europea se gestionan a través del portal Funding &amp; Tenders. Allí, cada organización se identifica con un PIC (Participant Identification Code) de 9 dígitos, que se obtiene gratis al registrarse en el Participant Register. La validación se realiza después con documentos legales. El número DUNS no es el identificador de referencia de este portal.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">SAM.gov: el UEI sustituyó al DUNS en abril de 2022</p>
          <p className="text-sm text-slate-600">Para vender al gobierno federal de EE. UU. hay que registrarse en SAM.gov (System for Award Management). Desde el 4 de abril de 2022, SAM.gov ya no utiliza el número DUNS: cada entidad recibe un Unique Entity ID (UEI) de 12 caracteres, asignado gratuitamente por SAM.gov. Las empresas establecidas fuera de Estados Unidos pueden necesitar también un código NCAGE, sobre todo para contratos de defensa.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Naciones Unidas — UNGM</p>
          <p className="text-sm text-slate-600">El Global Marketplace de la ONU (UNGM) permite a las empresas registrarse como proveedores potenciales de las agencias de la ONU. El registro en el UNGM requiere un número DUNS para las organizaciones.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">OTAN — Contratos de Defensa</p>
          <p className="text-sm text-slate-600">Los contratos de defensa y seguridad de la OTAN exigen sistemáticamente un número DUNS, además de diversas acreditaciones de seguridad.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Banco Mundial e Instituciones de Desarrollo</p>
          <p className="text-sm text-slate-600">El Banco Mundial, el Banco Africano de Desarrollo, el Banco Asiático de Desarrollo y otras instituciones financieras internacionales utilizan el DUNS para identificar a los proveedores en sus procesos de licitación.</p>
        </div>
      </div>

      <BlogCTA lang={lang} />

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Cómo Responder a una Licitación Internacional con tu DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Aquí están los pasos generales para usar tu número DUNS al presentarte a una licitación pública internacional:
      </p>

      <div className="space-y-4 mb-6">
        {[
          { step: "1", title: "Obtener tu número DUNS con antelación", desc: "No descubras en el último momento que necesitas un DUNS. Consíguelo ahora, antes incluso de identificar una licitación específica. Con DUNS Verify, tarda 2 minutos." },
          { step: "2", title: "Verificar y actualizar tu perfil D&B", desc: "Asegúrate de que la información vinculada a tu DUNS en la base de datos D&B sea precisa y esté actualizada: razón social, dirección, directivo, sector. La información incorrecta puede llevar al rechazo de tu candidatura." },
          { step: "3", title: "Leer detenidamente los requisitos de la licitación", desc: "Cada licitación puede tener sus propios requisitos DUNS: algunos solo piden el número, otros pueden exigir un informe D&B completo o una puntuación crediticia mínima." },
          { step: "4", title: "Registrarse en la plataforma correspondiente", desc: "Cada plataforma tiene su propio identificador: el UEI (a veces con un código NCAGE fuera de EE. UU.) para SAM.gov, el PIC para los programas europeos y el DUNS cuando el comprador o la plataforma lo solicitan." },
          { step: "5", title: "Presentar tu candidatura dentro del plazo", desc: "Con tu DUNS en mano y tu perfil actualizado, puedes presentar tu candidatura con confianza. Respeta siempre estrictamente los plazos." },
        ].map(({ step, title, desc }) => (
          <div key={step} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</div>
            <div>
              <p className="font-semibold text-slate-800">{title}</p>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">El Papel del DUNS en la Verificación de Proveedores</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Más allá de su simple papel como identificador, el número DUNS es la clave de acceso al perfil D&amp;B de tu empresa. Este perfil contiene información valiosa que los compradores públicos utilizan para evaluar a los candidatos:
      </p>
      <ul className="list-disc list-inside text-slate-700 space-y-2 mb-6 ml-2">
        <li><strong>Información legal:</strong> existencia, forma jurídica, fecha de constitución</li>
        <li><strong>Información financiera:</strong> facturación, número de empleados (cuando esté disponible)</li>
        <li><strong>Historial de pagos:</strong> plazos medios de pago (puntuación Paydex)</li>
        <li><strong>Estructura de propiedad:</strong> accionistas, filiales, grupos</li>
        <li><strong>Noticias:</strong> cambios de dirección, procedimientos concursales, etc.</li>
      </ul>

      <p className="text-slate-700 leading-relaxed mb-4">
        Cuanto más completo y positivo sea tu perfil D&amp;B, mejores serán tus posibilidades de ser seleccionado. Esta es otra razón más para obtener tu DUNS y mantener tu perfil actualizado.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Lo esencial antes de presentar tu candidatura</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Comprueba qué identificador piden los pliegos antes de empezar. Un consorcio de Horizon Europe te pedirá tu PIC; un registro en SAM.gov, tu UEI; una gran empresa o una organización internacional, a menudo tu DUNS. Preparar el identificador correcto con antelación evita perder un plazo.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Los cinco identificadores se comparan en nuestra <a href="/en/blog/duns-uei-pic-lei-ncage" className="text-emerald-600 hover:underline">tabla DUNS, UEI, PIC, LEI y NCAGE</a> (en inglés).
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-6 mt-10 mb-8">
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Artículos relacionados</h3>
        <ul className="space-y-2">
          {[
            { slug: "numero-duns", title: "Número DUNS: La Guía Completa 2026" },
            { slug: "verifier-numero-duns", title: "Cómo Verificar el Número DUNS de una Empresa" },
            { slug: "numero-duns-gratuit", title: "Número DUNS Gratuito: Cómo Obtenerlo sin Pagar" },
          ].map((a) => (
            <li key={a.slug}>
              <a href={`/${lang}/blog/${a.slug}`} className="text-emerald-600 hover:underline text-sm">
                → {a.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <BlogCTA lang={lang} />
    </>
  );
}

function ContentIT({ lang }) {
  return (
    <>
      <nav className="text-sm text-slate-500 mb-6">
        <a href={`/${lang}`} className="hover:text-emerald-600 transition-colors">Home</a>
        <span className="mx-2">›</span>
        <a href={`/${lang}/blog`} className="hover:text-emerald-600 transition-colors">Blog</a>
        <span className="mx-2">›</span>
        <span className="text-slate-700">DUNS e appalti pubblici</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1E3A5F] leading-tight mb-6">
        Numero DUNS e Appalti Pubblici: Il Tuo Passaporto per i Contratti Internazionali
      </h1>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Vuoi ottenere contratti con organizzazioni internazionali o grandi acquirenti esteri? Il numero DUNS viene spesso richiesto per identificare i fornitori. Ma non tutti i portali lo usano: i contratti federali statunitensi e i programmi di finanziamento europei hanno i propri identificativi. Ecco cosa devi sapere per non perdere tempo.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Perché gli Appalti Pubblici Internazionali Richiedono il DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Le grandi organizzazioni internazionali — le Nazioni Unite, la Banca Mondiale, la NATO — e molti grandi gruppi ricevono candidature da aziende di tutto il mondo. Hanno bisogno di un modo affidabile e standardizzato per identificare ogni candidato, verificarne l&apos;esistenza legale e accedere a informazioni sulla sua salute finanziaria.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        Il numero DUNS è lo standard internazionale che risponde a questa esigenza. Utilizzando D&amp;B come database di riferimento, queste organizzazioni possono istantaneamente verificare che un&apos;azienda esiste, dove si trova, chi la dirige e, in alcuni casi, qual è la sua storia di pagamenti. È una garanzia di sicurezza per gli acquirenti pubblici.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">I principali portali: chi chiede cosa</h2>

      <div className="space-y-4 mb-8">
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Programmi europei (Horizon Europe, LIFE): il PIC, non il DUNS</p>
          <p className="text-sm text-slate-600">I programmi di finanziamento dell&apos;Unione europea passano dal portale Funding &amp; Tenders. Lì ogni organizzazione è identificata da un PIC (Participant Identification Code) di 9 cifre, ottenuto gratuitamente con la registrazione nel Participant Register. La convalida avviene poi sulla base di documenti legali. Il numero DUNS non è l&apos;identificativo di riferimento di questo portale.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">SAM.gov: l&apos;UEI ha sostituito il DUNS ad aprile 2022</p>
          <p className="text-sm text-slate-600">Per vendere al governo federale degli Stati Uniti bisogna registrarsi su SAM.gov (System for Award Management). Dal 4 aprile 2022 SAM.gov non utilizza più il numero DUNS: ogni entità riceve un Unique Entity ID (UEI) di 12 caratteri, assegnato gratuitamente da SAM.gov. Le aziende con sede fuori dagli Stati Uniti possono dover fornire anche un codice NCAGE, soprattutto per i contratti della difesa.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Nazioni Unite — UNGM</p>
          <p className="text-sm text-slate-600">Il Global Marketplace dell&apos;ONU (UNGM) consente alle aziende di registrarsi come potenziali fornitori delle agenzie ONU. La registrazione all&apos;UNGM richiede un numero DUNS per le organizzazioni.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">NATO — Appalti di Difesa</p>
          <p className="text-sm text-slate-600">I contratti di difesa e sicurezza della NATO richiedono sistematicamente un numero DUNS, oltre a varie abilitazioni di sicurezza.</p>
        </div>
        <div className="bg-[#F8FAFC] rounded-xl p-5 border-l-4 border-[#1E3A5F]">
          <p className="font-bold text-[#1E3A5F] mb-2">Banca Mondiale e Istituzioni di Sviluppo</p>
          <p className="text-sm text-slate-600">La Banca Mondiale, la Banca Africana di Sviluppo, la Banca Asiatica di Sviluppo e altre istituzioni finanziarie internazionali utilizzano il DUNS per identificare i fornitori nei loro processi di gara d&apos;appalto.</p>
        </div>
      </div>

      <BlogCTA lang={lang} />

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Come Rispondere a un Bando Internazionale con il Tuo DUNS</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Ecco i passaggi generali per utilizzare il tuo numero DUNS quando ti candidi a un appalto pubblico internazionale:
      </p>

      <div className="space-y-4 mb-6">
        {[
          { step: "1", title: "Ottenere il numero DUNS in anticipo", desc: "Non scoprire all'ultimo momento di aver bisogno di un DUNS. Ottienilo adesso, prima ancora di identificare un bando specifico. Con DUNS Verify, ci vogliono 2 minuti." },
          { step: "2", title: "Verificare e aggiornare il profilo D&B", desc: "Assicurati che le informazioni associate al tuo DUNS nel database D&B siano accurate e aggiornate: ragione sociale, indirizzo, dirigente, settore. Le informazioni errate possono portare al rigetto della tua candidatura." },
          { step: "3", title: "Leggere attentamente i requisiti del bando", desc: "Ogni bando può avere requisiti DUNS propri: alcuni richiedono solo il numero, altri possono richiedere un rapporto D&B completo o un punteggio creditizio minimo." },
          { step: "4", title: "Registrarsi sulla piattaforma pertinente", desc: "Ogni piattaforma ha il proprio identificativo: l'UEI (a volte con un codice NCAGE fuori dagli Stati Uniti) per SAM.gov, il PIC per i programmi europei e il DUNS quando l'acquirente o la piattaforma lo richiede." },
          { step: "5", title: "Presentare la candidatura entro i termini", desc: "Con il tuo DUNS in mano e il profilo aggiornato, puoi presentare la tua candidatura con fiducia. Rispetta sempre rigorosamente le scadenze." },
        ].map(({ step, title, desc }) => (
          <div key={step} className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-[#1E3A5F] text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</div>
            <div>
              <p className="font-semibold text-slate-800">{title}</p>
              <p className="text-sm text-slate-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Il Ruolo del DUNS nella Verifica dei Fornitori</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Oltre al semplice ruolo di identificatore, il numero DUNS è la chiave di accesso al profilo D&amp;B della tua azienda. Questo profilo contiene informazioni preziose che gli acquirenti pubblici utilizzano per valutare i candidati:
      </p>
      <ul className="list-disc list-inside text-slate-700 space-y-2 mb-6 ml-2">
        <li><strong>Informazioni legali:</strong> esistenza, forma giuridica, data di costituzione</li>
        <li><strong>Informazioni finanziarie:</strong> fatturato, numero di dipendenti (quando disponibile)</li>
        <li><strong>Storico dei pagamenti:</strong> termini medi di pagamento (punteggio Paydex)</li>
        <li><strong>Struttura proprietaria:</strong> azionisti, filiali, gruppi aziendali</li>
        <li><strong>Notizie:</strong> cambiamenti di gestione, procedure concorsuali, ecc.</li>
      </ul>

      <p className="text-slate-700 leading-relaxed mb-4">
        Più il tuo profilo D&amp;B è completo e positivo, maggiori sono le tue possibilità di essere selezionato. Questo è un ulteriore motivo per ottenere il tuo DUNS e mantenere il profilo aggiornato.
      </p>

      <h2 className="text-2xl font-bold text-[#1E3A5F] mt-10 mb-4">Da ricordare prima di candidarti</h2>
      <p className="text-slate-700 leading-relaxed mb-4">
        Verifica quale identificativo richiede il bando prima di iniziare. Un consorzio Horizon Europe ti chiederà il PIC; una registrazione su SAM.gov, l&apos;UEI; un grande gruppo o un&apos;organizzazione internazionale, spesso il DUNS. Preparare in anticipo l&apos;identificativo giusto evita di mancare una scadenza.
      </p>
      <p className="text-slate-700 leading-relaxed mb-4">
        I cinque identificativi sono confrontati nella nostra <a href="/en/blog/duns-uei-pic-lei-ncage" className="text-emerald-600 hover:underline">tabella DUNS, UEI, PIC, LEI e NCAGE</a> (in inglese).
      </p>

      <div className="bg-[#F8FAFC] rounded-2xl p-6 mt-10 mb-8">
        <h3 className="text-lg font-bold text-[#1E3A5F] mb-4">Articoli correlati</h3>
        <ul className="space-y-2">
          {[
            { slug: "numero-duns", title: "Numero DUNS: La Guida Completa 2026" },
            { slug: "verifier-numero-duns", title: "Come Verificare il Numero DUNS di un'Azienda" },
            { slug: "numero-duns-gratuit", title: "Numero DUNS Gratuito: Come Ottenerlo senza Pagare" },
          ].map((a) => (
            <li key={a.slug}>
              <a href={`/${lang}/blog/${a.slug}`} className="text-emerald-600 hover:underline text-sm">
                → {a.title}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <BlogCTA lang={lang} />
    </>
  );
}

export default async function Article({ params }) {
  const { lang } = await params;
  if (!AVAILABLE_LANGS.includes(lang)) notFound();

  const effectiveLang = lang;

  const jsonLd = articleJsonLd({
    slug: SLUG,
    lang,
    title: (META[lang] || META.en).title,
    description: (META[lang] || META.en).description,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen flex flex-col">
        <BlogHeader lang={lang} />
        <main className="flex-1 py-12 px-4">
          <div className="max-w-3xl mx-auto">
            {effectiveLang === 'fr' && <ContentFR lang={lang} />}
            {effectiveLang === 'en' && <ContentEN lang={lang} />}
            {effectiveLang === 'de' && <ContentDE lang={lang} />}
            {effectiveLang === 'es' && <ContentES lang={lang} />}
            {effectiveLang === 'it' && <ContentIT lang={lang} />}
          </div>
        </main>
        <BlogFooter lang={lang} />
      </div>
    </>
  );
}
