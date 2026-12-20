// Funniest One-Line Alarm Clock Review: writes the one-line review to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Five stars: it doesn't wake me up, it negotiates — snooze is just my alarm accepting a bribe of nine more minutes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (line.length > 140) throw new Error("line too long for the gate");
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
