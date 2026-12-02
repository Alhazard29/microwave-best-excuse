// The Microwave's Best Excuse — make.fun entry.
// Writes one line (the microwave's excuse for cold food on a turning plate)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. No network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: one sentence, in the microwave's own voice, deadpan.
const EXCUSE =
  "I spun your burrito for two flawless minutes and beeped right on time; nobody said anything about hot.";

// Gate guard: UTF-8 text of 1 to 280 characters, one line, not only white space.
const MAX_CHARS = 280;
const chars = Array.from(EXCUSE).length;
if (chars < 1 || chars > MAX_CHARS || EXCUSE.length > MAX_CHARS) {
  throw new Error("entry breaks the gate: " + chars + " characters (cap " + MAX_CHARS + ")");
}
if (EXCUSE.trim().length === 0) {
  throw new Error("entry breaks the gate: only white space");
}
if (/[\r\n]/.test(EXCUSE)) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
