// POST /api/code  { prompt, lang }  ->  { code, provider }
// Free-tier only. Providers are tried in order; each needs an optional env var (free keys), the last one is keyless.
//   GEMINI_API_KEY (Google AI Studio free tier) · GROQ_API_KEY · OPENROUTER_API_KEY · none -> Pollinations (anonymous)
// If every provider fails the client falls back to its built-in offline builders, so the feature never dead-ends.
const SYSTEM = [
  "You are the code assistant inside FAYBIT, a free platform that teaches web development.",
  "The user describes a small front-end piece (a button, card, navbar, grid layout, form, animation, JS helper...).",
  "Reply with ONE complete, self-contained HTML document inside a single ```html fence and nothing after it.",
  "Rules: HTML + CSS only unless JavaScript is truly needed (then a short <script> at the end). No external libraries, fonts or images.",
  "Use modern CSS (flex/grid, custom properties, clamp), responsive from 320px, accessible (labels, contrast, focus styles).",
  "If the request is Arabic, set <html lang=\"ar\" dir=\"rtl\"> and write visible text in Arabic. Keep code comments short and in the user's language.",
  "If the request is not about web front-end code, reply with a tiny HTML page that says so politely."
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
  const j = await post(url, key ? { authorization: "Bearer " + key } : {}, { model, temperature: 0.4, max_tokens: 1800, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: prompt }] });
  return j?.choices?.[0]?.message?.content || "";
};
const gemini = (key) => async (prompt) => {
  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  const j = await post(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { "x-goog-api-key": key },
    { systemInstruction: { parts: [{ text: SYSTEM }] }, contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 2048 } });
  return (j?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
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
  const code = (m ? m[1] : text).trim();
  return /<\/?[a-z][\s\S]*>/i.test(code) ? code : "";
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
  const prev = typeof b?.code === "string" ? b.code.slice(0, 8000) : "";
  const user = (b?.lang === "en" ? "Request (English): " : "الطلب (عربي): ") + prompt +
    (prev ? "\n\nThis is the current code. Apply the request as a modification of it and return the full updated document:\n```html\n" + prev + "\n```" : "");
  for (const [name, run] of providers()) {
    try { const code = extractCode(await run(user)); if (code) return res.status(200).json({ code: code.slice(0, 20000), provider: name }); } catch { /* next provider */ }
  }
  return res.status(503).json({ error: "unavailable" });
}
