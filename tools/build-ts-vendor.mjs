// Builds vendor/typescript-6.0.3/ from the npm package `typescript@6.0.3` (the last release on the JavaScript codebase; 7.x is a native binary with no browser build).
//   typescript.min.js  – the compiler, minified (whitespace + syntax only), loaded lazily by js/engine/ts-worker.js and by tests/ts-content.test.mjs
//   lib.bundle.d.ts    – ES2022 + decorators lib files flattened into ONE file (no DOM) so the in-browser checker needs a single fetch
//   globals.d.ts       – the few runtime globals the lessons use (console, timers, AbortController …) declared by hand
// Usage: npm pack typescript@6.0.3 && tar xzf typescript-6.0.3.tgz -C /tmp/ts && node tools/build-ts-vendor.mjs /tmp/ts/package
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const pkg = process.argv[2]; if (!pkg) throw new Error("usage: node tools/build-ts-vendor.mjs <unpacked typescript package dir>");
const { transformSync } = createRequire(import.meta.url)("esbuild");
const out = "vendor/typescript-6.0.3"; fs.mkdirSync(out, { recursive: true });
const min = transformSync(fs.readFileSync(path.join(pkg, "lib/typescript.js"), "utf8"), { minify: true, legalComments: "none", target: "es2020" }).code;
fs.writeFileSync(path.join(out, "typescript.min.js"), min.replace(/\n?\/\/# sourceMappingURL=[^\n]*\s*$/, "") + "\nglobalThis.ts = ts;\n");
const seen = new Set(); const parts = [];
const add = (name) => {
  if (seen.has(name)) return; seen.add(name);
  const src = fs.readFileSync(path.join(pkg, "lib", `lib.${name}.d.ts`), "utf8");
  for (const m of src.matchAll(/\/\/\/\s*<reference lib="([^"]+)"\s*\/>/g)) add(m[1]);
  parts.push(`// ---- lib.${name}.d.ts ----\n` + src.replace(/\/\/\/\s*<reference lib="[^"]+"\s*\/>\s*/g, ""));
};
add("es2022"); add("decorators"); add("decorators.legacy");
fs.writeFileSync(path.join(out, "lib.bundle.d.ts"), parts.join("\n"));
fs.writeFileSync(path.join(out, "globals.d.ts"), `// Minimal runtime globals available to the lessons (the real lib.dom.d.ts is 2.3 MB and not needed).
declare const console: { log(...a: unknown[]): void; error(...a: unknown[]): void; warn(...a: unknown[]): void; info(...a: unknown[]): void; table(d: unknown): void };
declare function setTimeout(cb: (...a: any[]) => void, ms?: number, ...args: any[]): number;
declare function clearTimeout(id: number | undefined): void;
declare function setInterval(cb: (...a: any[]) => void, ms?: number, ...args: any[]): number;
declare function clearInterval(id: number | undefined): void;
declare function queueMicrotask(cb: () => void): void;
declare function structuredClone<T>(v: T): T;
declare const performance: { now(): number };
declare class AbortSignal { readonly aborted: boolean; readonly reason: any; addEventListener(t: "abort", cb: () => void): void; throwIfAborted(): void; static abort(reason?: any): AbortSignal; static timeout(ms: number): AbortSignal }
declare class AbortController { readonly signal: AbortSignal; abort(reason?: any): void }
declare class URL { constructor(u: string, base?: string); readonly href: string; readonly origin: string; readonly pathname: string; readonly search: string; readonly searchParams: URLSearchParams; readonly hostname: string }
declare class URLSearchParams { constructor(init?: string | Record<string, string>); get(k: string): string | null; has(k: string): boolean; append(k: string, v: string): void; toString(): string }
`);
for (const f of fs.readdirSync(out)) console.log(f, fs.statSync(path.join(out, f)).size);
