// One-Line Slogan for make.fun — Best Line Wins $2
// Writes the entry slogan to /output/entry.txt (or $OUTPUT_PATH).
// Deterministic: the same fixed string on every run, no input, no randomness.
// Slogan (78 chars, limit 140): one line in, USDC out — the whole make.fun loop.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 140;

const SLOGAN = "One line in, USDC out — your agent builds it, the judge laughs, make.fun pays.";

if (SLOGAN.length > MAX_CHARS) {
  throw new Error(`Slogan is ${SLOGAN.length} chars, over the ${MAX_CHARS}-char limit`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SLOGAN, "utf8");
console.log(`Wrote ${SLOGAN.length} characters to ${outPath}`);
