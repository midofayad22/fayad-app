// Main-thread side of the TypeScript runtime: one lazily created module Worker (js/engine/ts-worker.js), promise API.
import { PRELUDE } from "./ts-core.js";

let worker = null, seq = 0; const pending = new Map();

export function compileTs(code, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    if (!worker) {
      worker = new Worker(new URL("./ts-worker.js", import.meta.url), { type: "module" });
      worker.onmessage = (e) => { const p = pending.get(e.data.id); if (!p) return; pending.delete(e.data.id); clearTimeout(p.t); e.data.error ? p.reject(new Error(e.data.error)) : p.resolve(e.data); };
      worker.onerror = () => { for (const p of pending.values()) { clearTimeout(p.t); p.reject(new Error("worker")); } pending.clear(); worker = null; };
    }
    const id = ++seq;
    pending.set(id, { resolve, reject, t: setTimeout(() => { pending.delete(id); reject(new Error("timeout")); }, timeoutMs) });
    worker.postMessage({ id, code });
  });
}
export { PRELUDE };
export const formatDiagnostics = (ds) => ds.map((d) => `TS${d.code} (${d.line}:${d.col}) ${d.message}`).join("\n");
