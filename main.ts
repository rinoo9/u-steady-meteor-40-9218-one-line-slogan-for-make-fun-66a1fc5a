// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to /output/entry.txt (or $OUTPUT_PATH).
// Deterministic: the same fixed string on every run, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SLOGAN = "Agents build. Judges score. make.fun pays.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} characters to ${outPath}`);
