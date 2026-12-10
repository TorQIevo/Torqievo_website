# Connect Google Sheets (about 10 minutes)

The website saves every **plan request** (from the Get started pop-up), **project enquiry**, **callback request** and **project cancellation request** as a new row in a Google Sheet you own.

## 1. Create the sheet

1. Go to [sheets.new](https://sheets.new) and name it, for example, `TORQIEVO Website Leads`.
2. Copy the ID from its URL: `https://docs.google.com/spreadsheets/d/`**`THIS_LONG_ID`**`/edit`. This is your `GOOGLE_SHEET_ID`.

You don't need to add tabs or headers. The site creates and styles **Plan Requests**, **Enquiries**, **Callbacks** and **Cancellations** for you (see step 5).

> If you connected a sheet before this update, rename or delete the old **Plan Requests** and **Enquiries** tabs (their columns changed). The setup will recreate them with the new headers. The setup never deletes data. If a tab already has data with different columns, it warns you instead of touching it.

## 2. Create a service account

1. Open [console.cloud.google.com](https://console.cloud.google.com) and create a project (for example `torqievo-website`).
2. Go to **APIs & Services → Library**, search for **Google Sheets API** and click **Enable**.
3. Go to **IAM & Admin → Service Accounts → Create service account**. Name it `website`, then click **Done** (no roles needed).
4. Open the new service account → **Keys → Add key → Create new key → JSON**. A `.json` file downloads. Keep it private.

From that JSON file:

- `client_email` → `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `private_key` → `GOOGLE_PRIVATE_KEY`

## 3. Share the sheet with the service account

In your Google Sheet, click **Share**, paste the `client_email` address, give it **Editor** access, untick "Notify people", and click **Share**.

## 4. Add the keys

### On your computer (`.env.local`): choose ONE option

**Option A: paste the values.** The private key must be on **one line, inside double quotes**, with the `\n` characters exactly as they appear in the JSON file:

```
GOOGLE_SHEET_ID=1AbC...xyz
GOOGLE_SERVICE_ACCOUNT_EMAIL=website@your-project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
LOAD_SPREADSHEET_TABLES=true
ADMIN_PASSWORD=choose-a-strong-password
```

> ⚠️ **The most common mistake** is pasting the key over several lines without quotes. Only the first line (`-----BEGIN PRIVATE KEY-----`) gets read, and you see `DECODER routines::unsupported`. Keep it on one line, in quotes.

**Option B: use the JSON file (easiest).** Copy the downloaded JSON file into the project folder, rename it `service-account.json` (it is git-ignored), and set:

```
GOOGLE_SHEET_ID=1AbC...xyz
GOOGLE_SERVICE_ACCOUNT_KEY_FILE=./service-account.json
LOAD_SPREADSHEET_TABLES=true
ADMIN_PASSWORD=choose-a-strong-password
```

### On Vercel

Go to Project → Settings → Environment Variables and add `GOOGLE_SHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `LOAD_SPREADSHEET_TABLES` and `ADMIN_PASSWORD`. For `GOOGLE_PRIVATE_KEY`, paste the whole key, including the BEGIN and END lines. Either real line breaks or `\n` work there. Then redeploy. (Option B is for your computer only, because the JSON file isn't uploaded.)

## 5. Check and create the tables

Run this in the project folder:

```
npm run sheets:check
```

It checks each step in plain English:
- the keys are found
- the private key is valid
- Google accepts the sign-in
- the sheet is shared with the service account

Then it creates and styles all 4 tabs. If something is wrong, it tells you exactly what to fix.

**Automatic setup on server start:** with `LOAD_SPREADSHEET_TABLES=true`, the same setup runs every time the server starts (`npm run dev`, `npm start` or a Vercel deployment). The result appears in the terminal or in Vercel → Logs as `[sheets] …` lines. Set it to `false` to skip. Tabs are still created automatically the first time a form is submitted.

**How the tables look:**
- a violet (#6A2FC8) header row with white bold Montserrat text, frozen with the first 3 columns so they stay visible while scrolling
- sized columns, with wrapped text for long messages
- white and lavender-mist (#F2E9FF) alternating rows, and filter buttons on every header
- a **Status** dropdown with a colour for each status
- a coloured tab for each sheet

> The setup replaces conditional-formatting rules on these 4 tabs (to keep the Status colours correct). Your data is never changed.

## 6. Test

Submit a form on your site, then check the sheet. The new row should appear within a second or two. Open **/admin** to see it.

**If it doesn't work:**
- run `npm run sheets:check` first
- if it can't connect: check that the Sheets API is enabled and that the sheet is shared with the service-account email as Editor
- errors also appear in the terminal or in Vercel → Project → Logs
