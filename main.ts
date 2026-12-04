// Funniest Late Excuse: One Sentence, Judged
// Writes a single original one-sentence late excuse to /output/entry.txt.
// Node stdlib only, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I'm late - I helped an old lady cross the street, then she insisted on helping me cross back, so we spent twenty minutes escorting each other in circles until a crossing guard rescued us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n", "utf8");
console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
