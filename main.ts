// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// Writes a single line of plain text to /output/entry.txt (or to the
// directory named by OUTPUT_DIR / the first CLI argument, for local tests).
// No network, no randomness, no clock: the output is identical on every run.
//
// The entry picks gold. Its case, in one line: on 3 Dec 2026 Bitcoin lost
// about 12% in a single day after an NSA warning to move faster toward
// post-quantum cryptography, while spot gold gained about 3% the same day.
// A store of value whose security rests on cryptography carries a risk gold
// simply does not have — and the line faces gold's own weakness honestly:
// gold is still roughly a third below its January 2026 peak, yet it is the
// asset that survives the shock.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: one line, 137 characters, plain UTF-8, no trailing newline.
const ENTRY =
  "Gold: Bitcoin lost 12% in a day on an NSA quantum warning; gold gained 3% — value needing no cryptography survives, a third off its peak.";

function main(): void {
  // Output directory: /output in the grader sandbox; overridable locally.
  const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);

  // Self-check: fail loudly instead of shipping a bad entry. The gate
  // requires UTF-8 text of 1-140 characters on a single line.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry text");
  }
  if ([...written].length < 1 || [...written].length > 140) {
    throw new Error(`entry is ${[...written].length} characters, must be 1-140`);
  }
  if (written.includes("\n") || written.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

main();
