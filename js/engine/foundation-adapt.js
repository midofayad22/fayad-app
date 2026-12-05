/*
  Presents the Computer and Programming tracks through the shared course view (same shell, sidebar, cards and quiz as the web tracks).
  Presentation only: lesson ids, quiz content, progress keys and labs are untouched; the original content files stay the source.
    key            -> lesson description (short "key idea" under the title)
    quiz + quizMore-> one quiz run (explanations kept)
    practice/challenge -> practice card (+ auto-checked exercise); Computer's practice prompt is appended to the lesson text
    track.assessment (Programming) -> its questions are added to the Comprehensive Review lesson's quiz
*/
const PRACTICE = { ar: "جرّب بنفسك", en: "Try it yourself" };

export function adaptFoundation(track, lessons) {
  const extra = track.assessment?.questions || [];
  const reviewId = track.id === "prg" ? "prg-20" : null;
  const out = lessons.map((l) => {
    const quiz = [...(l.quiz || []), ...(l.quizMore || []), ...(l.id === reviewId ? extra : [])];
    const a = { ...l, description: l.key, quiz };
    delete a.key; delete a.quizMore;
    if (track.id === "com" && l.practice?.prompt) {
      const add = (lang) => `<aside class="fx-practice"><strong>${PRACTICE[lang]}</strong><p></p></aside>`;
      const body = {};
      for (const lang of ["ar", "en"]) {
        const src = l.body?.[lang] ?? l.body?.ar ?? "";
        const p = (l.practice.prompt[lang] ?? l.practice.prompt.ar ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
        body[lang] = src + add(lang).replace("<p></p>", `<p>${p}</p>`);
      }
      a.body = body; delete a.practice;
    } else if (l.challenge || l.exercise) {
      a.practice = { prompt: l.challenge || l.exercise.prompt, starterCode: l.exercise?.starter ?? l.example?.code ?? "" };
    }
    return a;
  });
  const TITLE = { com: { ar: "أساسيات الكمبيوتر", en: "Computer Fundamentals" }, prg: { ar: "أساسيات البرمجة", en: "Programming Fundamentals" } };
  const t = { ...track, title: track.title || TITLE[track.id], fx: true, runtime: track.id === "prg" ? "js" : "none" };
  delete t.layout; delete t.assessment;
  return { track: t, lessons: out };
}
