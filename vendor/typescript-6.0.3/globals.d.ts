// Minimal runtime globals available to the lessons (the real lib.dom.d.ts is 2.3 MB and not needed).
declare const console: { log(...a: unknown[]): void; error(...a: unknown[]): void; warn(...a: unknown[]): void; info(...a: unknown[]): void; table(d: unknown): void };
declare function setTimeout(cb: (...a: any[]) => void, ms?: number, ...args: any[]): number;
declare function clearTimeout(id: number | undefined): void;
declare function setInterval(cb: (...a: any[]) => void, ms?: number, ...args: any[]): number;
declare function clearInterval(id: number | undefined): void;
declare function queueMicrotask(cb: () => void): void;
declare function structuredClone<T>(v: T): T;
declare const performance: { now(): number };
declare class AbortSignal { readonly aborted: boolean; readonly reason: any; addEventListener(t: "abort", cb: () => void): void; throwIfAborted(): void; static abort(reason?: any): AbortSignal; static timeout(ms: number): AbortSignal }
declare class AbortController { readonly signal: AbortSignal; abort(reason?: any): void }
declare class URL { constructor(u: string, base?: string); readonly href: string; readonly origin: string; readonly pathname: string; readonly search: string; readonly searchParams: URLSearchParams; readonly hostname: string }
declare class URLSearchParams { constructor(init?: string | Record<string, string>); get(k: string): string | null; has(k: string): boolean; append(k: string, v: string): void; toString(): string }
