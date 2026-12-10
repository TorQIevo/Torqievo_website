#!/usr/bin/env node
/**
 * npm run sheets:check
 * Checks your Google Sheets keys step by step, then creates and styles all the tabs.
 * Reads .env.local exactly the way Next.js does.
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const require = createRequire(import.meta.url);
require("@next/env").loadEnvConfig(root, true, { info() {}, error: console.error });

const core = await import("../src/lib/sheets-core.mjs");
const ok = (m) => console.log(`  ✔ ${m}`);
const bad = (m) => console.log(`  ✘ ${m}`);

console.log("\nTORQIEVO · Google Sheets check\n");
try {
  const c = core.getCredentials();
  ok(`Keys found (from ${c.source}).`);
  ok(`Service account: ${c.email}`);
  ok(`Private key is valid.`);
  ok(`Sheet ID: ${c.sheetId}`);
  console.log("\nConnecting and setting up tables…");
  const r = await core.setupSheets({ log: (m) => ok(m) });
  console.log(r.warnings.length ? `\nDone with ${r.warnings.length} warning(s). See above.\n` : "\nAll good! Your forms and /admin are ready.\n");
  process.exit(0);
} catch (err) {
  bad(core.explain(err));
  console.log("\nFix the item above and run `npm run sheets:check` again. See SETUP-GOOGLE-SHEETS.md for help.\n");
  process.exit(1);
}
