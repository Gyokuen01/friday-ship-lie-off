// The Friday Ship Lie-Off — make.fun entry (v2).
//
// One line, 140 characters or fewer: the most convincing lie a developer
// tells themselves right before shipping on a Friday. The program writes
// that line, and only that line, to <output>/entry.txt.
//
// Run it locally the way the grader runs it:
//   MAKEFUN_OUTPUT_DIR=/tmp/friday-out node main.ts
// The grader mounts its own output directory at /output and sets
// MAKEFUN_OUTPUT_DIR to it, so the fallback below is only a safety net.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The lie: three reassurances that sound airtight (CI green, staging fine,
// a canary healthy for a whole ninety seconds), then the twist that locks
// the shipper in — support has already been told it is fixed, so the
// button has to be pushed. The rollback is never mentioned; the lie is
// that there is nothing left to decide.
const LINE =
  "CI's green, staging looked fine, the canary's been healthy for 90 seconds — and I already told support it's fixed, so ship it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
