// BEE DIPLOMAT — make.fun entry (program/v1, Node 22, stdlib only).
//
// The pitch: run a tiny foreign ministry for five bee nations.
// Sign honey treaties, set the tax on each hive, and keep the
// workers sweet — push one hive too far and 40,000 of them walk
// out with their stingers drawn. Diplomacy where every citizen
// is armed, every treaty is a gamble, and the workforce can
// literally sting back. The line names the game, states the
// core loop (negotiate, tax, risk a strike), and ends on the
// concrete consequence an editor can picture in play. Fixed
// string constant: no input, no clock, no randomness, no
// network, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch line, exactly as the judge will read it.
const LINE =
  "BEE DIPLOMAT: negotiate honey treaties with five bee nations — overtax one hive and 40,000 workers go on strike, stingers out.";

// Gate (from RULES.txt / competition.yaml): /output/entry.txt must be
// UTF-8 text of 1 to 140 characters, not only white space. Every
// guard below refuses to write anything that would leave that gate,
// so a future edit to LINE can never silently break the entry.
// Count characters the way the gate does (Unicode code points), not
// UTF-16 code units, so an astral character could never slip past.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`line is ${charCount} characters, outside the 1-140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only white space");
}
if (LINE !== LINE.trim()) {
  throw new Error("line has leading or trailing white space");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}
// Control characters (other than the line breaks already rejected
// above) would make the text unreadable as a one-liner, so refuse
// them too. Checked by code point: C0 controls and DEL.
const hasControl = [...LINE].some((ch) => {
  const code = ch.codePointAt(0) ?? 0;
  return code < 32 || code === 127;
});
if (hasControl) {
  throw new Error("line contains control characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write exactly the line, with no trailing newline: the gate
// counts the line alone, and the judge reads the file as the
// pitch itself, so nothing extra may ride along.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
