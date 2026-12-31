# Adding a course

1. One row in `js/tracks.js` (id, path, lesson count, group, stage, names, tile, icon, progress keys).
2. `content/<id>/index.js` (and `en.js`, `dive.js`) with ids `<id>-01…`, ending with `applyAI("<id>", lessons)`.
3. AI activities: rows in `content/_ai/*.js`.
4. The course page folder (`tools/make-course-pages.mjs`), then `node tools/build-search-index.mjs`.
5. Accent colour in the CSS theme, and an additive `course_catalog` row in Supabase **when the course ships** (shared with production).
6. Run `tests/content`, `tests/routes`, `tests/cloud`, `tests/english-content`.

Still declared separately (to be folded into the registry): paths page cards and dictionary (`paths/`, `js/paths.js`),
search synonyms (`js/search/*`), SEO keywords (`tools/seo-keywords.mjs`).
