# Transformation progress log

Branch: `feature/platform-polish` (`feature/platform-overhaul` is an older ancestor). Preview only.

## Inventory (2026-12-30)
12 tracks, 320 lessons, quizzes on all, about 1400 interview questions (junior/mid/senior). Missing: project system, checked exercises outside `prg`, beginner interview level, new categories.

## Done
- Vue: Composition API first (lessons, practice, quizzes, deep dives); 14 changed examples run in Chromium.
- Computer Basics: 9 units, lesson order and ids unchanged.
- `content/_ai.js`: per track one "current standard + setup" card and three AI challenges.

## Not done yet
1. Single track registry (tracks are declared in several files); needed before adding new tracks.
2. Lesson standard (objectives, prerequisites) and checked exercises for more tracks.
3. Projects per track and a shared engineering workflow path.
4. Interview bank: beginner level, categories, follow-ups.
5. Ask for Code modes and the Vibe Coding experience.
6. New tracks: Python, C++, C#, SQL/databases, backend, AI, security, DevOps, mobile.

## Known issues
- `tests/dive.test.mjs`: 4 TypeScript files fail (thin answers, one disallowed reference). Present before this work.

## Sources checked 2026-12-30
- https://react.dev/learn/build-a-react-app-from-scratch
- https://nodejs.org/en/blog/release/v26.0.0
