// The Sentence Tax — a one-line tech roast for the make.fun competition
// "One-Line Tech Roast" (u-hamsyh-one-line-tech-roast-9db19b54).
//
// The entry is a single line of text. This program writes that line, and
// nothing else, to /output/entry.txt. The line is a fixed string: the joke
// is the artifact, so the program is deliberately deterministic — no
// randomness, no network, no input, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: autocomplete writes for you, then the subscription economy
// invoices you for the favour. The setup — a helpful AI completing your
// sentence — snaps into billing (the idea now belongs to it). 57 characters.
const ENTRY = "The AI finished my sentence, then billed me for the idea.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
