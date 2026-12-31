// Arabic text that mentions code (`@import "x"`, `.card`, `<div>`, `map()`) is reordered by the bidi algorithm: the leading
// or trailing punctuation jumps to the other end. Each such run is isolated as left-to-right so it reads as written.
const Q = "(?:\\s*\"[^\"\\u0600-\\u06FF]*\")";
const RUN = new RegExp(
  "(?:(?<![\\w\\u0600-\\u06FF])(?:@|\\.|#|--?|::?|\\/)(?=[A-Za-z])[A-Za-z][\\w\\-./:]*(?:\\([^()\\u0600-\\u06FF]*\\))?" + Q + "?;?" +
  "|<\\/?[A-Za-z][^<>\\u0600-\\u06FF]*>" +
  "|[A-Za-z_$][\\w$.]*(?:\\([^()\\u0600-\\u06FF]*\\)|\\[\\]);?)", "g");
const SKIP = "code,pre,textarea,option,script,style,svg,select,.cm-editor,[dir=ltr],[contenteditable]";

// Invisible isolate characters (LRI … PDI) rather than elements: inside a flex or grid box a new element would become
// its own column and break the layout.
const LRI = "\u2066", PDI = "\u2069";
function wrap(node) {
  const text = node.nodeValue;
  const parent = node.parentElement;
  if (!parent || text.includes(LRI) || !/[\u0600-\u06FF]/.test(parent.textContent) || parent.closest(SKIP)) return;
  const next = text.replace(RUN, (run) => {
    const stop = run.endsWith(".") ? "." : ""; // a full stop belongs to the Arabic sentence
    return LRI + run.slice(0, run.length - stop.length) + PDI + stop;
  });
  if (next !== text) node.nodeValue = next;
}

function isolate(root) {
  if (document.documentElement.dir !== "rtl") return;
  if (root.nodeType === 3) { wrap(root); return; }
  if (root.nodeType !== 1 || root.closest(SKIP)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(wrap);
}

export function watchBidi(root) {
  isolate(root);
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.isConnected) isolate(n);
  }).observe(root, { childList: true, subtree: true });
}
