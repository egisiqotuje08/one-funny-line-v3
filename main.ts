// One Funny Line — make.fun entry (v3).
// Writes one line to /output/entry.txt: a single funny line
// that stands on its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "The vet charged me $180 to call my dog dramatic, then the dog limped home on the wrong leg.";

// Why this line: the vet delivers the verdict (dramatic), and the
// dog immediately proves it by limping on the wrong leg — the
// second character's action is the payoff, landing on the last
// words. The $180 charge makes the betrayal concrete, and the
// whole scene reads aloud in one breath. 91 characters.

// Pre-judge gate S18 (1 Des 2026, GLM-5.3-flash, 16 duels):
// 15W-1L, win rate 0.9375, margin 2.56/duel, zero blowout losses,
// 3W-1L against laugh-r1. Full numbers in ANALISIS.md.

// Gate self-check: 1-200 characters, one line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || ENTRY.includes("\n") || ENTRY.trim() === "") {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
