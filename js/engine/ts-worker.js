/*
  Module Worker: loads the vendored TypeScript compiler on first use and answers { id, code } with { id, diagnostics, js }.
  Kept off the main thread because the first program creation parses the 470 KB lib bundle (about 0.3 s).
*/
import { makeChecker } from "./ts-core.js";

const BASE = new URL("../../vendor/typescript-6.0.3/", import.meta.url);
let checker = null, loading = null;

async function load() {
  // the vendored bundle sets globalThis.ts (tools/build-ts-vendor.mjs), so it loads as an ordinary module: no eval
  const [, lib, globals] = await Promise.all([import(BASE + "typescript.min.js?esm"), /* ?esm: /vendor/ is cached for a year, so the changed file needs a new URL */ ...[BASE + "lib.bundle.d.ts", BASE + "globals.d.ts"].map((u) => fetch(u).then((r) => { if (!r.ok) throw new Error("fetch " + u); return r.text(); }))]);
  checker = makeChecker(globalThis.ts, { lib, globals });
}

self.onmessage = async (e) => {
  const { id, code } = e.data;
  try {
    loading = loading || load();
    await loading;
    self.postMessage({ id, ...checker.run(code) });
  } catch (err) {
    loading = null;
    self.postMessage({ id, error: String((err && err.message) || err) });
  }
};
