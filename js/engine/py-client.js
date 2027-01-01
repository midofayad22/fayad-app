// Main-thread side of the Python runtime: one lazily created worker, replaced when a run has to be stopped.
let worker = null, seq = 0;
const pending = new Map();

function stop() {
  worker?.terminate(); worker = null;
  for (const p of pending.values()) { clearTimeout(p.timer); p.resolve({ out: "", timeout: true }); }
  pending.clear();
}

/** @returns {Promise<{out:string, error?:string, timeout?:boolean}>} rejects only when Python itself cannot load */
export function runPython(code, { timeoutMs = 8000 } = {}) {
  return new Promise((resolve, reject) => {
    if (!worker) {
      worker = new Worker(new URL("./py-worker.js", import.meta.url), { type: "module" });
      worker.onmessage = ({ data }) => {
        const p = pending.get(data.id);
        if (!p) return;
        clearTimeout(p.timer);
        if (data.started) { p.timer = setTimeout(stop, p.timeoutMs); return; } // the clock starts after Python has loaded
        pending.delete(data.id);
        data.failed ? p.reject(new Error(data.failed)) : p.resolve(data);
      };
      worker.onerror = () => { for (const p of pending.values()) { clearTimeout(p.timer); p.reject(new Error("worker")); } pending.clear(); worker = null; };
    }
    const id = ++seq;
    pending.set(id, { resolve, reject, timeoutMs, timer: setTimeout(() => { pending.delete(id); stop(); reject(new Error("load timeout")); }, 90000) });
    worker.postMessage({ id, code });
  });
}
