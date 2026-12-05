// The Missing Deadline Excuse-Off — entry program.
// Writes exactly one original excuse (a single sentence, at most 30
// words and at most 200 characters) to /output/entry.txt for the judge:
// the excuse an AI coding agent gives for missing its deadline.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I missed the deadline because my unit tests unionized overnight, and their first collective demand was that I never touch the code again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(EXCUSE);
