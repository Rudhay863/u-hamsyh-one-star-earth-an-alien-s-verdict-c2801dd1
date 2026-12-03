import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: An Alien's Verdict
// A disappointed alien tourist files a one-star review of planet Earth.
// The entry is a single short text, at most two sentences, written to
// /output/entry.txt for the judge to read.

const ENTRY =
  "The shuttle left four hours late because the driver had lost his keys, and the hotel charged extra for the oxygen in my own room. One star; the brochure promised paradise and delivered a layover.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
