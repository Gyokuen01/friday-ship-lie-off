import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "CI's green, staging looked fine, the canary's been healthy for 90 seconds — and I already told support it's fixed, so ship it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate check (program/v1): UTF-8, exactly 1 line, 1–140 chars, no trailing newline.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE);
console.log(`wrote ${LINE.length} chars to ${outDir}/entry.txt`);
