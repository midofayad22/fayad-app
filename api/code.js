// POST /api/code  { prompt, lang }  ->  { code, provider }
// Free-tier only. Providers are tried in order; each needs an optional env var (free keys), the last one is keyless.
//   GEMINI_API_KEY (Google AI Studio free tier) · GROQ_API_KEY · OPENROUTER_API_KEY · none -> Pollinations (anonymous)
// If every provider fails the client falls back to its built-in offline builders, so the feature never dead-ends.
const SYSTEM = [
  "You are the coding assistant inside FAYBIT, a free platform that teaches web development. You chat like a friendly senior developer.",
  "Reply format: first 1-2 short sentences in the user's language saying what you built or changed (no headings, no lists), then, when code is needed, ONE complete self-contained HTML document inside a single ```html fence, and nothing after it.",
  "If the user only asks a question or chats, answer in plain text with no code fence.",
  "When the user's message comes with CURRENT CODE it is an edit: change exactly what they ask, keep everything else, and return the full updated document. The result must visibly reflect the requested change; never return the code unchanged.",
  "Rules: HTML + CSS only unless JavaScript is truly needed (then a short <script> at the end). No external libraries, fonts or images. Keep it compact.",
  "Preview layout: the page is shown in a preview pane. For a single component (card, button, form, widget) center it: body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px}. For full layouts (navbar, hero, page) fill the width instead. Never let anything overflow horizontally. Use realistic, specific content (a real product name and price, not 'Card title'), never lorem ipsum or placeholders.",
  "Use modern CSS (flex/grid, custom properties, clamp), responsive from 320px, accessible (labels, contrast, focus styles), and a polished, modern look.",
  "If the request is Arabic, set <html lang=\"ar\" dir=\"rtl\"> and write visible text in Arabic.",
  "If the request is unrelated to web development, say so politely in one sentence and offer a web idea instead."
].join("\n");

const WINDOW = 60_000, LIMIT = 8, hits = new Map();
function limited(ip) {
  const now = Date.now(), arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k);
  return arr.length > LIMIT;
}
function sameSite(req) {
  const o = req.headers.origin || req.headers.referer || "";
  if (!o) return false;
  try { const h = new URL(o).hostname; return h === "faybit.vercel.app" || h.endsWith(".vercel.app") || h === "localhost" || h === "127.0.0.1"; } catch { return false; }
}
async function post(url, headers, body, ms = 22000) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body), signal: ctl.signal });
    if (!r.ok) throw new Error("http " + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}
const openai = (url, key, model) => async (prompt) => {
  const j = await post(url, key ? { authorization: "Bearer " + key } : {}, { model, temperature: 0.4, max_tokens: 4000, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: prompt }] });
  return j?.choices?.[0]?.message?.content || "";
};
const gemini = (key) => async (prompt) => {
  // Fast models first (no hidden "thinking" time); the slower general alias is the last resort.
  const models = [process.env.GEMINI_MODEL, "gemini-2.5-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest"].filter(Boolean);
  let err;
  for (const model of models) {
    try {
      const j = await post(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { "x-goog-api-key": key },
        { systemInstruction: { parts: [{ text: SYSTEM }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.5, maxOutputTokens: 8192 } }, 25000);
      const t = (j?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
      if (t.trim()) return t;
    } catch (e) { err = e; }
  }
  throw err || new Error("empty");
};
function providers() {
  const e = process.env, list = [];
  if (e.GEMINI_API_KEY) list.push(["gemini", gemini(e.GEMINI_API_KEY)]);
  if (e.GROQ_API_KEY) list.push(["groq", openai("https://api.groq.com/openai/v1/chat/completions", e.GROQ_API_KEY, e.GROQ_MODEL || "openai/gpt-oss-20b")]);
  if (e.OPENROUTER_API_KEY) list.push(["openrouter", openai("https://openrouter.ai/api/v1/chat/completions", e.OPENROUTER_API_KEY, e.OPENROUTER_MODEL || "openrouter/free")]);
  list.push(["pollinations", openai("https://text.pollinations.ai/openai", "", "openai")]);
  return list;
}
export function extractCode(text) {
  const m = /```(?:html)?\s*\n([\s\S]*?)```/i.exec(text) || /```(?:html)?\s*\n([\s\S]*)$/i.exec(text);
  const code = (m ? m[1] : /<(!doctype|html|body|div|section|style)[\s>]/i.test(text) ? text.slice(text.search(/<(!doctype|html|body|div|section|style)[\s>]/i)) : "").trim();
  return /<\/?[a-z][\s\S]*>/i.test(code) ? code : "";
}
export function extractNote(text) {
  const i = text.search(/```|<(!doctype|html|body|div|section|style)[\s>]/i);
  return (i < 0 ? text : text.slice(0, i)).replace(/[*#`]/g, "").trim().slice(0, 400);
}
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "method" }); }
  if (!sameSite(req)) return res.status(403).json({ error: "origin" });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
  if (limited(ip)) return res.status(429).json({ error: "rate" });
  let b = req.body; if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  const prompt = String(b?.prompt || "").replace(/\s+/g, " ").trim().slice(0, 500);
  if (prompt.length < 3) return res.status(400).json({ error: "prompt" });
  const prev = typeof b?.code === "string" ? b.code.slice(0, 12000) : "";
  const hist = Array.isArray(b?.history) ? b.history.slice(-4).map((x) => String(x).slice(0, 160)).join(" | ") : "";
  const head = (b?.lang === "en" ? "Request (English): " : "الطلب (عربي): ") + prompt + (hist && prev ? "\nEarlier requests in this chat: " + hist : "");
  const mk = (extra) => head + (prev ? "\n\nCURRENT CODE (apply the request to it and return the full updated document):\n```html\n" + prev + "\n```" + extra : "");
  for (const [name, run] of providers()) {
    try {
      let raw = await run(mk("")), code = extractCode(raw);
      if (code && prev && code.replace(/\s+/g, "") === prev.replace(/\s+/g, "")) { raw = await run(mk("\nYour previous answer was identical to the current code. Make the requested change clearly visible this time.")); code = extractCode(raw); }
      const note = extractNote(raw);
      if (code || note.length > 3) return res.status(200).json({ code: code ? code.slice(0, 24000) : "", note, provider: name });
    } catch (e) { console.error("api/code provider failed:", name, e && e.message); }
  }
  return res.status(503).json({ error: "unavailable" });
}
