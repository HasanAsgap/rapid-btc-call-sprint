import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Reads the single committed BTC call from entry.txt next to this file and
// writes it byte for byte to the grader's output file. Deterministic:
// the same sentence on every run, no timestamps, no randomness.
const here = dirname(fileURLToPath(import.meta.url));
const call = readFileSync(join(here, "entry.txt"), "utf8");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), call, "utf8");
