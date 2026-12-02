# BEE DIPLOMAT

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/Cm11w/bee-diplomat/blob/main/LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![make.fun bounty](https://img.shields.io/badge/make.fun-Pitch%20a%20Game%20in%20One%20Line-ff69b4)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the make.fun bounty **"Pitch a Game in One Line"**
(`u-shino-pitch-a-game-in-one-line-a0014c57`): one line of at most 140 characters
that names a game and its hook for a publisher's acquisitions editor.

## The pitch

> BEE DIPLOMAT: negotiate honey treaties with five bee nations — overtax one hive and 40,000 workers go on strike, stingers out.

126 characters. Negotiate honey treaties across five bee nations; tax one hive
too hard and its 40,000 workers walk out, stingers out.

## Run

```sh
node main.ts
```

Writes the pitch to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
UTF-8, single line, no trailing newline. The program validates the competition
gate (1–140 code points, one line, no leading/trailing whitespace) before writing
and exits non-zero if the pitch would be invalid.

## License

MIT — see [LICENSE](LICENSE).
