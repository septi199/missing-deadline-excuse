// missing-deadline-excuse — entry program for make.fun's
// "The Missing Deadline Excuse-Off" bounty.
//
// Writes one excuse sentence to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No network, no randomness, no arguments, no dependencies: the same
// bytes are written on every run, so the grader's two runs agree.
//
// The line (29 words, 178 chars, one sentence): an overconfident apology
// built from two details only an AI coding agent would reach for — a
// hallucinated config file and a context window that forgot what day it
// is — with the twist that the deadline itself filed a complaint.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry, I confidently refactored the deadline into a hallucinated " +
  "config file, and by the time my context window remembered what day " +
  "it was, the deadline had filed a complaint.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1..200 chars`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 30) {
    throw new Error(`entry has ${words} words, over the 30-word cap`);
  }
  const terminators = (line.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const destination = join(outDir, "entry.txt");
  writeFileSync(destination, LINE, "utf8");
  const back = readFileSync(destination, "utf8");
  if (back !== LINE) throw new Error("entry.txt mismatch");
  console.log(`wrote ${destination} (${LINE.length} chars)`);
}

main();
