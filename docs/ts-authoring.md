# TypeScript course: authoring guide (id `ts`, 28 lessons `ts-01`..`ts-28`)

Runtime `ts`: the learner's code is type-checked in **strict** mode by the real TypeScript 6.0 compiler (vendor/typescript-6.0.3, in a Worker) and the emitted JS runs in the console sandbox.
`tests/ts-content.test.mjs` runs the same compiler in Node: every `code` and `starter` must compile with ZERO diagnostics and every `code` must print exactly `out`.
Run it with `node --test tests/ts-content.test.mjs` (parts that are still empty are skipped).

## Files (one set per part; parts are authored independently)
- `content/ts/lessons-N.js`  `export const L = [ lesson, … ]`   (compact table below)
- `content/ts/quiz-N.js`     `export const EXTRA = { "ts-01": [Q, Q, Q …] }`  (>= 3 hard questions per lesson; `Q` helper from `../_deep.js`)
- `content/ts/dive-N.js`     `export const DEEP = { "ts-01": E(deep, interview, refs, quiz?) }`  (copy the helpers of `content/ajs/dive-a.js`: `D`, `dp`, `iq`, `pre`, …)
Parts: 1 = ts-01..07, 2 = ts-08..14, 3 = ts-15..21, 4 = ts-22..28. `content/ts/index.js` merges them. Never edit other parts' files.

## Lesson entry (everything is written in BOTH languages as `[ar, en]` pairs; no separate translation file)
```js
{
  t: [ar, en], d: [ar, en],                         // title, one-sentence description
  s: [ [[titleAr, titleEn], [htmlAr, htmlEn]], … ], // 3-5 explanatory cards, each 120-250 words per language; authored trusted HTML: <p>, <ul><li>, <code>, <pre><code>…</code></pre>, <strong>
  key: [ar, en],                                    // the one-line takeaway
  code: `…`, out: `…`,                              // runnable example (strict TS) and EXACT console output (lines joined with \n)
  exp: [ar, en],                                    // explanation of the example (html allowed)
  prompt: [ar, en], starter: `…`,                   // practice task + starter code that compiles and prints something
  q: [ [[qAr, qEn], [[oAr,oEn],[oAr,oEn],[oAr,oEn],[oAr,oEn]], correctIndex], … ]   // exactly 3 base questions, 4 options each
}
```
Rules
- English text must contain NO Arabic characters (outside <code>/<pre>). Arabic text keeps technical terms in English (`interface`, `generic`, `tsc`).
- Code is language-neutral: comments in English only. It must be valid under `strict` (+ `noImplicitOverride`), target ES2022, lib ES2022 (no DOM, no Node types; `console`, timers, `AbortController`, `URL`, `structuredClone` exist, see vendor/typescript-6.0.3/globals.d.ts). No network, no files, no randomness/time in output.
- To SHOW a compile error inside a runnable example use `// @ts-expect-error` on the line above it (the test then proves the error is real). Never leave a real diagnostic in `code`/`starter`.
- Inside JS template literals escape backticks and `${` in the lesson code (write \` and \${).
- Original explanations written by you from the primary docs; references link to the primary documentation only (TypeScript Handbook / release notes `https://www.typescriptlang.org/docs/…`, MDN, Node docs, W3Schools TypeScript tutorial `https://www.w3schools.com/typescript/…`, React/Vue/Angular docs). Use source labels `TS`, `MDN`, `W3S`, `NODE`, `DOCS`, `WEB`. Do not copy text.
- Be accurate for 2026: TypeScript 6.0 is the last JS-codebase release, TypeScript 7 (native, Go) is current (7.0 in July 2026, 7.1 in Dec 2026); say so where relevant (tsc speed, removed options, `baseUrl`), keep language semantics examples version-neutral.
- Focus: modern idioms (`satisfies`, `as const`, `unknown` over `any`, unions over enums, `import type`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `using`, standard decorators), interview questions and real project work.
- Quality bar ("heavy" content): each lesson has 3-5 substantial sections, a non-trivial example (20-60 lines), 3 base questions + >= 3 hard scenario questions in quiz-N.js (each with `explain`), 2-3 deep cards, 4-5 interview questions (mixed junior/mid/senior) and 3-4 references in dive-N.js.

## Outline (ids frozen)
Group 1 Getting started & tooling: 01 What TypeScript is and why (erasure, tsc, JS superset, TS 6/7) · 02 Setting up the environment (Node, npm, VS Code, `npm i -D typescript`, `npx tsc --init`, tsconfig basics, running: tsc, `--watch`, tsx, Node type-stripping `node file.ts`, terminal commands, VS Code settings) · 03 Basic types and inference (primitives, any/unknown/never/void, literals, `const`) · 04 Arrays, tuples, enums (and unions/const objects instead) · 05 Functions (params/returns, optional/default/rest, overloads, `this`, function types) · 06 Objects: type vs interface, optional/readonly, index signatures, structural typing, excess property checks
Group 2 Type system: 07 Unions, intersections, discriminated unions · 08 Narrowing (typeof/in/instanceof, predicates, assertion functions, exhaustive `never`) · 09 Generics I (functions, constraints, defaults) · 10 Generics II (interfaces/classes, inference, `const` type params) · 11 `keyof`, `typeof`, indexed access, `as const`, `satisfies` · 12 Mapped and conditional types, `infer` · 13 Utility types · 14 Template literal types
Group 3 Classes, modules, config: 15 Classes (modifiers, parameter properties, `#private`, static, abstract) · 16 Inheritance, `implements`, `override`, polymorphism, mixins · 17 Modules, `import type`, declaration files, ambient declarations, declaration merging, DefinitelyTyped · 18 tsconfig deep-dive (strict family, module/moduleResolution, target, lib, paths, isolatedModules, verbatimModuleSyntax, erasableSyntaxOnly, TS 7 changes) · 19 Modern features: `using`/`await using`, standard decorators, `satisfies`, enums vs alternatives
Group 4 Real-world patterns: 20 Async types (Promise<T>, Awaited, async iterators, typing callbacks/events) · 21 Error handling: `unknown` in catch, custom errors, Result type, runtime validation at boundaries · 22 Typing APIs: fetch/JSON responses, DOM and Node typing, type guards for untrusted data · 23 Type-safe patterns: branded types, builders, state machines, typed event emitter · 24 Tooling & quality: typescript-eslint, Prettier, Vitest + type tests, `tsc --noEmit` in CI
Group 5 Frameworks, migration, interviews: 25 TypeScript with React (props, hooks, generic components, events; typed with plain-TS simulations) · 26 TypeScript with Vue and Angular (typed props/emits, generics, DI, signals) · 27 Migrating JavaScript to TypeScript (allowJs/checkJs, JSDoc, incremental strategy, third-party types, eliminating `any`) · 28 Interview prep and capstone (type challenges, 20 classic questions, typed API client mini project)

## Working method (important)
Build each file INCREMENTALLY so the file is always valid JS: start from the stub (`export const L = [\n];`), then add ONE lesson at a time by inserting it before the closing `];` (or `};`), run `node --test tests/ts-content.test.mjs`, fix, move to the next lesson. Order per lesson: lessons-N entry -> quiz-N entry -> dive-N entry. Do not git commit; do not edit files of other parts.
