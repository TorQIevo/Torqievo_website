// Tells Bing (and other IndexNow search engines) about every page in your live sitemap.
// Usage: set INDEXNOW_KEY in .env.local AND in Vercel, deploy, then run:  npm run indexnow
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
require("@next/env").loadEnvConfig(process.cwd());

const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://torqievo.online").replace(/\/$/, "");
const key = (process.env.INDEXNOW_KEY || "").trim();
if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
  console.error("✗ INDEXNOW_KEY is empty or invalid. Use 8 to 128 letters, numbers or dashes (for example a random UUID).");
  process.exit(1);
}
const keyRes = await fetch(`${site}/indexnow.txt`).catch(() => null);
if (!keyRes || !keyRes.ok || (await keyRes.text()).trim() !== key) {
  console.error(`✗ ${site}/indexnow.txt does not show your key yet. Add INDEXNOW_KEY in Vercel, redeploy, then try again.`);
  process.exit(1);
}
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !u.match(/\.(jpg|png)$/));
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/indexnow.txt`, urlList: urls }),
});
console.log(res.ok ? `✓ Sent ${urls.length} pages to IndexNow (status ${res.status}).` : `✗ IndexNow answered ${res.status}: ${await res.text()}`);
