import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1%, I begged my phone to live and swore I'd finally close all 47 tabs — it took one look at them and chose death.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
