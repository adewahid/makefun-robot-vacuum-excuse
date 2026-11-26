// The Robot Vacuum's Funniest Excuse — make.fun entry
// A program/v1 entry: writes one line (at most 120 characters) to
// /output/entry.txt, the excuse a robot vacuum gives for missing a spot.
//
// The line below is original, written for this competition. The joke is a
// machine making peace with failure in bureaucratic language: the vacuum
// treats one missed crumb as a protected archaeological site instead of
// admitting it just didn't clean there. It speaks in the vacuum's own
// voice, stays inside the vacuum's world (a spot, a crumb, the floor),
// and lands in a single self-contained line with no setup the reader
// has to supply.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "That spot is now a protected archaeological site — I found a fossilised Cheerio and reported it to the museum.";

// Write the entry line to /output/entry.txt with exactly one
// trailing newline, creating the output directory if needed.
function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

writeEntry(EXCUSE);
