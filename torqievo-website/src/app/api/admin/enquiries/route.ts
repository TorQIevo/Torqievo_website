import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { CANCEL_STATUSES, explain, readRows, sheetsConfigured, STATUSES, TABS, updateStatus, type TabKey } from "@/lib/sheets";

const statusesFor = (tab: TabKey) => (tab === "cancellations" ? CANCEL_STATUSES : STATUSES);

function authorized(req: Request) {
  const expected = process.env.ADMIN_PASSWORD ?? "";
  const given = req.headers.get("x-admin-key") ?? "";
  if (expected.length < 8) return false; // require a real password to be configured
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function toObjects(tab: TabKey, rows: string[][]) {
  const headers = TABS[tab].headers;
  return rows
    .filter((r) => r.some(Boolean))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""])))
    .reverse(); // newest first
}

export async function GET(req: Request) {
  if (!process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length < 8) {
    return NextResponse.json(
      { ok: false, error: "Set ADMIN_PASSWORD (8+ characters) in your environment variables to use this page." },
      { status: 503 },
    );
  }
  if (!authorized(req)) return NextResponse.json({ ok: false, error: "Wrong password." }, { status: 401 });
  if (!sheetsConfigured())
    return NextResponse.json(
      { ok: false, error: "Google Sheets keys are missing. Add them to your environment variables." },
      { status: 503 },
    );
  try {
    const [enquiries, callbacks, plans, cancellations] = await Promise.all([
      readRows("enquiries"),
      readRows("callbacks"),
      readRows("plans"),
      readRows("cancellations"),
    ]);
    return NextResponse.json({
      ok: true,
      statuses: STATUSES,
      cancelStatuses: CANCEL_STATUSES,
      enquiries: toObjects("enquiries", enquiries),
      callbacks: toObjects("callbacks", callbacks),
      plans: toObjects("plans", plans),
      cancellations: toObjects("cancellations", cancellations),
    });
  } catch (err) {
    console.error("[admin] read failed:", explain(err));
    return NextResponse.json({ ok: false, error: `Couldn't read Google Sheets. ${explain(err)}` }, { status: 502 });
  }
}

export async function PATCH(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false, error: "Wrong password." }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { tab?: string; id?: string; status?: string };
  const tab: TabKey | null =
    body.tab === "callbacks" || body.tab === "enquiries" || body.tab === "plans" || body.tab === "cancellations"
      ? body.tab
      : null;
  if (!tab || !body.id || !statusesFor(tab).includes(body.status ?? ""))
    return NextResponse.json({ ok: false, error: "Invalid update." }, { status: 400 });
  try {
    const found = await updateStatus(tab, body.id, body.status!);
    return NextResponse.json({ ok: found }, { status: found ? 200 : 404 });
  } catch (err) {
    console.error("[admin] update failed:", explain(err));
    return NextResponse.json({ ok: false, error: "Couldn't update the sheet." }, { status: 502 });
  }
}
