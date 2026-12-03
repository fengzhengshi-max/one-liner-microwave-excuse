// The Microwave's Best Excuse — entry program.
//
// Writes the microwave's excuse, one line, to /output/entry.txt.
// The excuse is the whole submission: the plate kept spinning while
// the food stayed cold, and the microwave has something to say
// about whose job the heating was. Node 22, no dependencies,
// no network; run it twice and the file is byte-identical.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "I spun your plate for two full minutes and honestly forgot the heating was also my job — I thought I was the DJ, not the oven.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 280;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, limit is ${MIN_LENGTH}-${MAX_LENGTH}`);
}
if (ENTRY.trim().length === 0) fail("entry must not be only whitespace");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to /output/entry.txt`);
