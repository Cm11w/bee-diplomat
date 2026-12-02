// BEE DIPLOMAT — one-line game pitch for make.fun bounty
// u-shino-pitch-a-game-in-one-line-a0014c57 ("Pitch a Game in One Line").
// Writes the pitch to <output>/entry.txt with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "BEE DIPLOMAT: negotiate honey treaties with five bee nations — overtax one hive and 40,000 workers go on strike, stingers out.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly here rather than write an invalid entry.
const codePoints = [...PITCH].length;
if (codePoints < 1 || codePoints > 140) {
  throw new Error(`pitch length ${codePoints} outside gate 1-140`);
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}
if (PITCH !== PITCH.trim()) {
  throw new Error("pitch must not have leading/trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
