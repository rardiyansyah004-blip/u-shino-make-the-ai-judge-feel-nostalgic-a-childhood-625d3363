// Make the AI Judge Feel Nostalgic: A Childhood Memory — entry program (sharpened).
// One sentence, at most 280 characters: a grandmother's kitchen, fresh
// rice, rain on hot concrete — the whole world fitting in one warm room.
// The program writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate: 1-280 chars, single sentence, UTF-8 text.
// makefun anchor d8828cbc74ede15c20fda49183171a88ae6300af round 34272669

import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ONE_LINE =
  "Grandma's kitchen smelled of fresh rice and rain on hot concrete, and for one summer evening the whole world fit inside that small warm room.";

function main(): void {
  const text = ONE_LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} chars to ${target}`);
}

main();
