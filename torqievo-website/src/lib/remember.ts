"use client";

/** Remembers the visitor's own contact details in their browser only, to prefill forms next time. */
const KEY = "tq-contact";

export type Remembered = { name?: string; phone?: string; email?: string; business?: string; city?: string };

export function loadContact(): Remembered {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Remembered;
  } catch {
    return {};
  }
}

export function saveContact(data: Record<string, unknown>) {
  try {
    const prev = loadContact();
    const next: Remembered = { ...prev };
    for (const k of ["name", "phone", "email", "business", "city"] as const) {
      const v = data[k];
      if (typeof v === "string" && v.trim()) next[k] = v.trim();
    }
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
}
