// Primary host: dunsverify.com redirects to www, so every canonical, hreflang and sitemap URL must use www.
export const SITE_URL = "https://www.dunsverify.com";
export const SITE_NAME = "DUNS Verify";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const CONTACT_EMAIL = "contact@dunsverify.com";
export const LOGO_URL = `${SITE_URL}/logo.png`;
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const SITE_UPDATED = "2026-12-08";

export const organizationJsonLd = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: LOGO_URL, width: 512, height: 512 },
  email: CONTACT_EMAIL,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: CONTACT_EMAIL,
    availableLanguage: ["French", "English"],
  },
  description:
    "Independent paid lookup service that helps businesses find their existing D-U-N-S number. Not affiliated with Dun & Bradstreet.",
};
