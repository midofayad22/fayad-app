/*
  Module Worker: Python (CPython compiled to WebAssembly, vendored Pyodide) loaded on first use.
  Learner code runs here, away from the page: it has no DOM, and a run that never ends is stopped by terminating the worker.
*/
const BASE = new URL("../../vendor/pyodide-314.0.8/", import.meta.url).href;
let ready = null;

self.onmessage = async ({ data: { id, code } }) => {
  const out = [];
  let size = 0;
  const write = (line) => { if (size < 20000) { out.push(line); size += line.length + 1; } };
  try {
    ready = ready || import(BASE + "pyodide.mjs").then((m) => m.loadPyodide({ indexURL: BASE }));
    const py = await ready;
    py.setStdout({ batched: write });
    py.setStderr({ batched: write });
    py.setStdin({ stdin: () => null }); // input() raises EOFError: the lessons pass values in variables instead
    self.postMessage({ id, started: true });
    const globals = py.globals.get("dict")(); // every run starts clean
    globals.set("__name__", "__main__");
    try {
      await py.runPythonAsync(code, { globals, filename: "main.py" });
      self.postMessage({ id, out: out.join("\n") });
    } catch (err) {
      const lines = String(err.message || err).trimEnd().split("\n");
      const from = lines.findIndex((l) => l.includes('"main.py"')); // hide the frames of the runtime itself
      self.postMessage({ id, out: out.join("\n"), error: (from >= 0 ? lines.slice(from) : lines.slice(-3)).join("\n") });
    } finally {
      globals.destroy();
    }
  } catch (err) {
    ready = null;
    self.postMessage({ id, failed: String((err && err.message) || err) });
  }
};
