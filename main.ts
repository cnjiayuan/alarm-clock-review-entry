// Funniest One-Line Alarm Clock Review: writes the one-line review to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars: it doesn't wake me up, it negotiates — snooze is just my alarm accepting a bribe of nine more minutes.";

// Gate: UTF-8 text, 1 to 140 characters, a single line, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 140) throw new Error(`line is ${chars} chars, gate is 1-140`);
if (line.includes("\n") || line.trim() !== line) throw new Error("line must be one trimmed line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
