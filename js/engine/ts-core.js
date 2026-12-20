/*
  TypeScript checker/transpiler shared by the in-browser worker (js/engine/ts-worker.js) and tests/ts-content.test.mjs,
  so what the learner sees and what CI verifies is the same thing: the real TypeScript 6.0 compiler with strict mode.

  makeChecker(ts, { lib, globals }) -> { run(code) -> { diagnostics: [{ line, col, code, message }], js } }
  - lib / globals: the text of vendor/typescript-6.0.3/lib.bundle.d.ts and globals.d.ts (no DOM, no Node types)
  - the learner file is "main.ts", compiled as a module (strict, ES2022) and emitted as CommonJS so it can run as a plain script:
    the caller prepends `var exports = {};` (see PRELUDE) before executing the emitted JavaScript.
*/
export const PRELUDE = "var exports = {}; var module = { exports: exports };\n";
export const OPTIONS = {
  target: 9 /* ES2022 */, module: 1 /* CommonJS */, strict: true, noEmitOnError: false, noLib: true, types: [],
  esModuleInterop: true, skipLibCheck: true, isolatedModules: false, noImplicitOverride: true, useDefineForClassFields: true,
  experimentalDecorators: false, removeComments: false,
};

export function makeChecker(ts, { lib, globals }) {
  const cache = new Map();   // parsed lib files are reused across runs (parsing 470 KB on every keystroke would be slow)
  const libFiles = { "lib.bundle.d.ts": lib, "globals.d.ts": globals };
  const source = (name, text) => ts.createSourceFile(name, text, OPTIONS.target, true);
  for (const [n, t] of Object.entries(libFiles)) cache.set(n, source(n, t));
  let old;
  function run(code) {
    const main = source("main.ts", code);
    let js = "";
    const host = {
      getSourceFile: (n) => (n === "main.ts" ? main : cache.get(n)),
      getDefaultLibFileName: () => "lib.bundle.d.ts",
      writeFile: (n, text) => { if (n.endsWith(".js")) js = text; },
      getCurrentDirectory: () => "/", getCanonicalFileName: (n) => n, useCaseSensitiveFileNames: () => true, getNewLine: () => "\n",
      fileExists: (n) => n === "main.ts" || cache.has(n), readFile: (n) => (n === "main.ts" ? code : libFiles[n]),
      directoryExists: () => true, getDirectories: () => [],
    };
    const program = ts.createProgram(["lib.bundle.d.ts", "globals.d.ts", "main.ts"], OPTIONS, host, old);
    old = program;
    const diags = [...program.getSyntacticDiagnostics(main), ...program.getSemanticDiagnostics(main)];
    program.emit(main, (n, text) => { if (n.endsWith(".js")) js = text; });
    const diagnostics = diags.map((d) => {
      const p = d.file && d.start !== undefined ? d.file.getLineAndCharacterOfPosition(d.start) : { line: 0, character: 0 };
      return { line: p.line + 1, col: p.character + 1, code: d.code, message: ts.flattenDiagnosticMessageText(d.messageText, "\n") };
    });
    return { diagnostics, js };
  }
  return { run };
}
