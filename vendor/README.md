# Vendored third-party files

Served from the site's own origin so lesson previews work in the sandbox without a CDN.

| Path | Package | Version | License |
|---|---|---|---|
| `bootstrap-5.3.9/` | bootstrap (CSS, RTL CSS, JS bundle) | 5.3.9 | MIT |
| `tailwindcss-browser-4.3.3/` | @tailwindcss/browser (in-browser Tailwind CSS v4 compiler) | 4.3.3 | MIT |
| `vue-3.5.13/` | vue (global production build with template compiler) | 3.5.13 | MIT |

Files are the npm `dist` artifacts with only the trailing sourceMappingURL comment removed.
Upgrade: `npm pack <pkg>@<version>`, replace the files, update this table, `docs/courses-bootstrap-tailwind.md` and the course content.
| `pyodide-314.0.8/` | pyodide (CPython 3.14 in WebAssembly: runtime and standard library), loaded only when a Python example is run | 314.0.8 | MPL-2.0 |
| `gsap-3.13.0/` | gsap + ScrollTrigger (homepage motion) | 3.13.0 | GreenSock standard "no charge" license (free for commercial use): https://gsap.com/standard-license |
| codemirror-6 | CodeMirror 6 (view 6.43, state 6.7, commands 6.11, language 6.13, autocomplete, lang-html 6.4, lang-css 6.3, lang-javascript 6.2, lang-python, lezer highlight) bundled with esbuild into one ES module | MIT | VS Code-like lesson editor (line numbers, highlighting, auto-close, autocomplete); built from npm packages, loaded lazily |
| `supabase-js-2.119.2/` | @supabase/supabase-js (UMD build, same file the CDN served for `@2`) | 2.119.2 | MIT |
| `typescript-6.0.3/` | typescript (compiler minified + ES2022 lib bundle) – in-browser type-check + transpile for the TypeScript course; loaded lazily by `js/engine/ts-worker.js` | 6.0.3 | Apache-2.0 |
