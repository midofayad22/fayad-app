import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execSync } from "node:child_process";

const files = execSync("git ls-files", { encoding: "utf8" }).split("\n").filter((f) => f && !/^(vendor|node_modules)\//.test(f) && !/package-lock\.json$|\.(webp|png|ico|svg|jpg)$/.test(f));
test("no secrets are committed (service-role keys, JWTs, tokens, private keys)", () => {
  const re = /service_role|sb_secret|eyJhbGciOi[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{30,}|sk-[A-Za-z0-9]{30,}/;
  const hits = files.filter((f) => !/^(docs\/|tests\/security)/.test(f) && re.test(fs.readFileSync(f, "utf8")));
  assert.deepEqual(hits, []);
});
test("vercel.json is valid, sets safe headers and long-lived caching only for versioned vendor files", () => {
  const cfg = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  const h = (src) => Object.fromEntries(cfg.headers.find((x) => x.source === src).headers.map((x) => [x.key, x.value]));
  assert.equal(h("/(.*)")["X-Content-Type-Options"], "nosniff");
  assert.match(h("/vendor/(.*)")["Cache-Control"], /immutable/);
  assert.doesNotMatch(h("/(css|js|content)/(.*)")["Cache-Control"], /immutable/);
  assert.match(h("/service-worker.js")["Cache-Control"], /max-age=0/);
});
test("no eval or new Function in site-origin scripts", () => {
  const bad = files.filter((f) => /^js\/.*\.js$|^(about|content)\/.*\.js$/.test(f) && !/^js\/playground\//.test(f) && f !== "js/engine/ts-worker.js" /* evaluates OUR vendored TypeScript bundle inside a DOM-less Worker (no storage/cookies access); never user code, and not served under the strict app-page CSP */ && f !== "js/game/zombie/sim.js" /* fetched as text and injected INTO the sandboxed opaque-origin frame; never executed on the site origin */ && /\beval\s*\(|new Function\s*\(/.test(fs.readFileSync(f, "utf8")));
  assert.deepEqual(bad, []);
});

test("hardening headers: clickjacking, HSTS, COOP, baseline CSP everywhere and a strict script-src CSP on the app pages", () => {
  const cfg = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
  const all = Object.fromEntries(cfg.headers.find((h) => h.source === "/(.*)").headers.map((h) => [h.key, h.value]));
  assert.equal(all["X-Frame-Options"], "DENY"); assert.match(all["Strict-Transport-Security"], /max-age=\d{7,}/); assert.equal(all["Cross-Origin-Opener-Policy"], "same-origin");
  assert.match(all["Content-Security-Policy"], /frame-ancestors 'none'/); assert.match(all["Content-Security-Policy"], /object-src 'none'/);
  const strict = cfg.headers.find((h) => /login\\\.html/.test(h.source)).headers[0].value;
  assert.match(strict, /script-src 'self' 'sha256-/); assert.doesNotMatch(strict, /script-src[^;]*'unsafe-inline'/); assert.doesNotMatch(strict, /unsafe-eval/);
  for (const f of ["login.html", "index.html", "dashboard.html", "profile.html"]) assert.doesNotMatch(fs.readFileSync(f, "utf8"), /\son(click|submit|load|error)=/, f + " has an inline handler the strict CSP would block");
});
