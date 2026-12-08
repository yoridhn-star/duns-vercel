/** @type {import('next').NextConfig} */
const UNTRANSLATED_LANGS = "nl|pt|pl|sv|da|no|fi|cs|hu|ro|el";
const MULTILINGUAL_ARTICLES = [
  "numero-duns",
  "numero-duns-definition",
  "numero-duns-gratuit",
  "numero-duns-apple-developer",
  "numero-duns-google-play",
  "numero-duns-marches-publics",
  "verifier-numero-duns",
  "duns-number-dun-bradstreet",
].join("|");
const FR_EN_ARTICLES = "duns-uei-pic-lei-ncage|apple-duns-name-mismatch|duns-number-by-country";

const nextConfig = {
  // These locales have no translation of the article: send them to the English original instead of serving a duplicate.
  async redirects() {
    return [
      {
        source: `/:lang(${UNTRANSLATED_LANGS})/blog/:slug(${MULTILINGUAL_ARTICLES})`,
        destination: "/en/blog/:slug",
        permanent: true,
      },
      {
        source: `/:lang(de|es|it|${UNTRANSLATED_LANGS})/blog/:slug(${FR_EN_ARTICLES})`,
        destination: "/en/blog/:slug",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/success",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

module.exports = nextConfig;
