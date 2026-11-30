// funniest-meeting-excuse — make.fun entry
// Writes one line, the funniest excuse a HUMAN gives for skipping a meeting,
// to /output/entry.txt. Node 22, stdlib only, fully deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, my toddler just locked me out of the house and is currently chairing the meeting from my laptop.";

// The gate: 1-140 UTF-8 characters, not only whitespace.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 140 ||
  ENTRY.trim().length === 0
) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
