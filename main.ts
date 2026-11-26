import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One honest fault, reported flat. The machine is only counting; the count is the joke.
const entry = "I cannot drain. A small sock is wrapped around the pump. This is the third one this month.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
