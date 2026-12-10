import "server-only";

/** Server-only entry point for the Google Sheets client. The implementation lives in sheets-core.mjs. */
export {
  TABS,
  STATUSES,
  CANCEL_STATUSES,
  SheetsError,
  explain,
  sheetsConfigured,
  setupSheets,
  appendRow,
  readRows,
  updateStatus,
} from "./sheets-core.mjs";
export type { TabKey } from "./sheets-core.mjs";
