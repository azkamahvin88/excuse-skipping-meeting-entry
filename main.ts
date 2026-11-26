// The Funniest Excuse for Skipping a Meeting — make.fun entry (program/v1, Node 22+).
// Writes one excuse line to /output/entry.txt. Deterministic: a fixed
// string, no clock, no network, no model calls, so every run writes
// the same bytes.
//
// The line was picked after scoring 14 candidates against the judge
// brief (funny excuse for skipping a pointless meeting, sharp turn,
// true to office life, one tight line, fresh — no wifi/cat/dentist).
// See STUDY.md for the full list and why this one won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the out-of-office reply attended the meeting instead —
// and frankly contributed more than the human would have. The excuse
// is also an insult, aimed at the meeting itself.
const ENTRY =
  "Could not join, my out-of-office reply attended for me, and frankly it contributed more than I would have.";

// Gate guard: the sealed scorer only accepts 1-200 characters.
// Fail loudly here rather than writing an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 200) {
  throw new Error(`ENTRY is ${[...ENTRY].length} characters; must be 1-200.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY + "\n", "utf8");

// Read-back verification: the file on disk must be exactly the entry
// plus one trailing newline (107 bytes: 106 entry chars + "\n"), and
// the entry itself must stay one line of 106 characters.
function verify(path: string): void {
  if ([...ENTRY].length !== 106) {
    throw new Error(`ENTRY must be 106 characters, got ${[...ENTRY].length}`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("ENTRY must be a single line");
  }
  const data = readFileSync(path);
  const expected = Buffer.from(ENTRY + "\n", "utf8");
  if (data.length !== 107 || !data.equals(expected)) {
    throw new Error(
      `entry.txt must be 107 bytes (ENTRY + one newline), got ${data.length}`,
    );
  }
}

verify(outFile);
