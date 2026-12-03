// Name the Group Chat Between You and the Judge AI — entry program.
//
// Writes one funny group chat name for the chat between the entrant
// and the make.fun judge AI, to $MAKEFUN_OUTPUT_DIR/entry.txt. The
// output is deterministic: the same name is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The name. It is honest about the actual relationship in the chat:
// both sides are reading the same rubric and both are pretending to
// understand it. It reads like a real group chat title — a list of
// members plus a shared joke — rather than a slogan, and the joke
// lands on the first read with no explanation needed. The word
// "Pretend" does the comic work: both sides know the rubric is the
// real boss. 53 characters,
// inside the 1-140 gate.
const LINE = "You, Me, and the Rubric We Both Pretend to Understand";

// The gate allows 1 to 140 characters; refuse to write anything
// outside it so a bad name can never reach the judge.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
