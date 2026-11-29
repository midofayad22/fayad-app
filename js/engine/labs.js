/*
  Interactive labs ("simulations") for the Computer and Programming tracks.
  A lab is a small, self-contained widget (pure DOM, no eval, no network) mounted under the lesson text.
  Registry: lesson id -> lab spec, defined in js/labs/{com,prg}.js. Everything the learner types is shown with textContent.
*/
import { COM } from "../labs/com.js";
import { PRG } from "../labs/prg.js";
import { h } from "../labs/kit.js";

const REG = { ...COM, ...PRG };
const key = (id) => `fy-lab:${id}`;
const get = (id) => { try { return localStorage.getItem(key(id)) === "1"; } catch { return false; } };
const put = (id) => { try { localStorage.setItem(key(id), "1"); } catch { /* storage unavailable */ } };

export const hasLab = (id) => Boolean(REG[id]);

export function mountLab(root, id, { lang = "ar", doc = document } = {}) {
  root.querySelector(".fx-lab")?.remove();
  const spec = REG[id];
  if (!spec) return null;
  const L = (p) => (p && typeof p === "object" ? p[lang] ?? p.ar : p);
  const card = h(doc, "section", { class: "fx-lab", "aria-label": lang === "en" ? "Simulation" : "محاكاة" });
  const badge = h(doc, "span", { class: "fx-lab-badge", hidden: true }, lang === "en" ? "✓ Goal reached" : "✓ تم تحقيق الهدف");
  card.append(
    h(doc, "div", { class: "fx-lab-head" },
      h(doc, "span", { class: "fx-lab-kicker" }, lang === "en" ? "Simulation" : "محاكاة تفاعلية"),
      h(doc, "h3", {}, L(spec.title)), badge),
    h(doc, "p", { class: "fx-lab-intro" }, L(spec.intro)));
  const body = h(doc, "div", { class: "fx-lab-body" });
  card.appendChild(body);
  const done = () => { badge.hidden = false; card.classList.add("is-done"); put(id); };
  if (get(id)) { badge.hidden = false; card.classList.add("is-done"); }
  try { spec.build(body, { lang, doc, L, h: (...a) => h(doc, ...a), done }); }
  catch (e) { body.textContent = (lang === "en" ? "This simulation could not start: " : "تعذّر تشغيل المحاكاة: ") + e.message; }
  const anchor = root.querySelector("details.fx-sec");
  if (anchor) anchor.after(card); else root.appendChild(card);
  return card;
}
