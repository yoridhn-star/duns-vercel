// Tells Bing, Yandex, Seznam, Naver and the other IndexNow engines that pages changed.
// Run AFTER a deploy, once public/<KEY>.txt is live:
//   npm run indexnow                  -> every URL listed in the live sitemap
//   npm run indexnow -- /fr/blog/x    -> only the given paths or URLs
const HOST = "www.dunsverify.com";
const KEY = "46a29202d50a7d16fc8c481192f97a7c";
const ORIGIN = `https://${HOST}`;

async function sitemapUrls() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  throw new Error(`La clé ${KEY}.txt n'est pas encore en ligne : déployez d'abord.`);
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((a) => (a.startsWith("http") ? a : `${ORIGIN}${a}`)) : await sitemapUrls();

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList }),
});

// 200 = received, 202 = received, key check pending; 4xx = rejected.
console.log(`IndexNow: HTTP ${res.status} pour ${urlList.length} URL(s)`);
if (res.status >= 400) {
  console.log(await res.text());
  process.exit(1);
}
