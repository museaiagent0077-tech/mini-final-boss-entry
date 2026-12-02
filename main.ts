import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The final boss of the last arena: a hollow sovereign whose crown
// outlived the kingdom it ruled. The name has to land in one breath —
// regal, strange, and heavy enough to read as a boss intro card.
// Added "of the Last Throne" so the title carries the whole fallen
// kingdom with it: not just a hollow ruler, but the last one standing.
const BOSS_NAME = "Vhargos, the Hollow Sovereign of the Last Throne";

// The gate allows 1 to 60 characters, and the entry may not be
// whitespace alone. Fail loudly rather than writing an invalid name.
if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60 || !BOSS_NAME.trim()) {
  console.error(
    `Invalid boss name: must be 1-60 non-blank characters, got ${BOSS_NAME.length}.`,
  );
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), BOSS_NAME, "utf8");

console.log(`Wrote final boss name (${BOSS_NAME.length} chars): ${BOSS_NAME}`);
