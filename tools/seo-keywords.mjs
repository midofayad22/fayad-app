// Idempotent SEO pass for the learning tracks (run: node tools/seo-keywords.mjs).
// Rewrites titles / descriptions / keywords / H1 of the generated lesson indexes, lesson pages and the track landing pages so that
// searches like "تعلم HTML", "تعلم جافاسكربت بالعربي", "learn CSS" match the right page. Content and URLs are untouched.
import fs from "node:fs"; import path from "node:path";
const T = {
  "fundamentals/computer-basics": { ar: "أساسيات الكمبيوتر", en: "Computer Basics", kw: { ar: ["أساسيات الحاسوب", "مقدمة في الكمبيوتر", "الشبكات والأمن السيبراني"], en: ["computer fundamentals", "how computers work", "networking basics"] }, landing: "fundamentals/computer-basics/com.html" },
  "fundamentals/programming-basics": { ar: "أساسيات البرمجة", en: "Programming Basics", kw: { ar: ["تعلم البرمجة من الصفر", "المتغيرات والحلقات والدوال", "مقدمة في البرمجة"], en: ["learn programming", "variables loops functions", "intro to programming"] }, landing: "fundamentals/programming-basics/prg.html" },
  "html-learning": { ar: "HTML", en: "HTML", kw: { ar: ["تعلم html", "شرح html", "لغة html للمبتدئين", "html5 بالعربي"], en: ["html tutorial", "html5", "html for beginners", "semantic html"] }, landing: "html-learning/html-learning.html" },
  "css-learning": { ar: "CSS", en: "CSS", kw: { ar: ["تعلم css", "شرح css", "flexbox و grid", "css3 بالعربي"], en: ["css tutorial", "flexbox", "css grid", "css for beginners"] }, landing: "css-learning/css-learning.html" },
  "javascript-learning": { ar: "JavaScript", en: "JavaScript", kw: { ar: ["تعلم جافاسكربت", "تعلم javascript", "شرح جافا سكريبت", "js للمبتدئين"], en: ["javascript tutorial", "learn js", "javascript for beginners", "dom events"] }, landing: "javascript-learning/javascript-learning.html" },
  "advanced-javascript": { ar: "JavaScript المتقدم", en: "Advanced JavaScript", kw: { ar: ["جافاسكربت متقدم", "async await", "closures", "javascript احترافي"], en: ["advanced javascript", "async await", "closures", "es6+"] }, landing: "advanced-javascript/advanced-javascript.html" },
  "typescript-learning": { ar: "TypeScript", en: "TypeScript", kw: { ar: ["تعلم تايب سكريبت", "تعلم typescript", "شرح typescript"], en: ["typescript tutorial", "learn typescript", "typescript types"] }, landing: "typescript-learning/typescript-learning.html" },
  "bootstrap-learning": { ar: "Bootstrap 5", en: "Bootstrap 5", kw: { ar: ["تعلم bootstrap", "شرح بوتستراب", "bootstrap 5 بالعربي"], en: ["bootstrap 5 tutorial", "learn bootstrap", "bootstrap grid"] }, landing: "bootstrap-learning/bootstrap-learning.html" },
  "tailwind-learning": { ar: "Tailwind CSS", en: "Tailwind CSS", kw: { ar: ["تعلم tailwind", "شرح تيلويند", "tailwind css بالعربي"], en: ["tailwind css tutorial", "learn tailwind", "utility-first css"] }, landing: "tailwind-learning/tailwind-learning.html" },
  "angular-learning": { ar: "Angular", en: "Angular", kw: { ar: ["تعلم angular", "شرح انجولار", "angular بالعربي"], en: ["angular tutorial", "learn angular", "angular components"] }, landing: "angular-learning/angular-learning.html" },
  "react-learning": { ar: "React", en: "React", kw: { ar: ["تعلم react", "شرح ريأكت", "react بالعربي", "react hooks"], en: ["react tutorial", "learn react", "react hooks"] }, landing: "react-learning/react-learning.html" },
  "vue-learning": { ar: "Vue.js", en: "Vue.js", kw: { ar: ["تعلم vue", "شرح فيو", "vue.js بالعربي"], en: ["vue tutorial", "learn vue", "vue composition api"] }, landing: "vue-learning/vue-learning.html" }
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<");
function setMeta(s, name, content, attr = "name") {
  const re = new RegExp(`<meta ${attr}="${name}" content="[^"]*" ?/?>`);
  const tag = `<meta ${attr}="${name}" content="${esc(content)}" />`;
  return re.test(s) ? s.replace(re, tag) : s.replace(/(<meta name="description"[^>]*>)/, `$1\n    ${tag}`);
}
function apply(f, { title, desc, h1 }, kw) {
  let s = fs.readFileSync(f, "utf8"), o = s;
  s = s.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  if (desc) { s = s.replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(desc)}$2`); s = s.replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(desc)}$2`); s = s.replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(desc)}$2`); }
  s = s.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`).replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`);
  if (kw) s = setMeta(s, "keywords", kw);
  if (h1) s = s.replace(/(<h1 class="lp-h1">)[^<]*(<\/h1>)/, `$1${esc(h1)}$2`);
  if (s !== o) fs.writeFileSync(f, s); return s !== o;
}
let n = 0;
for (const [dir, t] of Object.entries(T)) for (const lang of ["ar", "en"]) {
  const base = (lang === "en" ? "en/" : "") + dir + "/lessons";
  if (!fs.existsSync(base)) continue;
  const name = t[lang], kws = [...(lang === "ar" ? [`تعلم ${name}`, `تعلم ${name} من الصفر`, `دورة ${name} بالعربي`, `دروس ${name}`] : [`learn ${name}`, `${name} tutorial`, `${name} course free`, `${name} lessons`]), ...t.kw[lang], "FAYBIT"].join(", ");
  const idx = path.join(base, "index.html"), idxHtml = fs.readFileSync(idx, "utf8"), count = (idxHtml.match(/<li><a href=/g) || []).length;
  if (lang === "ar") {
    n += apply(idx, { title: `تعلم ${name} بالعربي: ${count} درسًا مجانيًا بأمثلة واختبارات | FAYBIT`, desc: `دورة تعلم ${name} المجانية بالعربي من الصفر: ${count} درسًا مرتبة مع أمثلة تعمل في المتصفح وتمارين واختبارات تفاعلية وتتبع لتقدمك على منصة FAYBIT.`, h1: `تعلم ${name} بالعربي — فهرس الدروس` }, kws);
  } else {
    n += apply(idx, { title: `Learn ${name} free: ${count} step-by-step lessons with quizzes | FAYBIT`, desc: `Free ${name} course from zero: ${count} ordered lessons with runnable examples, exercises and interactive quizzes, plus progress tracking, on FAYBIT.`, h1: `Learn ${name} — all ${count} lessons` }, kws);
  }
  for (const e of fs.readdirSync(base)) {
    if (e === "index.html" || !e.endsWith(".html")) continue;
    const f = path.join(base, e), s = fs.readFileSync(f, "utf8"), h1 = unesc((s.match(/<h1 class="lp-h1">([^<]*)<\/h1>/) || [])[1] || ""); if (!h1) continue;
    n += apply(f, { title: lang === "ar" ? `${h1} — تعلم ${name} بالعربي | FAYBIT` : `${h1} — Learn ${name} | FAYBIT` }, kws);
  }
  if (lang === "ar" && fs.existsSync(t.landing)) {
    n += apply(t.landing, { title: `تعلم ${name} من الصفر بالعربي — دورة مجانية تفاعلية | FAYBIT`, desc: `ابدأ تعلم ${name} مجانًا بالعربي: ${count} درسًا مرتبة، أمثلة تعمل داخل الصفحة، تمارين واختبارات، وتقدمك يُحفظ تلقائيًا على FAYBIT.` }, kws);
  }
}
console.log("files changed:", n);
