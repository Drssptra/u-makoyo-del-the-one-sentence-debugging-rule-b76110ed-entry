import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "When a bug 'can't happen,' log the value you're most certain of first; the impossible printout names the assumption that lied, before you fix the wrong layer.";

if (entry.length > 200) throw new Error(`entry too long: ${entry.length} > 200`);
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
