// One Line to Your Past Self Before That Trade
// (make.fun bounty u-jackxyz72-one-line-to-your-past-self-before-that-e5b06966)
//
// The entry is one line: the warning to send back to yourself moments
// before buying LUNA at $1 in May 2022. It names the trade, the exact
// price, the exact collapse, and the one action that would have saved
// you — no explanation, no hedging, 88 characters.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You're buying LUNA at $1 because 'it can't go lower.' It goes to $0.0001. Close the app.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
