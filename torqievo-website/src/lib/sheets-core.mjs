// @ts-check
/**
 * Google Sheets client for the TORQIEVO website (no extra dependencies).
 *
 * Plain JavaScript on purpose: the website, the startup setup (src/instrumentation.ts) and the
 * `npm run sheets:check` command all share this one file.
 *
 * Credentials (pick ONE way):
 *   A) GOOGLE_SERVICE_ACCOUNT_EMAIL + GOOGLE_PRIVATE_KEY   (best for Vercel)
 *   B) GOOGLE_SERVICE_ACCOUNT_KEY_FILE=./service-account.json   (easiest on your own computer)
 * plus GOOGLE_SHEET_ID in both cases.
 */
import { createPrivateKey, createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/* ───────────────────────── Tabs ───────────────────────── */

export const STATUSES = ["New", "Contacted", "In discussion", "Won", "Closed"];
export const CANCEL_STATUSES = ["Received", "Under review", "Approved", "Code delivered", "Closed"];

/** Brand palette */
const C = {
  midnight: "#0B0720",
  deep: "#25134D",
  royal: "#6A2FC8",
  bright: "#9D71E8",
  lavender: "#D1B8FF",
  mist: "#F2E9FF",
  white: "#FFFFFF",
};

/** Status colours: [background, text] @type {Record<string, [string, string]>} */
const STATUS_COLORS = {
  New: ["#E9DDFF", "#4B1FA0"],
  Received: ["#E9DDFF", "#4B1FA0"],
  Contacted: ["#DCEBFF", "#1D4E89"],
  Approved: ["#DCEBFF", "#1D4E89"],
  "In discussion": ["#FFF1CC", "#7A5200"],
  "Under review": ["#FFF1CC", "#7A5200"],
  Won: ["#D9F5E3", "#146C3A"],
  "Code delivered": ["#D9F5E3", "#146C3A"],
  Closed: ["#ECEAF2", "#55506A"],
};

/** Column widths in pixels (anything not listed gets 150). */
const WIDTHS = {
  "Submitted at (IST)": 170,
  ID: 150,
  Name: 170,
  Phone: 150,
  Email: 220,
  Message: 380,
  Notes: 340,
  Reason: 340,
  Note: 260,
  "Anything else needed": 260,
  "Delivery details (Git username, address etc.)": 260,
  "Acknowledged policy": 300,
  Page: 170,
  Status: 140,
};
const WRAP = new Set(["Message", "Notes", "Reason", "Note", "Anything else needed", "Delivery details (Git username, address etc.)", "Acknowledged policy"]);

export const TABS = /** @type {const} */ ({
  plans: {
    name: "Plan Requests",
    color: C.royal,
    statuses: STATUSES,
    headers: [
      "Submitted at (IST)",
      "ID",
      "Name",
      "Phone",
      "Email",
      "Business",
      "Business type",
      "City",
      "Category",
      "Plan",
      "Anything else needed",
      "When to start",
      "Best time to contact",
      "Notes",
      "Page",
      "Status",
    ],
  },
  enquiries: {
    name: "Enquiries",
    color: C.bright,
    statuses: STATUSES,
    headers: ["Submitted at (IST)", "ID", "Name", "Phone", "Email", "Business", "Service", "Business type", "Message", "Page", "Status"],
  },
  callbacks: {
    name: "Callbacks",
    color: C.deep,
    statuses: STATUSES,
    headers: ["Submitted at (IST)", "ID", "Name", "Phone", "Preferred time", "Note", "Page", "Status"],
  },
  cancellations: {
    name: "Cancellations",
    color: C.midnight,
    statuses: CANCEL_STATUSES,
    headers: [
      "Submitted at (IST)",
      "ID",
      "Name",
      "Phone",
      "Email",
      "Business",
      "Project name",
      "Agreement / invoice ref",
      "Payment stage",
      "Reason",
      "Code delivery method",
      "Delivery details (Git username, address etc.)",
      "Preferred handover date",
      "Acknowledged policy",
      "Page",
      "Status",
    ],
  },
});

/** @typedef {keyof typeof TABS} TabKey */

/* ───────────────────────── Friendly errors ───────────────────────── */

export class SheetsError extends Error {
  /** @param {string} message @param {string} hint */
  constructor(message, hint) {
    super(message);
    this.name = "SheetsError";
    this.hint = hint;
  }
}

/** A plain-English explanation for any error thrown here. */
export function explain(/** @type {unknown} */ err) {
  if (err instanceof SheetsError) return `${err.message} ${err.hint}`.trim();
  return err instanceof Error ? err.message : String(err);
}

/* ───────────────────────── Credentials ───────────────────────── */

const clean = (/** @type {string | undefined} */ v) => (v ?? "").trim().replace(/^["']|["'],?$/g, "").trim();

/**
 * Turns whatever was pasted into a valid PEM private key.
 * Handles: one line with \n, real line breaks, Windows \r\n, surrounding quotes, a pasted JSON line,
 * spaces inside the key, or just the base64 body.
 */
export function normalizePrivateKey(/** @type {string | undefined} */ raw) {
  let v = (raw ?? "").trim();
  if (!v) throw new SheetsError("GOOGLE_PRIVATE_KEY is empty.", "Copy private_key from your service-account JSON file into .env.local.");

  // Someone pasted the "private_key": "..." line or the whole JSON.
  if (v.includes('"private_key"')) {
    const m = v.match(/"private_key"\s*:\s*"([^"]+)"/);
    if (m) v = m[1];
  }
  v = v.replace(/^["']+|["',]+$/g, "");
  v = v.replace(/\\\\n/g, "\n").replace(/\\n/g, "\n").replace(/\\r/g, "").replace(/\r/g, "");

  const begin = v.match(/-----BEGIN ([A-Z ]*)PRIVATE KEY-----/);
  const end = v.match(/-----END ([A-Z ]*)PRIVATE KEY-----/);
  if (begin && !end) {
    throw new SheetsError(
      "Only part of GOOGLE_PRIVATE_KEY was read (the END line is missing).",
      'This happens when the key is pasted on several lines without quotes. Put the whole key on ONE line inside double quotes, exactly as it appears in the JSON file: GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nMIIE...\\n-----END PRIVATE KEY-----\\n". Or use GOOGLE_SERVICE_ACCOUNT_KEY_FILE instead.',
    );
  }
  const kind = begin ? begin[1] : "";
  const body = (begin && end ? v.slice(v.indexOf(begin[0]) + begin[0].length, v.indexOf(end[0])) : v).replace(/[^A-Za-z0-9+/=]/g, "");
  if (body.length < 200) {
    throw new SheetsError(
      "GOOGLE_PRIVATE_KEY doesn't look like a complete private key.",
      "Copy the full private_key value from the service-account JSON (it is about 1,700 characters long).",
    );
  }
  const pem = `-----BEGIN ${kind}PRIVATE KEY-----\n${body.match(/.{1,64}/g)?.join("\n")}\n-----END ${kind}PRIVATE KEY-----\n`;
  try {
    createPrivateKey(pem);
  } catch {
    throw new SheetsError(
      "GOOGLE_PRIVATE_KEY can't be read: some characters are missing or changed.",
      "Download a fresh JSON key for the service account in Google Cloud and copy private_key again, or point GOOGLE_SERVICE_ACCOUNT_KEY_FILE at the JSON file.",
    );
  }
  return pem;
}

/** @returns {{ email: string, key: string, sheetId: string, source: string }} */
export function getCredentials() {
  const sheetId = clean(process.env.GOOGLE_SHEET_ID).replace(/^.*\/d\/([^/]+).*$/, "$1");
  const file = clean(process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE);
  if (file) {
    const path = resolve(/* turbopackIgnore: true */ process.cwd(), file);
    if (!existsSync(path)) throw new SheetsError(`GOOGLE_SERVICE_ACCOUNT_KEY_FILE points to a file that doesn't exist: ${path}`, "Check the file name and that it is inside the project folder.");
    /** @type {{ client_email?: string, private_key?: string }} */
    let json;
    try {
      json = JSON.parse(readFileSync(path, "utf8"));
    } catch {
      throw new SheetsError("The service-account key file isn't valid JSON.", "Download the JSON key again from Google Cloud.");
    }
    if (!json.client_email || !json.private_key) throw new SheetsError("The key file is missing client_email or private_key.", "Make sure it is the service-account JSON key, not another Google file.");
    return { email: json.client_email, key: normalizePrivateKey(json.private_key), sheetId, source: "key file" };
  }
  const email = clean(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL);
  if (!email) throw new SheetsError("GOOGLE_SERVICE_ACCOUNT_EMAIL is empty.", "Copy client_email from the service-account JSON.");
  if (!sheetId) throw new SheetsError("GOOGLE_SHEET_ID is empty.", "Copy the long ID from your sheet's link: docs.google.com/spreadsheets/d/<ID>/edit");
  return { email, key: normalizePrivateKey(process.env.GOOGLE_PRIVATE_KEY), sheetId, source: "environment variables" };
}

export function sheetsConfigured() {
  const hasKey = clean(process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE) || (clean(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL) && clean(process.env.GOOGLE_PRIVATE_KEY));
  return Boolean(hasKey && clean(process.env.GOOGLE_SHEET_ID));
}

/* ───────────────────────── Google API ───────────────────────── */

const SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const API = "https://sheets.googleapis.com/v4/spreadsheets";
const b64url = (/** @type {string | Buffer} */ input) => Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

/** @type {{ token: string, exp: number } | null} */
let cachedToken = null;

async function getAccessToken() {
  if (cachedToken && cachedToken.exp > Date.now() + 60_000) return cachedToken.token;
  const { email, key } = getCredentials();
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: email, scope: SCOPE, aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const signer = createSign("RSA-SHA256");
  signer.update(`${header}.${claim}`);
  const signature = b64url(signer.sign(key));

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${header}.${claim}.${signature}` }),
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    throw new SheetsError(
      `Google refused the sign-in (${res.status}).`,
      /invalid_grant/.test(text)
        ? "The email and private key don't belong together, the key was deleted in Google Cloud, or your computer's clock is wrong. Use client_email and private_key from the SAME JSON file."
        : `Details: ${text.slice(0, 200)}`,
    );
  }
  const data = /** @type {{ access_token: string, expires_in: number }} */ (await res.json());
  cachedToken = { token: data.access_token, exp: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

/**
 * @template T
 * @param {string} path
 * @param {RequestInit} [init]
 * @returns {Promise<T>}
 */
async function api(path, init) {
  const token = await getAccessToken();
  const { sheetId, email } = getCredentials();
  const res = await fetch(`${API}/${sheetId}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  if (!res.ok) {
    const text = await res.text();
    if (res.status === 403 && /has not been used|is disabled|SERVICE_DISABLED/i.test(text))
      throw new SheetsError("The Google Sheets API is turned off for this Google Cloud project.", "In Google Cloud → APIs & Services → Library, search 'Google Sheets API' and click Enable. Wait a minute and try again.");
    if (res.status === 403)
      throw new SheetsError("The service account can't open this spreadsheet.", `Open the sheet → Share → add ${email} as an Editor.`);
    if (res.status === 404) throw new SheetsError("Spreadsheet not found.", "Check GOOGLE_SHEET_ID: it is the long ID between /d/ and /edit in the sheet's link.");
    throw new SheetsError(`Google Sheets error (${res.status}).`, text.slice(0, 300));
  }
  return /** @type {T} */ (await res.json());
}

/** A1 notation needs quotes around tab names that contain spaces. */
const q = (/** @type {string} */ name) => `'${name.replace(/'/g, "''")}'`;
const rgb = (/** @type {string} */ hex) => ({
  red: parseInt(hex.slice(1, 3), 16) / 255,
  green: parseInt(hex.slice(3, 5), 16) / 255,
  blue: parseInt(hex.slice(5, 7), 16) / 255,
});

/* ───────────────────────── Setup & styling ───────────────────────── */

/**
 * @typedef {{ properties: { sheetId: number, title: string, gridProperties?: { rowCount?: number } },
 *   bandedRanges?: { bandedRangeId: number }[], conditionalFormats?: unknown[] }} SheetMeta
 */

async function meta() {
  return /** @type {{ properties: { title: string }, sheets: SheetMeta[] }} */ (
    await api("?fields=properties.title,sheets(properties(sheetId,title,gridProperties.rowCount),bandedRanges(bandedRangeId),conditionalFormats)")
  );
}

/**
 * Creates any missing tab, writes header rows and applies the TORQIEVO styling.
 * Safe to run many times: it never deletes or moves your data.
 * @param {{ style?: boolean, log?: (msg: string) => void }} [opts]
 */
export async function setupSheets(opts = {}) {
  const { style = true, log = () => {} } = opts;
  let m = await meta();
  log(`Connected to spreadsheet "${m.properties.title}".`);
  const existing = new Set(m.sheets.map((s) => s.properties.title));
  const missing = Object.values(TABS).filter((t) => !existing.has(t.name));
  if (missing.length) {
    await api(":batchUpdate", {
      method: "POST",
      body: JSON.stringify({ requests: missing.map((t) => ({ addSheet: { properties: { title: t.name, gridProperties: { rowCount: 1000, columnCount: t.headers.length } } } })) }),
    });
    log(`Created tab(s): ${missing.map((t) => t.name).join(", ")}.`);
    m = await meta();
  }

  /** @type {string[]} */
  const warnings = [];
  for (const t of Object.values(TABS)) {
    const range = encodeURIComponent(`${q(t.name)}!A1:Z2`);
    const cur = /** @type {{ values?: string[][] }} */ (await api(`/values/${range}`)).values ?? [];
    const head = cur[0] ?? [];
    const hasData = (cur[1] ?? []).some(Boolean);
    const same = head.length === t.headers.length && head.every((h, i) => h === t.headers[i]);
    if (!same && (!head.length || !hasData)) {
      await api(`/values/${encodeURIComponent(`${q(t.name)}!A1`)}?valueInputOption=RAW`, { method: "PUT", body: JSON.stringify({ values: [t.headers] }) });
      log(`Wrote the header row in "${t.name}".`);
    } else if (!same) {
      const w = `"${t.name}" already has data with different columns. New rows may not line up. Rename that tab (e.g. "${t.name} (old)") and run the setup again.`;
      warnings.push(w);
      log(`Warning: ${w}`);
    }
  }

  if (style) {
    /** @type {unknown[]} */
    const requests = [];
    for (const t of Object.values(TABS)) {
      const sh = m.sheets.find((s) => s.properties.title === t.name);
      if (!sh) continue;
      const id = sh.properties.sheetId;
      const cols = t.headers.length;
      const rows = Math.max(1000, sh.properties.gridProperties?.rowCount ?? 1000);
      const statusCol = t.headers.indexOf("Status");

      requests.push({
        updateSheetProperties: {
          properties: { sheetId: id, tabColorStyle: { rgbColor: rgb(t.color) }, gridProperties: { frozenRowCount: 1, frozenColumnCount: 3 } },
          fields: "tabColorStyle,gridProperties.frozenRowCount,gridProperties.frozenColumnCount",
        },
      });
      // Whole sheet: font, alignment, padding
      requests.push({
        repeatCell: {
          range: { sheetId: id, startRowIndex: 1, endRowIndex: rows, startColumnIndex: 0, endColumnIndex: cols },
          cell: { userEnteredFormat: { textFormat: { fontFamily: "Inter", fontSize: 10, foregroundColorStyle: { rgbColor: rgb("#1E1636") } }, verticalAlignment: "MIDDLE", padding: { top: 4, bottom: 4, left: 6, right: 6 }, wrapStrategy: "CLIP" } },
          fields: "userEnteredFormat(textFormat,verticalAlignment,padding,wrapStrategy)",
        },
      });
      // Header row
      requests.push({
        repeatCell: {
          range: { sheetId: id, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: cols },
          cell: {
            userEnteredFormat: {
              backgroundColorStyle: { rgbColor: rgb(C.royal) },
              textFormat: { fontFamily: "Montserrat", fontSize: 10, bold: true, foregroundColorStyle: { rgbColor: rgb(C.white) } },
              horizontalAlignment: "LEFT",
              verticalAlignment: "MIDDLE",
              padding: { top: 8, bottom: 8, left: 8, right: 8 },
              wrapStrategy: "WRAP",
              borders: { bottom: { style: "SOLID_MEDIUM", colorStyle: { rgbColor: rgb(C.deep) } } },
            },
          },
          fields: "userEnteredFormat(backgroundColorStyle,textFormat,horizontalAlignment,verticalAlignment,padding,wrapStrategy,borders)",
        },
      });
      requests.push({ updateDimensionProperties: { range: { sheetId: id, dimension: "ROWS", startIndex: 0, endIndex: 1 }, properties: { pixelSize: 40 }, fields: "pixelSize" } });
      requests.push({ updateDimensionProperties: { range: { sheetId: id, dimension: "ROWS", startIndex: 1, endIndex: rows }, properties: { pixelSize: 30 }, fields: "pixelSize" } });
      t.headers.forEach((h, i) => {
        requests.push({
          updateDimensionProperties: {
            range: { sheetId: id, dimension: "COLUMNS", startIndex: i, endIndex: i + 1 },
            properties: { pixelSize: /** @type {Record<string, number>} */ (WIDTHS)[h] ?? 150 },
            fields: "pixelSize",
          },
        });
        if (WRAP.has(h))
          requests.push({
            repeatCell: { range: { sheetId: id, startRowIndex: 1, endRowIndex: rows, startColumnIndex: i, endColumnIndex: i + 1 }, cell: { userEnteredFormat: { wrapStrategy: "WRAP" } }, fields: "userEnteredFormat.wrapStrategy" },
          });
        if (h === "ID")
          requests.push({
            repeatCell: {
              range: { sheetId: id, startRowIndex: 1, endRowIndex: rows, startColumnIndex: i, endColumnIndex: i + 1 },
              cell: { userEnteredFormat: { textFormat: { fontFamily: "Roboto Mono", fontSize: 9, foregroundColorStyle: { rgbColor: rgb(C.royal) } } } },
              fields: "userEnteredFormat.textFormat",
            },
          });
      });

      // Alternating rows (lavender mist), added once
      if (!sh.bandedRanges?.length)
        requests.push({
          addBanding: {
            bandedRange: {
              range: { sheetId: id, startRowIndex: 0, endRowIndex: rows, startColumnIndex: 0, endColumnIndex: cols },
              rowProperties: { headerColorStyle: { rgbColor: rgb(C.royal) }, firstBandColorStyle: { rgbColor: rgb(C.white) }, secondBandColorStyle: { rgbColor: rgb(C.mist) } },
            },
          },
        });

      // Filter buttons on the header
      requests.push({ setBasicFilter: { filter: { range: { sheetId: id, startRowIndex: 0, endRowIndex: rows, startColumnIndex: 0, endColumnIndex: cols } } } });

      if (statusCol >= 0) {
        const statusRange = { sheetId: id, startRowIndex: 1, endRowIndex: rows, startColumnIndex: statusCol, endColumnIndex: statusCol + 1 };
        // Dropdown
        requests.push({
          setDataValidation: {
            range: statusRange,
            rule: { condition: { type: "ONE_OF_LIST", values: t.statuses.map((s) => ({ userEnteredValue: s })) }, showCustomUi: true, strict: false },
          },
        });
        requests.push({
          repeatCell: { range: statusRange, cell: { userEnteredFormat: { horizontalAlignment: "CENTER", textFormat: { bold: true } } }, fields: "userEnteredFormat(horizontalAlignment,textFormat.bold)" },
        });
        // Replace our colour rules (keeps this idempotent)
        for (let k = (sh.conditionalFormats?.length ?? 0) - 1; k >= 0; k--) requests.push({ deleteConditionalFormatRule: { sheetId: id, index: k } });
        t.statuses.forEach((s, k) => {
          const [bg, fg] = STATUS_COLORS[s] ?? ["#ECEAF2", "#55506A"];
          requests.push({
            addConditionalFormatRule: {
              index: k,
              rule: {
                ranges: [statusRange],
                booleanRule: {
                  condition: { type: "TEXT_EQ", values: [{ userEnteredValue: s }] },
                  format: { backgroundColorStyle: { rgbColor: rgb(bg) }, textFormat: { foregroundColorStyle: { rgbColor: rgb(fg) }, bold: true } },
                },
              },
            },
          });
        });
      }
    }
    await api(":batchUpdate", { method: "POST", body: JSON.stringify({ requests }) });
    log("Applied TORQIEVO styling: violet headers, frozen header, column widths, banded rows, filters and Status dropdowns.");
  }

  tabsReady = true;
  return { title: m.properties.title, created: missing.map((t) => t.name), warnings };
}

/* ───────────────────────── Rows ───────────────────────── */

let tabsReady = false;

/** Makes sure every tab exists before reading or writing (styles brand-new tabs too). */
async function ensureTabs() {
  if (tabsReady) return;
  const m = await meta();
  const existing = new Set(m.sheets.map((s) => s.properties.title));
  const missing = Object.values(TABS).some((t) => !existing.has(t.name));
  if (missing) await setupSheets({ style: true });
  tabsReady = true;
}

/** @param {TabKey} tab @param {string[]} row */
export async function appendRow(tab, row) {
  await ensureTabs();
  const range = encodeURIComponent(`${q(TABS[tab].name)}!A:A`);
  await api(`/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, { method: "POST", body: JSON.stringify({ values: [row] }) });
}

/** @param {TabKey} tab @returns {Promise<string[][]>} */
export async function readRows(tab) {
  await ensureTabs();
  const range = encodeURIComponent(`${q(TABS[tab].name)}!A2:Z`);
  const data = /** @type {{ values?: string[][] }} */ (await api(`/values/${range}`));
  return data.values ?? [];
}

/** Updates the Status cell of a row, matched by its ID column (B). @param {TabKey} tab @param {string} id @param {string} status */
export async function updateStatus(tab, id, status) {
  const rows = await readRows(tab);
  const index = rows.findIndex((r) => r[1] === id);
  if (index === -1) return false;
  const col = String.fromCharCode(65 + TABS[tab].headers.length - 1); // last column = Status
  const range = encodeURIComponent(`${q(TABS[tab].name)}!${col}${index + 2}`);
  await api(`/values/${range}?valueInputOption=RAW`, { method: "PUT", body: JSON.stringify({ values: [[status]] }) });
  return true;
}

/** True when LOAD_SPREADSHEET_TABLES (or loadSpreadSheetTable) is set to true / yes / 1. */
export function setupOnStartEnabled() {
  const v = clean(process.env.LOAD_SPREADSHEET_TABLES ?? process.env.loadSpreadSheetTable);
  return /^(true|yes|1|on)$/i.test(v);
}
