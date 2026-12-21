# FAYBIT overhaul — checkpoint (update at every milestone)

Branch `feature/platform-overhaul`. Remote deployments (Vercel project `faybit`, preview target) were READY through 369c137 (later commits pushed; check Vercel again).
Real Supabase flows (signup/login/upload/progress with a real account) are **not** verified from this environment.

## Coverage map (actual pages found in the repo)
| Area | Files | State | Next |
|---|---|---|---|
| Home | index.html, js/home*.js, css/home.css | Hero + course ticker + games strip exist; token-driven | storytelling sections, mobile feature-card icons (verify), word-flip nav |
| Login / Register | login.html, js/auth-page.js, css/auth.css | Redesigned (55019c0); real Supabase flow kept | none unless asked |
| Navbar / global menu | js/shell.js, css/shell.css, js/nav-drawer.js, css/sidebar.css | Account menu, avatar, sign-out done | grouped drawer, collapsed state, word-flip hover |
| Course pages (11 tracks) | */*-learning/*.html, js/engine/*, css/docs.css, css/course-nav.css | Independent sidebar scroll, docs shell | curriculum browsing redesign, lesson TOC/progress |
| Lessons content | content/** | 292 lessons, every one has >=5 questions | deepen prg-01..06/12..20 and shallow tracks |
| Profile | profile.html, js/account.js | Redesigned (2c77162) | add XP/level/streak (batch G) |
| Settings | settings/*.html, js/settings/* | Switches fixed (75e6fe6) | leaderboard-visibility + gamification prefs |
| Dashboard | dashboard.html, js/account.js | Redesigned (7269920) | XP/streak/hearts/leaderboard preview (batch G) |
| About | about/* | Flat sections, accurate wording (369c137) | — |
| Games | play/index, arena, flex-quest, selector-quest, **adventure (120 lv), zombie (15 lv)**; js/game/*, js/game/adventure/*, js/game/zombie/* | All five games playable. Adventure/Zombie: pure engines + tests proving every level winnable; migrations 0009/0010 APPLIED (game_levels rows); wired to hub/home/search/sitemap | Games Center redesign, daily challenge, in-browser verification of real cloud submit_solve with a real account |
| Notifications | js/notifications.js, notif-badge.js | exists (0005) | — |
| Search | js/search, search/ | exists | — |
| PWA | service-worker.js, js/sw-register.js | reviewed: same-origin GET only, no auth caching | in-app update prompt check |

## Design system (this batch)
- css/tokens.css: stepped canvas/surface levels in both themes (light canvas #f0f5f8 vs white surfaces; dark #081420→#214058), plus semantic secondary/game tokens: `--fy-accent*` (indigo), `--fy-xp`, `--fy-streak`, `--fy-heart`, `--fy-info`. Contrast test (tests/theme.test.mjs) passes.

## Backend (migration 0008, APPLIED to project vsrysitexadvmmikcmfs)
- `xp_ledger` (append-only, unique per user+source+ref, RLS select-own, no client write grants), `hearts`, `profiles.show_on_leaderboard`.
- RPCs (authenticated only): `sync_my_xp()`, `get_my_gamification(tz)`, `get_hearts()`, `lose_heart()`, `get_weekly_leaderboard(n)`. `submit_solve` now also writes the ledger.
- XP is derived server-side from rows the server holds (lesson_completions / assessment_results / game_levels), validated against `course_catalog` (com→30, prg→31 corrected). Residual trust: completion rows are still client-written; XP is therefore bounded by the real catalog but is not proof of learning.
- Verified in a rolled-back transaction on the live project: idempotent sync, bogus lesson rejected, direct ledger insert denied.

## Games (this session)
- Adventure: `levels.js` seeded generator, each level has a reference solution run by `tests/adventure-levels.test.mjs`; UI test `adventure-ui.test.mjs`. Stars = block count vs par.
- Zombie: rule-list engine (first matching rule acts), 15 levels, `tests/zombie-*.test.mjs`.
- Both record via `store.award()`; signed-in sync uses existing `submit_solve` (server decides points).

## Next exact step
Remaining gamification (profile XP line, settings leaderboard toggle, lose_heart in quizzes, achievements/daily challenge/leagues), then navbar/sidebar redesign, homepage storytelling, curriculum browsing, lesson docs architecture. Original Batch G note: client module `js/gamify.js` (sync_my_xp after sign-in/completion, level/XP/streak/hearts) → dashboard + profile + weekly leaderboard preview + settings toggle.

## Phase 2 — in-game navigation shell (done)
- `css/gamenav.css` + `header.gnav` in `play/adventure.html` and `play/zombie.html`: brand→FAYBIT, back button, breadcrumb to Game Center, section tabs (start / map / continue, `aria-current`), points/star pills, and the shared account/theme/language/search controls mounted via `.nav-actions`.
- Adventure: carved signboard painted from the active world's tokens. Zombie: dark steel bar with amber hazard stripe and lime accents.
- Mobile (≤760px): two-row touch layout; tabs hidden on the play screen; bar scrolls away on play so the stage keeps full height. Old `.ac-top` / HUD removed. No horizontal overflow at 360/430/1280.

## Phase 3 — homepage (done)
- New "What FAYBIT offers" platform section (`#platform`, six pillars: structured lessons, interactive editor, quizzes, games, progress, AR/EN) — `css/home-platform.css`, `js/home-platform.js` (i18n ar/en).
- Hero gets a secondary CTA (games hub). Zombie and Adventure game cards now carry illustrated scene banners in each game's palette.
- Existing hero code-window, tracks tabs, how-it-works, owner and final CTA sections kept. `tests/home.test.mjs` section count 6→7.

## Game systems overhaul (reprioritised: games before homepage/lessons; Phase 4 work stashed as "WIP phase4 doc-enhance")
Checklist: [x] Adventure mechanics v2  [x] Zombie web-lab (supersedes the JS-only tactical v2 per the Mon-16-Nov brief) — 15 missions teaching real HTML/CSS/JS in the sandbox; docs: `docs/overhaul/zombie-missions.md`, `docs/overhaul/zombie-security.md`; tests: zombie-missions, zombie-lab-ui
[ ] Flex Quest  [ ] Selector Quest  [ ] HTML/CSS/JS Arenas  [ ] nav integration for those 5  [ ] final QA + deploy
- Adventure v2: engine now has doors+keys, crates that bridge water, switches+gates, ice, timed spikes (tick parity), portals, water, optional bonus stars and new conditions (dangerAhead, crateAhead). Boards are generated offline (`tools/adventure/gen.mjs` → `levels-data.js`): worlds 1–2 are puzzle rooms solved by exhaustive search (reference = provably shortest), worlds 3–6 are loop/condition/function courses whose route carries a real barrier mechanic, 3 mastery bosses. IDs, worlds, budgets, `game_levels` rows unchanged. Hints now teach reasoning per mechanic.

## Zombie Survival — survival redesign + final polish (done, see `zombie-redesign.md`, `zombie-missions.md`)
- Replaced the web-lab format: live DOM-driven simulation (5 zombie types), 5 locations, 15 missions, HUD, map, results, stars. Old `zombie-missions`/`zombie-lab-ui` tests removed; replaced by `zombie-structure`, `zombie-sim`, `zombie-game-ui`.
- Polish: mobile HUD (6 stats in 2 rows), banner pill, forced dark survival theme (also under `html[data-theme]`), fixed mission-15 mobile overflow (grid min-content blowout made the tab bar 932px wide).
- Barrels (zb-4/5/6/13) and a medkit (zb-12) added with legend entries; zb-4 retuned (ammo 5, shelter 8) because the starter won at real speed.
- Verified: sim at 1× (all starters lose, solutions + alternatives win), real-mouse playthrough of all 15 missions, touch play on several missions (see commit message for the exact run).
- Known gaps: no sound; crawlers only in zb-6; server `submit_solve` still trusts the client (security milestone).

## Adventure — real JavaScript mode (done)
- Kept the 120 levels, IDs, engine, block editor, progress and points. Added a second way to play every level: **real JavaScript** (`for`/`while`/`if`/`function` + a 9-command hero API) in the sandboxed playground (`js/game/adventure/code.js`, pure helpers in `code-lang.js`).
- The sandbox returns only the action string it asked for; the host replays it with the real engine (`runActions`), so the outcome is never trusted. World rules apply to code too (no `for` before the loops world, no `while`/`if` before conditions, no functions before the functions world, no `window`/`document`).
- Switching Blocks → JavaScript shows your blocks as real code. Stars use code size like block count.
- Tests: `adventure-code` (all 120 reference solutions translated to JS and run in the real sandbox: all win, code size == par; errors/endless loops/locked constructs), `adventure-code-ui` (real browser: win + persistence, explanations, worlds 3/4/5 levels, mobile 390). Existing adventure suites still pass.
- Not done (honest): HTML/CSS-driven level mechanics (platforms laid out by CSS/Flex/Grid) — covered by Flex Quest / CSS Arena instead; no new art pass.

## Zombie touch-test investigation (closed)
- The 4 touch failures were 2 causes: (a) harness: taps fired while the layout was still settling after Start (fixed: test waits for a stable stage box, game scrolls after two animation frames); (b) a **real mobile UX defect**: after editing code the stage could sit under the sticky site header, so taps hit the header nav (fixed: Start scrolls the stage into the clear area when it is within 130px of the top). Touch play now wins zb-4, 5, 6, 9, 12, 13, 14, 15 (and zb-1 earlier) in a real browser at 430px.

## Flex Quest — rebuilt (done)
- 24 levels in 4 chapters; levels 1–10 keep the original ids/targets (progress preserved, game id `flex`), 11–24 new: gap, wrap, align-content, wrap-reverse, order, align-self, flex-grow (+ratios), flex-basis, flex-shrink, auto margins, flex-flow, nav-bar and final combo.
- Real CSS editor (CodeMirror with textarea fallback), live sandboxed board (srcdoc iframe + CSP, learner writes CSS only, crates slide to new places with FLIP unless reduced motion), target board from a hidden reference, per-crate match chips, 3 hints, show-solution (costs the no-hint star/bonus), "other valid ways", stars, points (10/12 + 5 no hint), map with unlock rule (n-1 solved).
- Win = size + position of every crate equal to the reference within 1.5px, so any valid CSS wins (alts verified: 17 of 24 levels have alternatives).
- Tests (`tests/flex-quest.test.mjs`, real browser): all 24 levels (starters never win; reference + alternatives always win), real typing/win/persist/next, hint ladder + hostile CSS (@import, body override), locked URL, EN without Arabic, 360/390/430/820/1366 layouts, touch. Old select-based flex test removed from `game.test.mjs`; old `js/game/flex-quest.js` deleted.
- Honest gaps: the page still uses the platform header; canonical URL still the old domain (SEO phase); gameplay is CSS-only by design (no JS).

## Selector Quest — rebuilt (done)
- "Radar room" identity (phosphor-green console, amber targets), 24 levels in 4 chapters; levels 1–10 keep ids/scenes/targets (progress preserved, game id `sel`); 11–24 add attribute selectors, nth-child/last/of-type, `~`, lists, `:is`, `:has`, chained `:not`, and 4 **specificity-war** levels.
- Real DOM scene + live DOM tree; the typed selector goes only to `querySelectorAll` (and, in war levels, `CSSStyleSheet.insertRule` one rule at a time so nothing can escape the rule); hits glow green, extras red, misses pulse in the tree; plain-language reading of the selector ("ul > li.a" → element ul · direct child of · li and class a); specificity chip.
- War levels use the real browser cascade: rival rules paint red/blue/orange, the learner's rule is appended last and paints lime; failure message names the rival rule that still wins with both specificities.
- Match markers are `data-sq-*` attributes (not classes) so `[class=a]`, `:not([class])` etc. behave truthfully. Selectors containing `data-sq` are refused.
- Stars: solve, no hint/solution, specificity not above the reference. Alternatives: 38 alternative selectors across levels, each verified.
- Tests (`tests/selector-quest.test.mjs`, real browser): specificity calculator, all 24 levels (reference wins; `*` and a non-matching selector never win), every alternative on a fresh page, real play + persistence, war + injection attempts, hint ladder, locks, EN without Arabic, 360/390/430/820/1366 layouts, touch. Old Selector tests removed from `game.test.mjs`; old `js/game/selector-quest.js` deleted.

## HTML Arena (expanded + own identity)
- 10 new bilingual challenges html-11…20 (labelled search form, fieldset/radio group, landmarks, full data table, icon button/aria-label, details/summary, quotes/abbr/mark/time, picture/webp fallback, product card, 5-bug document). Ids 1–10 and index-based progress untouched; new ones are tier "expert" so level order stays non-decreasing.
- `css/arena-skins.css`: per-track skin via `body[data-track]` (HTML = orange blueprint grid, mono square level tiles, ▢/◼ checks). CSS/JS skins follow in their own milestones.
- Hub total for HTML Arena = 20.
- Tests: `tests/arena.test.mjs` (20 starters fail / 20 solutions pass), `tests/arena-ui.test.mjs` (real browser: all 20 played, hints, EN, 360/390/430/820/1366 no overflow, touch tap on Run; `AR_TRACK=css|js` reuses it).

## CSS Arena (expanded + own identity)
- 10 new challenges css-11…20 (border-box, sticky, custom properties, hover+transition, keyframes + prefers-reduced-motion, ::after, ellipsis, aspect-ratio/object-fit, gradient pill, 4-bug debug mission). Ids/progress of 1–10 untouched; new ones tier "expert".
- Real-browser play (reducedMotion emulated) caught a defect: css-15 could not be solved under reduced motion because checks read computed `animation-*`. Checks now read the rule, so the solution (which disables motion under that media query) passes for everyone.
- Skin: "paint studio" (colour-wash header, round level tiles, gradient brief edge, checkerboard preview). Hub total = 20.
- Tests: `tests/arena.test.mjs` (css) and `AR_TRACK=css tests/arena-ui.test.mjs` pass: all 20 played, EN, five widths no overflow, touch.

## JavaScript Arena (expanded + own identity)
- 10 new challenges js-11…20 (default/rest params, destructuring, once() closure, pipe/reduce, var-in-loop, event delegation (DOM), safe JSON try/catch, Set/Map dedupe+count, two-key non-mutating sort, parallel fetch that survives failures). 1–10 untouched; new ones tier "expert".
- Skin: "control room" (terminal tiles, scanline header, green console). Hub total = 20 for all three Arenas.
- Tests: `tests/arena.test.mjs` + `AR_TRACK=js tests/arena-ui.test.mjs` pass (all 20 played in the browser, EN, five widths, touch). Regression: game, routes, english-zero-arabic = 30 pass.
- All three Arenas done. Next: security/competition milestone (server-side validation), then integration/SEO/redesign/QA.

## Security phase
- Migration `0011_security_hardening.sql` (additive, applied to the project): registers the new game levels, revokes excess table privileges, hardens `submit_solve` (lock + insert-confirmed payout), integrity trigger for `assessment_results`.
- Probe `supabase/tests/security_probe.sql` executed against the live project: all attack cases denied/neutralised, no data changed. Details and the list of remaining gaps: `docs/overhaul/SECURITY.md`.
- Test fix: `tests/security.test.mjs` exempts `zombie/sim.js` (injected into the sandboxed frame, never runs on the site origin).

## SEO foundation (Phase 2, part 1)
- Origin migration `fayad-learning.vercel.app` → `faybit.vercel.app` (both already attached to the Vercel project) across canonicals, og:url/og:image, JSON-LD, sitemap, robots, course-page generator. `vercel.json`: permanent host-based redirect old → new, path preserved (only takes effect on the production deployment after merge; previews are unaffected).
- Sitemap regenerated by `tools/gen-sitemap.mjs` (21 self-canonical indexable URLs, git lastmod); robots disallows settings/dashboard/profile/login/legacy/offline/`arena.html`; `login.html` now noindex.
- Game pages got OG/Twitter tags; every indexable page got BreadcrumbList; the 9 track pages got `Course` JSON-LD (no ratings/prices). Idempotent script: `tools/seo-apply.mjs`.
- Arenas now have crawlable URLs with their own title/description/H1-intro: `/play/{html,css,js}-arena.html` (old `arena.html?track=` keeps working, noindex).
- Tests: new `tests/seo.test.mjs` (8 checks incl. unique titles/descriptions, JSON-LD validity, sitemap↔canonical consistency, redirect). Regression: routes, english-zero-arabic, game, global-shell, home, no-legacy, overflow pass (`zombie/sim.js` exempted from the eval guard: injected only into the sandbox).
- Owner actions: add `faybit.vercel.app` as a Search Console property (the existing verification meta belongs to the old property), submit the new sitemap, use Change of Address if both are verified. Not done: lessons render client-side from JSON, so individual lesson URLs are not separately indexable (next SEO step: prerendered lesson content); Core Web Vitals not measured yet.

## SEO completion: static lesson pages, sitemap audit, GSC runbook, performance baseline
- `tools/gen-lesson-pages.mjs` renders every lesson of the 11 tracks (292) in AR and EN through the real lesson UI (so `content/*/index.js`, lesson IDs and the 3 lesson layouts stay the source), strips interactive parts, adds quiz review (answers in `<details>`), prev/next, CTA to `track.html#lesson-N`, breadcrumbs, hreflang pair + x-default, JSON-LD (BreadcrumbList + LearningResource) → 584 pages + 22 course indexes. URLs: `/<course>/lessons/<id>.html` and `/en/<course>/lessons/<id>.html`.
- Audit result: the previous 21-URL sitemap was far from complete. Now 307 URLs (hreflang alternates included). Quality gate: lessons with < 80 words of prose (code and quiz excluded, minimum over AR/EN) are `noindex, follow` and kept out of the sitemap; ~160 lessons are in that state (content work for Phase 4). AR/EN pairs are always symmetric.
- Tests: `tests/seo.test.mjs` (10) incl. every lesson id/pair, canonical, hreflang, sitemap↔noindex consistency, prev/next chain; `tests/lesson-pages-ui.test.mjs` (real browser, 8 sample pages × 5 widths + dark, no overflow, touch targets ≥ 32 px, language switch + next link). Screenshots inspected (AR 390, EN 390/1366).
- Docs: `SEO-MIGRATION.md` (Search Console steps/baseline exports — no GSC access here, nothing claimed), `PERFORMANCE-BASELINE.md` (Lighthouse + INP proxy before redesign: home LCP 3.78 s, course LCP 3.85 s).
- Not done: Search Console data, field Core Web Vitals, 301 deployment (needs approval).

## Homepage redesign (from 4a07d11)

**Removed:** 6 feature cards (`#platform`), tabbed roadmap, fake code window + floating tags + marquee, gradient/orb/grid backgrounds, 3-card "how it works", owner card with empty image, final CTA, GSAP/ScrollTrigger and `home-motion.js`/`home-platform.js` from this page.
**New composition:** left-aligned hero (headline, one primary CTA, three factual lines) + a real "next step" panel (continue/start, per-stage progress from saved data); one ruled learning-path list (4 stages, 11 tracks, each with outcome, level, prerequisites, suggested weeks from the approved 18-week plan, lesson count, progress); compact 4-step "how a lesson runs"; practice list (5 games, own glyph/colour, level, real progress; totals fixed to 60/24/24/15/120); concise footer.
**Honesty notes:** weeks shown only for tracks in the approved roadmap (HTML 1–2, CSS 3–5, Bootstrap 6, JS 8–12, Tailwind 13, Angular 15–17); others labelled "extra track"; React/Vue explicitly alternatives. No fake stats; counts derive from the catalog. Level/prerequisite labels are editorial judgments.
**Verification:** tests/home (rewritten for new IA), motion, english-zero-arabic, global-shell, routes, seo, search, sidebar pass (search index rebuilt; sidebar test updated for `?next=` login href). Screenshots inspected: AR 390/1366, EN 1366 (all five widths rendered; 360/430/820 not individually inspected). Dark mode not yet visually inspected.
**Lighthouse (lab, local brotli server, 2 runs) vs baseline:** perf 79 → 97/99, LCP 3.78 → 2.4/2.1 s, TBT 355 → 0 ms, CLS 0, a11y 100, SEO 100.

## Visual direction v1 + homepage rebuild (supersedes the earlier "Homepage redesign" entry; NOT yet approved by the owner)
- New identity ("ink and signal"), independently designed light/dark themes, bilingual type roles, measured contrast: see `docs/overhaul/DESIGN-SYSTEM.md` (`tools/contrast-report.mjs`: 110 pairs, 0 failures after darkening brand to `#b73618`).
- Homepage: editorial hero + ink progress panel; **interactive 18-week map** (11 tracks: plan stops by week, foundations before week 1, extras; planned-but-unpublished stops dashed and non-interactive); in-page track detail; compact lesson-flow; practice band with a real CSS-arena challenge and per-game rows. No owner section, no GSAP on the page.
- Tests: home (rewritten: map/selection/keyboard/last-track), motion, english-zero-arabic, global-shell, routes, seo, search, sidebar, overflow — 149 pass. Real-browser: mouse, keyboard Enter, touch tap on 390px; touch targets ≥44px.
- Lighthouse lab (local, noisy, 5 runs): perf 86–97, LCP 2.5–3.7 s, TBT 0–62 ms, CLS 0 (baseline 79 / 3.78 s / 355 ms). Variance is large; treat as "better than baseline", not a precise figure.
- Limits: only 3 of the brief's references were reachable (text only); Vercel Preview not checked for this commit yet.

## Correction: Homepage V2 (V1 0775fcf retracted by the product owner)
- Removed: the 18-week map, big "18", week strings, vermilion identity. Restored teal brand; per-track accents only for the 11 real tracks.
- Homepage IA: hero + real next-step/progress panel, tracks (foundations rows / core split / tools rail), how a lesson runs, games (five distinct compositions, arena shows a real challenge), footer.
- Motion: CSS hover depth and progress transitions; one IntersectionObserver for staggered tile reveal and arena check ticking; no GSAP; reduced motion disables arming.
- Tests: home.test.mjs rewritten for V2. Not marked approved; awaiting review.

## V3: motion system, mobile experience, navbar/footer, login, About (checkpoint after d089a6f)
- Motion (css/motion.css + js/motion.js, no library): progressive reveal (`.rv`, armed by JS, released after reveal so component hover transitions are untouched), navbar scrolled state + thin progress line, scroll spy with a sliding indicator (desktop links) and the same spy driving the mobile bottom bar, Chromium scroll-linked hero ease-out (progressive enhancement). Native scrolling only: Lenis and GSAP ScrollTrigger were considered and not adopted (no scroll-jacking, no extra weight; nothing here needs a timeline).
- Mobile: bottom navigation (Home, Courses, Games, Menu) wired to the existing drawer; tracks and games are horizontal snap carousels; compact header.
- Games: three compositions (wide arena with real challenge, two compact rows, two tall cards), per-game thumbnails, play affordance, real level totals/progress.
- Footer: social links grey by default, brand colours on hover/focus (GitHub, LinkedIn, Facebook, Instagram; no YouTube link exists, none invented).
- Login: presentation only (auth.css). Markup, ids, handlers and Supabase untouched.
- About: rewritten around the platform (no owner profile/portrait/personal links in the page body); facts read from the catalog. The shared footer keeps the existing social destinations; the homepage JSON-LD still carries the existing founder Person node (SEO data, not visible UI).
- Limitations: learner progress on a device is stored in shared localStorage keys (not namespaced per account), so two accounts on one browser share local progress until cloud sync overwrites it; not changed (backend/contract). Supabase and CDN hosts are not reachable from the test sandbox, so login/registration/recovery were not exercised end-to-end; signed-in UI states were checked with simulated sessions only.

## V4 — Final product experience & design system refinement
- Homepage: guest hero (visible Sign up / Sign in, real-track picker built from the actual track tiles), returning/signed-in hero (continue + real progress), rebuilt footer.
- Mobile: app-style header, 5-item labelled bottom bar incl. account tab, start-aligned compositions, safe-area handling; checked at 320/360/390/430/820 in AR/EN (no overflow, no page errors on 9 key pages).
- Navbar: guest Sign in / Sign up in the header (desktop), compact Sign in (phone); phone pages without the bottom bar keep the account icon.
- Login: `?mode=signup` opens the registration tab.
- Audit: see `AUTH-INTEGRITY-AUDIT.md` (read-only; simulated sessions only; shared local progress keys documented, not changed).

## V5 — Product UI redesign & functional quality pass
- Theme: dark is the default for first visits (inline head script on all 606 pages + `prefs.js` default); saved choice and "system" mode are preserved. Light palette retinted (page/section/card tiers, teal + warm ambient glows); light text/brand tokens darkened so the WCAG AA audit passes in both themes.
- Homepage: hero rebuilt around a lesson-window (editor + live preview + read/try/test), real-track finder strip, stacked groups on phones, visible rail arrows on phones, calmer/minimal footer (one compact link row on mobile).
- Navbar: language control is now a globe icon (one stroke family with search/theme/menu); theme icon turns on change.
- Login/signup: the floating dock is gone; language + theme sit inside the card.
- Games hub: per-game colour, glyph and header art.
- Account isolation: device-owner guard for local progress (see AUTH-INTEGRITY-AUDIT.md V5 update).
- Settings/profile/dashboard: reviewed; existing controls are all wired to real preferences/backend, no controls removed in this pass.

## V6 — auth recovery + hero/About refinements
- Auth: the Supabase SDK is vendored (`/vendor/supabase-js-2.119.2/`, CDN kept only as a fallback in `cloud.js`); `||=` (ES2021) removed from login-path modules; auth forms have a safe non-GET fallback. Real Supabase login/signup/recovery could **not** be run from the sandbox (supabase.co blocked); covered by tests using the real SDK against a stubbed endpoint.
- Homepage: first viewport is one screen (100svh) on 320×568 … 1920×1080; "Explore tracks" link and the stats line removed; one dominant content-sized CTA ("ابدأ التعلم" / "Start learning") with a quiet secondary; short viewports use the chip row as the whole picker.
- Settings: accent picker removed (light/dark + text size only).
- About: course table presented as track cards (same markup), builder section with the real GitHub and LinkedIn links from the repo (no separate portfolio URL exists in the repo).
- Not done in this pass: dedicated bottom bar on every phone page, leaderboard redesign, search overhaul, branded loader.

## V7/V8 — loader, picker, motion, sidebar, footer, About, unified learning navbar
- Cinematic boot loader in `js/prefs.js` (logo letters form → ring tied to real readiness stages → iris reveal, optional synthesized chime, mute pref `fayad-boot-sound`; skipped in automation unless `?loader=1`).
- Home: track picker preview → glide → enter flow; one-screen phone composition with swipe rail.
- Slow celestial theme transition (sun→moon, stars, shooting star) and two-phase language swap; cross-document view transitions.
- Sidebar roomier, guest CTAs vs account group; minimal footer (logo + social + "Learn. Build. Become."); About redesigned; learning pages share the site navbar style with brand-home logo.

## V9 (2026-11-29)
- Leaderboard unified over `xp_ledger` (migrations 0012/0013): three boards (all / games / learning), columns games · tracks · total.
- iOS PWA safe-area strip, phone first-screen height tiers, footer logo hover, home "Hello, <name>", profile/settings redesign.
- Computer/Programming pages unified with the educational design (`css/foundation-unify.css`, docked independent sidebar).
- Security: CSP (strict on app pages, baseline `object-src/base-uri/form-action/frame-ancestors` everywhere), X-Frame-Options, HSTS, COOP, no inline handlers on app pages. Verified on Preview 95d3f43 (headers present). Course/play pages keep a baseline CSP because learner code runs in a sandboxed iframe.
- Backend audit: RLS own-only on user tables; leaderboard RPCs SECURITY DEFINER exposing only display fields; no schema changes besides additive RPCs.
- Pending: deep educational layer (explanations, interview Qs, references, hard quiz questions) for HTML 02–30, CSS, JS, advanced-js, bootstrap, tailwind, frameworks, computer, programming.

## V10 / V11 notes
- V10: Settings are a single page (`/settings/`), old URLs redirect; notifications tied to the real notification system; drawer compacted (no group headings, fits 320x568 without scrolling); mobile footer rebuilt; lesson structure (`structureLesson`) and COM simulation labs (`js/engine/labs.js`, `js/labs/*`). Programming labs are still a stub.
- V11 (REVERTED in V12): six supporting hues (`--fy-hue-violet|coral|amber|sky|rose|green`, tokens.css, dark + light, all >= 4.5:1 as text) applied to home steps/segments/games band, drawer icons, profile stat tiles and settings cards (`data-hue`, stable per card title). Teal remains the brand colour for primary actions.

## V12-V14 notes
- Palette: teal brand + deep navy + one warm gold accent (`--fy-accent-warm`) only; the V11 hue tokens were removed.
- Footer: grid footer + FAYBIT wordmark; per-letter `--fa` gradient transition staggered F to T on hover in and out; compact on phones.
- Home first screen: laptop keeps hero + course picker (fits 910px viewport); phones (<=640px) hide the picker card and show hero copy + live code window across the full viewport (checked 320/360/390).
- Domain: `fayad-learning.vercel.app` is attached to the faybit project as a 308 redirect to `faybit.vercel.app` (path preserved).
- Deep layer (explanations, interview Qs, refs, quiz) now covers html, css, js, ajs, bs, tw, react, vue, angular; `tests/dive.test.mjs` green. Tailwind v3/v4 notes and one Angular ref anchor were not verified against docs.
- Computer/Programming: every lesson except the review has a lab; no horizontal overflow at 320/360 on any lesson.

## Final pass
- Bootstrap vendored upgraded to 5.3.9 (latest 5.3.x; not v6). Tailwind content verified against v4 behaviour; Angular pipes anchor verified.
- Signed-in home hero redesigned; deep layer complete for all 11 tracks.
- Games UX pass: deferred preview (no render per keystroke), game-ds.css shared design system, how-to-play strips, phone ordering (task→input→board) for Flex/Selector, one-row level scroller in arenas.

- Retired migration-{angular,html,react,vue,prg,com}: they asserted byte-parity with the pre-overhaul legacy data; content has since been deliberately extended (deep layer, expanded lessons). migration-css/js still pass.

## Final QA pass (2026-12-12)
- Hub + Adventure reviewed at 390/1440; hub unified to teal/gold (commit 70784dd).
- Overflow sweep: 20 pages x 10 widths (320–1920) x light/dark: no horizontal overflow, no page errors.
- Full suite run per file: all pass. `search` perf test flaked only under parallel load (passes alone); `zombie-sim` passes alone (slow).
- Open items for owner: enable Leaked Password Protection in Supabase dashboard; test real auth on Preview; merge/Production is owner's decision.

## Design v3 (2026-12-12) — direction from the owner's three mockups
- Tokens: light = warm paper (#f6f1e8 family), dark = deep teal (#061a1e family); contrast test green.
- `css/editorial.css` is the shared layer (loaded last on home/about/settings/dashboard/profile/login/track landing pages): flat nav with underline (no pill indicator), small radii (buttons 10 / cards 12 / chips 6), always-dark editor window with file tabs, feature strip, heading-column + edge-barred track cards, per-game tinted cards.
- Home test updated: 5 sections (feature strip added).

## Update (2026-12-16)
- Standalone site-wide leaderboard: `/leaderboard.html` (podium, Overall / Tracks & levels / Games scopes, share-of-leader bars, own rank). Uses the existing `get_leaderboard_v4` RPC wrapper only; linked from the drawer, account menu, games hub (replaces the in-hub table) and sitemap.
- JavaScript arena: 57 challenges (js-1..20 untouched; js-21..57 appended, all `expert` level in the data, shown as hard / master in the UI). Checks avoid real timers (the sandbox worker stops after the first macrotask): fake `setTimeout`/`Date.now` or microtask delays.
- Arena identities v2 (`css/arena-skins-v2.css`): HTML = blueprint + browser window, CSS = paint studio with canvas on top, JS = terminal with console strip. Presentation only.
- JS interview landing page: nav no longer shows raw i18n keys; raw-key scan of 17 pages x ar/en is clean.

## Layout Harbor (ex Flex Quest) + Quest polish
- Layout Harbor: two parts (Flexbox quay: levels 1–30, Grid container yard: 31–58), `js/game/flex/levels-extra.js`, simulator `js/game/flex/lab.js` (Flex + Grid builders, template-areas painter, copyable CSS/HTML). Game id `flex` and URL unchanged; server `game_levels` flex 1–80 (migration 0015).
- JS quest: stage layout without sticky overlap, wrapped code blocks (no horizontal scrollbars), unified hint hover, editor line-wrapping; free-text checks tolerate stray spaces/commas (`__sl` in challenge-lib, `tests/soft-checks.test.mjs`).

## Footer, About owner section, smooth loading, profile (Dec 19)
- Footer: container width/margins restored on pages without home CSS (`.ft > .hm-wrap`), start-aligned grid, floating back-to-top hidden when the footer has its own.
- About "maker" section redesigned: identity card + stack + icon link cards (portfolio featured).
- No-jolt loading: shell.css V10 (page fade-in, JS-filled areas reserve space + shimmer + fade), motion.js no longer blinks already-visible `.rv` content. Cross-page view transitions stay off (they would snapshot an empty navbar).
- Profile page restyled to match the dashboard (css/profile-v4.css).

## TypeScript track (Dec 21)
- New track `ts` (28 lessons, AR+EN, `content/ts/`), stage 3 "تعمّق" after Advanced JavaScript. In-browser type-checking with vendored TypeScript 6.0.3 (`vendor/typescript-6.0.3`, `js/engine/ts-*.js`), shared checker used by tests (`tests/ts-content.test.mjs`, `tests/ts-engine.test.mjs`).
- Registered site-wide (catalog, nav, home, about, footer, search index, sitemap, SEO, lesson pages AR/EN) and in Supabase (`0016_course_catalog_ts.sql`, applied additively).
