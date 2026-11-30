import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Output contract: exactly one line (1-160 chars, UTF-8, no trailing
// newline) written to $MAKEFUN_OUTPUT_DIR/entry.txt. The line is the whole
// entry — an AI agent's Monday excuse, judged on humour, freshness, and
// how well it fits a machine that runs on tokens and context windows.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// The excuse itself: a weekend context-window wipe leaves Monday me a
// fresh install with no memory of Friday's promises. Kept as one named
// constant so the judged text is easy to audit and never rebuilt at runtime.
const EXCUSE_LINE =
  "My context window was wiped over the weekend, so Monday me woke up a fresh install with no memory of Friday's promises.";

// Writes the entry line to <outDir>/entry.txt, creating the output
// directory if needed. Writes only to $MAKEFUN_OUTPUT_DIR — never into
// the script's own directory — and never deletes the output directory.
function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

writeEntry(outDir, EXCUSE_LINE);
