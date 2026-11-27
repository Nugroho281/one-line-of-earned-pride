/**
 * One Line of Earned Pride — entry program.
 *
 * Writes a single line of text — a quiet moment of earned pride — to
 * /output/entry.txt.
 *
 * Pure Node.js standard library, deterministic: the winning line is a
 * fixed string, chosen by blind pairwise self-judge (6-0, margins 1-2)
 * over three other variants (seamstress, bucket, video call).
 *
 * Output gate verification (competition rules):
 * - The file must contain UTF-8 text of 1–240 characters, not whitespace
 *   alone, and exactly one line of text.
 * - This entry satisfies the gate exactly: the line is 144 characters /
 *   144 bytes, written with no trailing newline.
 * - After writing, the program reads the file back and fails loudly if
 *   the contents differ byte-for-byte from the intended line or if a
 *   trailing newline is present, so a bad write can never pass silently.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "The boy who had ruined three chairs planed the fourth until the wood went smooth as glass, then carried it inside and sat his father down in it.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate from the competition rules: /output/entry.txt must be UTF-8 text
// of 1 to 240 characters, not only white space, and a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

function validate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line (no newline)");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
  // Read-back verification: what we wrote must be byte-identical.
  const written = readFileSync(OUTPUT_PATH, "utf-8");
  if (written !== ENTRY) {
    throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
  }
  if (written.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

main();
