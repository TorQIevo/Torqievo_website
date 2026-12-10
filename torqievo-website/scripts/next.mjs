#!/usr/bin/env node
/**
 * Runs Next.js and picks the right compiler automatically.
 *
 * Next.js normally uses a native compiler file (@next/swc-<platform>). Some Windows PCs block it
 * (Smart App Control / Application Control: "An Application Control policy has blocked this file").
 * When that happens, this script switches to the WebAssembly compiler (@next/swc-wasm-nodejs)
 * and webpack mode, so `npm run dev`, `npm run build` and `npm start` keep working with no setup.
 *
 * Usage: node scripts/next.mjs <dev|build|start> [...next args]
 */
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const [command = "dev", ...args] = process.argv.slice(2);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nextDir = path.dirname(require.resolve("next/package.json"));
const nextBin = path.join(nextDir, "dist", "bin", "next");

/** Returns true if a native SWC compiler for this machine can be loaded. */
function nativeSwcWorks() {
  const scopeDir = path.join(root, "node_modules", "@next");
  let candidates = [];
  try {
    candidates = fs
      .readdirSync(scopeDir)
      .filter((d) => d.startsWith(`swc-${process.platform}-${process.arch}`));
  } catch {
    return false;
  }
  for (const dir of candidates) {
    const pkgDir = path.join(scopeDir, dir);
    const file = fs.readdirSync(pkgDir).find((f) => f.endsWith(".node"));
    if (!file) continue;
    try {
      require(path.join(pkgDir, file));
      return true;
    } catch {
      // Blocked or incompatible: try the next candidate.
    }
  }
  return false;
}

/** Puts the WebAssembly compiler where Next.js looks for its fallback (next/wasm/...). */
function prepareWasm() {
  let src;
  try {
    src = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  } catch {
    return false;
  }
  const dest = path.join(nextDir, "wasm", "@next", "swc-wasm-nodejs");
  const srcVersion = JSON.parse(fs.readFileSync(path.join(src, "package.json"), "utf8")).version;
  let destVersion = "";
  try {
    destVersion = JSON.parse(fs.readFileSync(path.join(dest, "package.json"), "utf8")).version;
  } catch {}
  if (destVersion !== srcVersion) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.cpSync(src, dest, { recursive: true, force: true });
  }
  return true;
}

if (process.argv.includes("--prepare-only")) {
  // Used by "postinstall": quietly get the fallback ready, never fail the install.
  try {
    if (!nativeSwcWorks()) prepareWasm();
  } catch {}
  process.exit(0);
}

const onVercel = Boolean(process.env.VERCEL);
const useWasm = !onVercel && !nativeSwcWorks();
const finalArgs = [command, ...args];

if (useWasm) {
  if (!prepareWasm()) {
    console.error(
      "\n✖ The native Next.js compiler is blocked on this computer and the WebAssembly fallback is missing.\n" +
        "  Run `npm install` again, then retry.\n",
    );
    process.exit(1);
  }
  // Turbopack needs the native compiler, so use webpack for dev and build.
  if ((command === "dev" || command === "build") && !args.includes("--webpack")) finalArgs.push("--webpack");
  console.log(
    "\n  ℹ Native compiler blocked by Windows (Smart App Control). Using the WebAssembly compiler in webpack mode.\n" +
      "    Everything works; the first page load is just a little slower. You can ignore the yellow SWC warning below.\n",
  );
}

const child = spawn(process.execPath, [nextBin, ...finalArgs], { stdio: "inherit", env: process.env });
child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  else process.exit(code ?? 0);
});
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => child.kill(sig));
