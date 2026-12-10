/**
 * Runs once when the server starts.
 * If LOAD_SPREADSHEET_TABLES=true, it creates and styles the Google Sheets tabs
 * (Plan Requests, Enquiries, Callbacks, Cancellations). If it's false or missing, it skips this.
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const core = await import("./lib/sheets-core.mjs");
  if (!core.setupOnStartEnabled()) return;
  if (!core.sheetsConfigured()) {
    console.warn("[sheets] LOAD_SPREADSHEET_TABLES is true, but the Google Sheets keys are empty. Skipping table setup.");
    return;
  }
  // Don't hold up the server: run in the background and report the result in the terminal / Vercel logs.
  void core
    .setupSheets({ log: (msg: string) => console.log(`[sheets] ${msg}`) })
    .then((r) => console.log(`[sheets] Tables ready in "${r.title}".${r.warnings.length ? ` ${r.warnings.length} warning(s) above.` : ""}`))
    .catch((err: unknown) => console.error(`[sheets] Table setup failed: ${core.explain(err)}`));
}
