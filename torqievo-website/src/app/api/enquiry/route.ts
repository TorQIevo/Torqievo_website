import { NextResponse } from "next/server";
import { appendRow, explain, sheetsConfigured } from "@/lib/sheets";
import { callbackTimes, serviceOptions } from "@/lib/site";
import { businessTypes, planOptions, timelines } from "@/lib/plans";
import { codeDeliveryMethods, paymentStages } from "@/lib/cancellation";

// Best-effort rate limit per IP (resets when the server instance restarts).
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const clean = (v: unknown, max = 500) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .trim()
    // Stop spreadsheet formula injection.
    .replace(/^[=+\-@]+/, "")
    .slice(0, max);

const phoneOk = (p: string) => /^[+\d][\d\s-]{6,18}$/.test(p) && p.replace(/\D/g, "").length >= 7;
const emailOk = (e: string) => !e || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

const istNow = () =>
  new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

const newId = (prefix: string) =>
  `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot + too-fast submissions are treated as bots: pretend success.
  const elapsed = Number(body.elapsed ?? 0);
  if (clean(body.website) || (elapsed > 0 && elapsed < 1500)) {
    return NextResponse.json({ ok: true, id: "OK" });
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again in a few minutes, or reach us on WhatsApp." },
      { status: 429 },
    );
  }

  const type =
    body.type === "callback" ? "callback" : body.type === "plan" ? "plan" : body.type === "cancellation" ? "cancellation" : "enquiry";
  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const page = clean(body.page, 120);

  if (name.length < 2) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  if (!phoneOk(phone))
    return NextResponse.json({ ok: false, error: "Please enter a valid phone number." }, { status: 400 });

  let row: string[];
  let id: string;

  if (type === "plan") {
    const email = clean(body.email, 120);
    if (!email || !emailOk(email))
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    const planName = clean(body.plan, 120);
    const known = planOptions.find((p) => p.name === planName);
    if (!known) return NextResponse.json({ ok: false, error: "Please choose a plan." }, { status: 400 });
    const bizType = clean(body.businessType, 60);
    const timeline = clean(body.timeline, 40);
    const time = clean(body.time, 40);
    id = newId("PL");
    row = [
      istNow(),
      id,
      name,
      phone,
      email,
      clean(body.business, 120),
      businessTypes.includes(bizType) ? bizType : "Other",
      clean(body.city, 80),
      known.category,
      known.name,
      clean(body.extras, 500),
      timelines.includes(timeline) ? timeline : "Just exploring",
      callbackTimes.includes(time) ? time : "Any time",
      clean(body.notes, 1500),
      page,
      "New",
    ];
  } else if (type === "cancellation") {
    const email = clean(body.email, 120);
    if (!email || !emailOk(email))
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    const project = clean(body.project, 160);
    if (project.length < 2) return NextResponse.json({ ok: false, error: "Please enter the project name." }, { status: 400 });
    const stage = clean(body.paymentStage, 80);
    const method = clean(body.deliveryMethod, 80);
    if (!codeDeliveryMethods.includes(method))
      return NextResponse.json({ ok: false, error: "Please choose how you'd like to receive the code." }, { status: 400 });
    const details = clean(body.deliveryDetails, 300);
    if (method.startsWith("Git") && details.length < 2)
      return NextResponse.json({ ok: false, error: "Please enter your Git username or account." }, { status: 400 });
    const reason = clean(body.reason, 2000);
    if (reason.length < 5) return NextResponse.json({ ok: false, error: "Please tell us the reason for cancelling." }, { status: 400 });
    if (body.ackRefund !== "on" || body.ackCode !== "on" || body.ackReview !== "on")
      return NextResponse.json({ ok: false, error: "Please tick all the confirmations to continue." }, { status: 400 });
    id = newId("CN");
    row = [
      istNow(),
      id,
      name,
      phone,
      email,
      clean(body.business, 120),
      project,
      clean(body.reference, 80),
      paymentStages.includes(stage) ? stage : "Not sure",
      reason,
      method,
      details,
      clean(body.handoverDate, 20),
      "Yes: no refund after work started, code up to cancellation date, subject to review",
      page,
      "Received",
    ];
  } else if (type === "callback") {
    const time = clean(body.time, 40);
    id = newId("CB");
    row = [istNow(), id, name, phone, callbackTimes.includes(time) ? time : "Any time", clean(body.note, 300), page, "New"];
  } else {
    const email = clean(body.email, 120);
    if (!emailOk(email))
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    const service = clean(body.service, 60);
    const bizType = clean(body.businessType, 60);
    const message = clean(body.message, 2000);
    if (message.length < 5)
      return NextResponse.json({ ok: false, error: "Tell us a little about your idea." }, { status: 400 });
    id = newId("EQ");
    row = [
      istNow(),
      id,
      name,
      phone,
      email,
      clean(body.business, 120),
      serviceOptions.includes(service) ? service : "Not sure yet",
      businessTypes.includes(bizType) ? bizType : "Not specified",
      message,
      page,
      "New",
    ];
  }

  if (!sheetsConfigured()) {
    console.warn("[enquiry] Google Sheets is not configured. Submission not saved:", row);
    return NextResponse.json(
      {
        ok: false,
        error: "Our form is being set up. Please reach us on WhatsApp or call us for now.",
      },
      { status: 503 },
    );
  }

  try {
    await appendRow(
      type === "callback" ? "callbacks" : type === "plan" ? "plans" : type === "cancellation" ? "cancellations" : "enquiries",
      row,
    );
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[enquiry] Failed to save to Google Sheets:", explain(err));
    return NextResponse.json(
      { ok: false, error: "We couldn't send that just now. Please try again, or reach us on WhatsApp." },
      { status: 502 },
    );
  }
}
