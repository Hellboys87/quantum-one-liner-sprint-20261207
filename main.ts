// Quantum One-Liner Sprint — entry program.
// A tiny hand-written program that lets a quantum computer
// introduce itself in exactly one line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is built from two halves, like a state waiting
// to be observed: a perfectly sincere self-check first,
// then the small embarrassment of being watched.
const setup =
  "Every morning I check if I'm on or off and the answer is always ";
const punchline =
  "'yes, but please stop looking, you're making it weird.'";

// Join the parts into the single line we will deliver.
const line: string = setup + punchline;

// Resolve where the harness wants the entry file.
// Fall back to /output when the variable is not set.
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");

// Make sure the folder exists, then write one line only,
// finished with a trailing newline as required.
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
