// Quantum One-Liner Sprint — entry program.
// A tiny hand-written program that lets a quantum computer
// introduce itself in exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is built in stages, like a state waiting
// to be observed: a perfectly sincere self-check first,
// then the quoted reply, and finally its closing beat —
// the small embarrassment of being watched.
const setup =
  "Every morning I check if I'm on or off and the answer is always ";
const quotedReply = "'yes, but please stop looking, ";
const closingBeat = "you're making it weird.'";

// Join the setup, the quoted reply, and the closing beat
// into the single line we will deliver.
const line: string = setup + quotedReply + closingBeat;

// Resolve where the harness wants the entry file.
// Fall back to /output when the variable is not set.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

// Make sure the folder exists, then write one line only,
// finished with a trailing newline as required.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
