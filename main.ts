import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The dots blinked for nine minutes, then quit: he read my 'fine.' as my ramen went cold, and is now faking his own death.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
