/* Runs one reference example in an isolated Worker (no DOM, no cookies, no access to the page). Output is console.log text only. */
self.onmessage = (e) => {
  const out = [];
  const fmt = (v) => { try { return typeof v === "string" ? v : JSON.stringify(v, (k, x) => (typeof x === "function" ? "[Function]" : x)); } catch { return String(v); } };
  const send = () => self.postMessage({ out });
  self.console = { log: (...a) => out.push(a.map(fmt).join(" ")), error: (...a) => out.push("Error: " + a.map(fmt).join(" ")), warn: (...a) => out.push(a.map(fmt).join(" ")) };
  try { new Function("console", e.data)(self.console); } catch (err) { out.push("Error: " + (err && err.message)); }
  setTimeout(send, 250);   // let timers/promises in the example print before reporting
};
