// A tiny, safe expression language for the Programming labs: tokenizer + recursive-descent parser + evaluator. No eval, no Function.
export class MiniError extends Error {}
const OPS = ["**", "==", "!=", "<=", ">=", "&&", "||", "+", "-", "*", "/", "%", "<", ">", "!", "(", ")", "="];
export function tokenize(src) {
  const out = []; let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) { let j = i; while (/[0-9.]/.test(src[j] || "")) j++; const v = src.slice(i, j); if ((v.match(/\./g) || []).length > 1) throw new MiniError(`bad number "${v}"`); out.push({ t: "num", v }); i = j; continue; }
    if (/[A-Za-z_]/.test(c)) { let j = i; while (/[A-Za-z0-9_]/.test(src[j] || "")) j++; const v = src.slice(i, j); out.push({ t: v === "true" || v === "false" ? "bool" : "id", v }); i = j; continue; }
    if (c === '"' || c === "'") { const j = src.indexOf(c, i + 1); if (j < 0) throw new MiniError("unterminated string"); out.push({ t: "str", v: src.slice(i + 1, j) }); i = j + 1; continue; }
    const op = OPS.find((o) => src.startsWith(o, i)); if (!op) throw new MiniError(`unexpected "${c}"`);
    out.push({ t: "op", v: op }); i += op.length;
  }
  return out;
}
const BIN = [["||"], ["&&"], ["==", "!="], ["<", ">", "<=", ">="], ["+", "-"], ["*", "/", "%"]];
export function parse(tokens) {
  let p = 0; const peek = () => tokens[p], isOp = (...o) => peek() && peek().t === "op" && o.includes(peek().v);
  function bin(level) {
    if (level === BIN.length) return pow();
    let l = bin(level + 1);
    while (isOp(...BIN[level])) { const op = tokens[p++].v; l = { k: "bin", op, l, r: bin(level + 1) }; }
    return l;
  }
  function pow() { const b = unary(); if (isOp("**")) { p++; return { k: "bin", op: "**", l: b, r: pow() }; } return b; }
  function unary() { if (isOp("!", "-")) { const op = tokens[p++].v; return { k: "un", op, e: unary() }; } return atom(); }
  function atom() {
    const t = tokens[p++]; if (!t) throw new MiniError("unexpected end");
    if (t.t === "num") return { k: "num", v: Number(t.v) }; if (t.t === "str") return { k: "str", v: t.v };
    if (t.t === "bool") return { k: "bool", v: t.v === "true" }; if (t.t === "id") return { k: "id", v: t.v };
    if (t.t === "op" && t.v === "(") { const e = bin(0); if (!isOp(")")) throw new MiniError('missing ")"'); p++; return e; }
    throw new MiniError(`unexpected "${t.v}"`);
  }
  if (!tokens.length) throw new MiniError("empty");
  const ast = bin(0); if (p < tokens.length) throw new MiniError(`unexpected "${tokens[p].v}"`); return ast;
}
export function evaluate(n, env = {}) {
  switch (n.k) {
    case "num": case "str": case "bool": return n.v;
    case "id": if (!(n.v in env)) throw new MiniError(`unknown name "${n.v}"`); return env[n.v];
    case "un": { const v = evaluate(n.e, env); return n.op === "!" ? !v : -v; }
    case "bin": {
      if (n.op === "&&") return evaluate(n.l, env) && evaluate(n.r, env); if (n.op === "||") return evaluate(n.l, env) || evaluate(n.r, env);
      const a = evaluate(n.l, env), b = evaluate(n.r, env);
      switch (n.op) { case "+": return a + b; case "-": return a - b; case "*": return a * b; case "/": if (b === 0) throw new MiniError("division by zero"); return a / b; case "%": return a % b; case "**": return a ** b;
        case "==": return a === b; case "!=": return a !== b; case "<": return a < b; case ">": return a > b; case "<=": return a <= b; case ">=": return a >= b; }
    }
  }
  throw new MiniError("bad node");
}
export const run = (src, env) => evaluate(parse(tokenize(src)), env);
export const label = (n) => (n.k === "bin" || n.k === "un" ? n.op : String(n.k === "str" ? `"${n.v}"` : n.v));
export const depth = (n) => 1 + (n.k === "bin" ? Math.max(depth(n.l), depth(n.r)) : n.k === "un" ? depth(n.e) : 0);
