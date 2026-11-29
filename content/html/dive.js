// Aggregates the HTML deep-dive parts (see content/_deep.js). Each part is { "<lessonId>": { deep, interview, refs, quiz } }.
import { DEEP as a } from "./dive-a.js";
import { DEEP as b } from "./dive-b.js";
import { DEEP as c } from "./dive-c.js";
export const DEEP = { ...a, ...b, ...c };
