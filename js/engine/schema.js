/* Lesson schema validator (docs/lesson-schema.md). Pure; used by tests and available to the engine in dev. */

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const nonEmpty = (s) => typeof s === "string" && s.trim().length > 0;

function checkText(errors, path, v, { optional = false } = {}) {
  if (v === undefined && optional) return;
  if (!isObj(v) || !nonEmpty(v.ar)) { errors.push(`${path}: expected { ar: non-empty string }`); return; }
  for (const [k, val] of Object.entries(v)) if (!/^[a-z]{2}$/.test(k) || !nonEmpty(val)) errors.push(`${path}.${k}: bad language key or empty text`);
}

/** @returns {string[]} list of problems (empty = valid) */
export function validateTrack(track, lessons) {
  const errors = [];
  if (!isObj(track) || !nonEmpty(track.id)) return ["track.id missing"];
  if (track.layout !== undefined && !["foundation", "foundation-lite"].includes(track.layout)) errors.push(`track.layout invalid: ${track.layout}`);
  if (!(["dom-js", "js", "ts", "html", "css", "python", "none"].includes(track.runtime) || /^sim-[a-z]+$/.test(track.runtime || ""))) errors.push(`track.runtime invalid: ${track.runtime}`);
  checkText(errors, "track.title", track.title, { optional: true });
  checkText(errors, "track.practiceHeading", track.practiceHeading, { optional: true });
  checkText(errors, "track.exampleHeading", track.exampleHeading, { optional: true });
  if (track.editorLabel !== undefined && !nonEmpty(track.editorLabel)) errors.push("track.editorLabel must be a non-empty string");
  if (track.quiz !== undefined && !(isObj(track.quiz) && typeof track.quiz.shuffle === "boolean")) errors.push("track.quiz must be { shuffle: boolean }");
  if (track.runtime === "css") { if (!isObj(track.preview)) errors.push("track.preview.html is required by the css runtime"); else checkText(errors, "track.preview.html", track.preview.html); }
  if (track.runtime === "html" && track.preview !== undefined) {
    if (!isObj(track.preview)) errors.push("track.preview must be an object");
    else {
      if (track.preview.head !== undefined && typeof track.preview.head !== "string") errors.push("track.preview.head must be a string (trusted markup)");
      if (track.preview.baseCss !== undefined && typeof track.preview.baseCss !== "boolean") errors.push("track.preview.baseCss must be a boolean");
      if (track.preview.bodyClass !== undefined && typeof track.preview.bodyClass !== "string") errors.push("track.preview.bodyClass must be a string");
    }
  }
  if (!Array.isArray(lessons) || !lessons.length) return [...errors, "lessons must be a non-empty array"];

  const ids = new Set();
  lessons.forEach((l, i) => {
    const at = `lesson[${i}]`;
    const want = `${track.id}-${String(i + 1).padStart(2, "0")}`;
    if (l.id !== want) errors.push(`${at}.id: expected "${want}" (ids are contiguous and ordered), got "${l.id}"`);
    if (ids.has(l.id)) errors.push(`${at}.id duplicated`);
    ids.add(l.id);
    checkText(errors, `${at}.title`, l.title);
    checkText(errors, `${at}.description`, l.description, { optional: true });
    // optional "foundation" fields (Programming Fundamentals layout): see docs/lesson-schema.md
    checkText(errors, `${at}.navTitle`, l.navTitle, { optional: true });
    checkText(errors, `${at}.heading`, l.heading, { optional: true });
    checkText(errors, `${at}.level`, l.level, { optional: true });
    checkText(errors, `${at}.body`, l.body, { optional: true });
    if (isObj(l.key) && l.key.text !== undefined) { // key card with its own heading: { title, text }
      checkText(errors, `${at}.key.title`, l.key.title, { optional: true });
      checkText(errors, `${at}.key.text`, l.key.text);
    } else checkText(errors, `${at}.key`, l.key, { optional: true });
    checkText(errors, `${at}.challenge`, l.challenge, { optional: true });
    if (l.icon !== undefined && !(typeof l.icon === "string" && /^fa-[a-z0-9-]+$/.test(l.icon))) errors.push(`${at}.icon must be a Font Awesome class like "fa-terminal"`);
    (l.sections || []).forEach((s, j) => { checkText(errors, `${at}.sections[${j}].title`, s.title); checkText(errors, `${at}.sections[${j}].html`, s.html); checkText(errors, `${at}.sections[${j}].label`, s.label, { optional: true }); });
    if (l.kicker !== undefined && !nonEmpty(l.kicker)) errors.push(`${at}.kicker must be a non-empty string`);
    if (l.example !== undefined) {
      if (!isObj(l.example) || typeof l.example.code !== "string") errors.push(`${at}.example.code must be a string`);
      else {
        checkText(errors, `${at}.example.explanation`, l.example.explanation, { optional: true });
        checkText(errors, `${at}.example.title`, l.example.title, { optional: true });
        checkText(errors, `${at}.example.result`, l.example.result, { optional: true });
      }
    }
    if (l.practice !== undefined) {
      if (!isObj(l.practice)) errors.push(`${at}.practice must be an object`);
      else {
        if (l.practice.prompt !== undefined) checkText(errors, `${at}.practice.prompt`, l.practice.prompt);
        if (l.practice.starterCode !== undefined && typeof l.practice.starterCode !== "string") errors.push(`${at}.practice.starterCode must be a string`);
      }
    }
    if (track.layout === "foundation-lite") {
      for (const f of ["body", "key", "icon"]) if (l[f] === undefined) errors.push(`${at}.${f} is required by the foundation-lite layout`);
      if (!isObj(l.practice) || !isObj(l.practice.prompt)) errors.push(`${at}.practice.prompt is required by the foundation-lite layout`);
      else checkText(errors, `${at}.practice.prompt`, l.practice.prompt);
      if (Array.isArray(l.quiz) && l.quiz.length !== 1) errors.push(`${at}.quiz must have exactly one question in the foundation-lite layout`);
    }
    if (l.isFinal !== undefined && typeof l.isFinal !== "boolean") errors.push(`${at}.isFinal must be a boolean`);
    if (track.layout === "foundation") {
      for (const f of ["heading", "level", "body", "key", "challenge", "icon"]) if (l[f] === undefined) errors.push(`${at}.${f} is required by the foundation layout`);
      if (!l.example || typeof l.example.code !== "string") errors.push(`${at}.example.code is required by the foundation layout`);
      if (Array.isArray(l.quiz) && l.quiz.length !== 1) errors.push(`${at}.quiz must have exactly one question in the foundation layout`);
    }
    // optional learning extras of the foundation layouts (docs/lesson-schema.md): deep reading, extra quiz questions with explanations, an auto-checked exercise
    checkText(errors, `${at}.deep`, l.deep, { optional: true });
    if (l.quiz?.[0]?.explain !== undefined) checkText(errors, `${at}.quiz[0].explain`, l.quiz[0].explain);
    if (l.quizMore !== undefined) {
      if (!Array.isArray(l.quizMore)) errors.push(`${at}.quizMore must be an array`);
      else l.quizMore.forEach((q, j) => {
        const qa = `${at}.quizMore[${j}]`;
        checkText(errors, `${qa}.question`, q.question); checkText(errors, `${qa}.explain`, q.explain);
        if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${qa}.options needs >= 2`);
        else q.options.forEach((o, k) => checkText(errors, `${qa}.options[${k}]`, o));
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= (q.options?.length || 0)) errors.push(`${qa}.correct out of range`);
      });
    }
    if (l.exercise !== undefined) {
      const x = l.exercise, ea = `${at}.exercise`;
      if (!isObj(x)) errors.push(`${ea} must be an object`);
      else {
        checkText(errors, `${ea}.prompt`, x.prompt); checkText(errors, `${ea}.hint`, x.hint);
        if (typeof x.starter !== "string") errors.push(`${ea}.starter must be a string`);
        if (typeof x.solution !== "string" || !x.solution) errors.push(`${ea}.solution must be a non-empty string`);
        if (typeof x.test !== "string" || !x.test) errors.push(`${ea}.test must be a non-empty string (JS appended after the learner's code; prints __OK or __FB:<index>)`);
        if (!Array.isArray(x.feedback) || !x.feedback.length) errors.push(`${ea}.feedback must be a non-empty array of texts`);
        else x.feedback.forEach((f, k) => checkText(errors, `${ea}.feedback[${k}]`, f));
        (x.must || []).forEach((m, k) => { try { new RegExp(m.re); } catch { errors.push(`${ea}.must[${k}].re is not a valid regular expression`); } checkText(errors, `${ea}.must[${k}].msg`, m.msg); });
      }
    }
    if (!Array.isArray(l.quiz) || !l.quiz.length) errors.push(`${at}.quiz must have at least one question`);
    else l.quiz.forEach((q, j) => {
      const qa = `${at}.quiz[${j}]`;
      checkText(errors, `${qa}.question`, q.question);
      if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${qa}.options needs >= 2`);
      else q.options.forEach((o, k) => checkText(errors, `${qa}.options[${k}]`, o));
      if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= (q.options?.length || 0)) errors.push(`${qa}.correct out of range`);
    });
  });

  if (track.assessment !== undefined) {
    const a = track.assessment;
    if (!isObj(a) || !nonEmpty(a.id)) errors.push("track.assessment.id missing");
    else {
      checkText(errors, "assessment.title", a.title);
      if (!(Number.isInteger(a.passPercent) && a.passPercent >= 1 && a.passPercent <= 100)) errors.push("assessment.passPercent must be an integer 1-100");
      if (!Array.isArray(a.questions) || !a.questions.length) errors.push("assessment.questions must be non-empty");
      else a.questions.forEach((q, j) => {
        const qa = `assessment.questions[${j}]`;
        checkText(errors, `${qa}.question`, q.question);
        if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${qa}.options needs >= 2`);
        else q.options.forEach((o, k) => checkText(errors, `${qa}.options[${k}]`, o));
        if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct >= (q.options?.length || 0)) errors.push(`${qa}.correct out of range`);
      });
    }
  }

  const seen = new Map();
  (track.groups || []).forEach((g, gi) => {
    checkText(errors, `group[${gi}].title`, g.title);
    (g.lessons || []).forEach((id) => {
      if (!ids.has(id)) errors.push(`group[${gi}] references unknown lesson ${id}`);
      if (seen.has(id)) errors.push(`lesson ${id} is in more than one group`);
      seen.set(id, gi);
    });
  });
  for (const id of ids) if (!seen.has(id)) errors.push(`lesson ${id} is not in any group (would be unreachable from the sidebar)`);
  return errors;
}

/** Sidebar order == group order. Previous/next navigation follows the same order, so every lesson is reachable. */
export function orderedIds(track) { return track.groups.flatMap((g) => g.lessons); }

/** Pick text for a language with Arabic fallback. */
export function t(obj, lang) { return obj ? (obj[lang] && obj[lang].trim() ? obj[lang] : obj.ar) : ""; }
