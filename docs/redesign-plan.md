# FAYBIT product redesign — plan (Dec 23, 2026)

Direction (from the owner's brief + references): deep teal/navy base, restrained turquoise, warm neutrals, editorial type (Alexandria/Tajawal AR, Inter EN),
purposeful motion, content-sized sections (W3Schools-style rhythm: sections narrower than the navbar and sized to their content), no repetitive card grids.

## Done
- Width system (`css/shell.css`): navbar frame 1440; wide pages 1280 (home hero, dashboard, games), base 1160 (about, home sections), forms/lists 1040 (settings, profile, leaderboard), footer 1120; one gutter (16/24px).
- Footer: compact container, wordmark inside it, pointer-driven spotlight (no :hover).
- Byte mascot + back-to-top, login/sign-up, notifications, dashboard layout, TypeScript track + lesson UI fixes.

## Phase plan (each phase ships on the preview branch, nothing touches production)
1. Audit — tokens/typography/spacing inconsistencies across `css/*.css` (many page-specific overrides on top of `tokens.css`): consolidate into `tokens.css` + `shell.css`.
2. Logged-in home = learning cockpit: greeting + "resume where you left" hero, streak + activity heatmap (from existing progress data in Supabase `progress`/activity tables), daily goal, continue-learning rail, upcoming/next lessons. No new data sources are mocked.
3. Guest home: focused hero + real product preview (already live editor), paths, games, progress, trust; remove redundant sections.
4. Internal pages pass: paths index, lessons (reading width 760 + sticky outline), quizzes, games hub, auth, dashboard, settings.
5. QA: 320/390/768/1280/1440/1920, RTL/LTR, light/dark, a11y, performance, existing test-suite.
