import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "I left on time, but my GPS saw traffic, panicked, and rerouted me through three neighbourhoods I have never seen and one I hope never to see again.";

function writeEntry(): string {
  const text = ENTRY_LINE;
  if (text.length !== 147) {
    throw new Error(`entry length ${text.length}, expected exactly 147`);
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside the 1-200 gate`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, { encoding: "utf8" });

  const readBack = readFileSync(outPath, { encoding: "utf8" });
  if (readBack !== text) {
    throw new Error("read-back mismatch: entry.txt does not hold the entry line");
  }
  return outPath;
}

writeEntry();
