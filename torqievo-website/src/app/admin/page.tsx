"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Symbol } from "@/components/Symbol";
import { IconPhone, IconWhatsApp, IconMail } from "@/components/Icons";

type Row = Record<string, string>;
type Data = { statuses: string[]; cancelStatuses: string[]; enquiries: Row[]; callbacks: Row[]; plans: Row[]; cancellations: Row[] };
type Tab = "plans" | "enquiries" | "callbacks" | "cancellations";
const TABS: Tab[] = ["plans", "enquiries", "callbacks", "cancellations"];
const TAB_LABEL: Record<Tab, string> = { plans: "Plan requests", enquiries: "Enquiries", callbacks: "Callbacks", cancellations: "Cancellations" };
const firstStatus = (t: Tab) => (t === "cancellations" ? "Received" : "New");

const KEY = "tq-admin-key";

const statusColor: Record<string, string> = {
  New: "bg-bright/20 text-lavender",
  Contacted: "bg-sky-400/15 text-sky-200",
  "In discussion": "bg-amber-400/15 text-amber-200",
  Won: "bg-green-400/15 text-green-200",
  Closed: "bg-white/10 text-white/60",
  Received: "bg-bright/20 text-lavender",
  "Under review": "bg-amber-400/15 text-amber-200",
  Approved: "bg-sky-400/15 text-sky-200",
  "Code delivered": "bg-green-400/15 text-green-200",
};

const digits = (p: string) => {
  const d = (p || "").replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

export default function AdminPage() {
  const [key, setKey] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("plans");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");

  const load = useCallback(async (k: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/enquiries", { headers: { "x-admin-key": k }, cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setError(json.error ?? "Couldn't load enquiries.");
        if (res.status === 401) {
          sessionStorage.removeItem(KEY);
          setKey(null);
        }
        return;
      }
      setKey(k);
      sessionStorage.setItem(KEY, k);
      setData(json);
    } catch {
      setError("Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void load(saved);
    }
  }, [load]);

  const setStatus = async (row: Row, status: string) => {
    if (!key || !data) return;
    const id = row.ID;
    const prev = data;
    setData({ ...data, [tab]: data[tab].map((r) => (r.ID === id ? { ...r, Status: status } : r)) });
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-key": key },
      body: JSON.stringify({ tab, id, status }),
    }).catch(() => null);
    if (!res || !res.ok) {
      setData(prev);
      setError("Couldn't update the status. Try again.");
    }
  };

  const rows = useMemo(() => {
    const list = data?.[tab] ?? [];
    const q = query.trim().toLowerCase();
    return list.filter(
      (r) => (filter === "All" || (r.Status || firstStatus(tab)) === filter) && (!q || Object.values(r).some((v) => v.toLowerCase().includes(q))),
    );
  }, [data, tab, query, filter]);

  if (!key || !data) {
    return (
      <main className="grid min-h-dvh place-items-center px-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input) void load(input);
          }}
          className="w-full max-w-sm rounded-[2rem] border border-lavender/12 bg-white/[0.04] p-6 sm:p-8"
        >
          <Symbol className="size-12" />
          <h1 className="mt-5 font-display text-2xl font-semibold text-white">Enquiries</h1>
          <p className="mt-1 text-sm text-lavender/60">Enter the admin password to see plan requests, enquiries, callbacks and cancellation requests.</p>
          <input
            type="password"
            className="field mt-6"
            placeholder="Admin password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoComplete="current-password"
            autoFocus
          />
          {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}
          <button className="btn btn-primary mt-4 w-full" disabled={loading}>
            {loading ? "Checking…" : "Open"}
          </button>
          <Link href="/" className="mt-4 block text-center text-sm text-lavender/50 hover:text-white">Back to website</Link>
        </form>
      </main>
    );
  }

  const counts = (t: Tab) => data[t].filter((r) => (r.Status || firstStatus(t)) === firstStatus(t)).length;
  const statuses = tab === "cancellations" ? data.cancelStatuses : data.statuses;

  return (
    <main className="min-h-dvh pb-16">
      <header className="sticky top-0 z-30 border-b border-lavender/10 bg-midnight/85 backdrop-blur-xl" style={{ paddingTop: "env(safe-area-inset-top,0px)" }}>
        <div className="container-x flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Symbol className="size-8" />
            <p className="font-display font-semibold text-white">Enquiries</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => load(key)} className="btn btn-ghost !min-h-10 !px-4 !text-sm" disabled={loading}>
              {loading ? "Loading…" : "Refresh"}
            </button>
            <button
              onClick={() => {
                sessionStorage.removeItem(KEY);
                setKey(null);
                setData(null);
                setInput("");
              }}
              className="btn btn-ghost !min-h-10 !px-4 !text-sm"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="container-x mt-6">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTab(t);
                setFilter("All");
              }}
              className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-colors ${tab === t ? "border-royal bg-royal text-white" : "border-lavender/15 text-lavender/70"}`}
            >
              {TAB_LABEL[t]} <span className="ml-1 opacity-70">({data[t].length})</span>
              {counts(t) > 0 && <span className="ml-1.5 rounded-full bg-white/20 px-1.5 text-[0.7rem]">{counts(t)} new</span>}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input className="field sm:max-w-xs" placeholder="Search name, phone, message…" value={query} onChange={(e) => setQuery(e.target.value)} />
          <select className="field sm:max-w-[200px]" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        {error && <p role="alert" className="mt-3 text-sm text-red-300">{error}</p>}

        {rows.length === 0 ? (
          <p className="mt-16 text-center text-lavender/50">Nothing here yet.</p>
        ) : (
          <ul className="mt-6 grid gap-3 lg:grid-cols-2">
            {rows.map((r) => {
              const status = r.Status || firstStatus(tab);
              const wa = digits(r.Phone);
              return (
                <li key={r.ID} className="rounded-3xl border border-lavender/10 bg-white/[0.03] p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-semibold text-white">{r.Name}</p>
                      <p className="text-xs text-lavender/50">
                        {r["Submitted at (IST)"]} · {r.ID}
                      </p>
                    </div>
                    <select
                      aria-label="Status"
                      value={status}
                      onChange={(e) => setStatus(r, e.target.value)}
                      className={`shrink-0 rounded-full border-0 px-3 py-1.5 text-xs font-semibold ${statusColor[status] ?? statusColor.New}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} className="bg-ink text-mist">{s}</option>
                      ))}
                    </select>
                  </div>

                  <dl className="mt-4 grid gap-x-4 gap-y-2 text-sm xs:grid-cols-2">
                    {tab === "plans" ? (
                      <>
                        <Item k="Plan" v={r.Plan} />
                        <Item k="Business" v={[r.Business, r["Business type"]].filter(Boolean).join(" · ")} />
                        <Item k="City" v={r.City} />
                        <Item k="When to start" v={r["When to start"]} />
                        <Item k="Best time" v={r["Best time to contact"]} />
                        {r["Anything else needed"] && <Item k="Also needs" v={r["Anything else needed"]} />}
                        {r.Email && <Item k="Email" v={r.Email} />}
                      </>
                    ) : tab === "enquiries" ? (
                      <>
                        <Item k="Service" v={r.Service} />
                        <Item k="Business type" v={r["Business type"]} />
                        {r.Business && <Item k="Business" v={r.Business} />}
                        {r.Email && <Item k="Email" v={r.Email} />}
                      </>
                    ) : tab === "cancellations" ? (
                      <>
                        <Item k="Project" v={r["Project name"]} />
                        <Item k="Agreement / invoice" v={r["Agreement / invoice ref"]} />
                        <Item k="Payment stage" v={r["Payment stage"]} />
                        <Item k="Business" v={r.Business} />
                        <Item k="Code delivery" v={r["Code delivery method"]} />
                        <Item k="Delivery details" v={r["Delivery details (Git username, address etc.)"]} />
                        <Item k="Preferred handover" v={r["Preferred handover date"]} />
                        {r.Email && <Item k="Email" v={r.Email} />}
                      </>
                    ) : (
                      <>
                        <Item k="Preferred time" v={r["Preferred time"]} />
                        {r.Note && <Item k="Note" v={r.Note} />}
                      </>
                    )}
                  </dl>
                  {(r.Message || r.Notes || r.Reason) && (
                    <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-midnight/60 p-3 text-sm leading-relaxed text-mist/90">
                      {tab === "cancellations" && <span className="mb-1 block text-xs uppercase tracking-wider text-lavender/45">Reason</span>}
                      {r.Message || r.Notes || r.Reason}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={`tel:${r.Phone}`} className="btn btn-ghost !min-h-10 !px-4 !text-sm"><IconPhone className="size-4" /> {r.Phone}</a>
                    {wa && (
                      <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !px-4 !text-sm">
                        <IconWhatsApp className="size-4" /> WhatsApp
                      </a>
                    )}
                    {r.Email && (
                      <a href={`mailto:${r.Email}`} className="btn btn-ghost !min-h-10 !px-4 !text-sm"><IconMail className="size-4" /> Email</a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}

function Item({ k, v }: { k: string; v?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs uppercase tracking-wider text-lavender/45">{k}</dt>
      <dd className="break-words text-mist">{v || "—"}</dd>
    </div>
  );
}
