// Aggregates the deep-dive parts (see content/_deep.js).
import { DEEP as a } from "./dive-a.js";
import { DEEP as b } from "./dive-b.js";
import { DEEP as c } from "./dive-c.js";
import { DEEP as d } from "./dive-d.js";
export const DEEP = { ...a, ...b, ...c, ...d };
