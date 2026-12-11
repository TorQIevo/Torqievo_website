import { site } from "@/lib/site";

/** IndexNow key file (Bing, Yandex and others). Set INDEXNOW_KEY to enable, then run `npm run indexnow`. */
export function GET() {
  const key = site.integrations.indexNowKey;
  if (!key) return new Response("Not found", { status: 404 });
  return new Response(key, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
