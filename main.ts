// Save the Burnt Rice: a three-step kitchen rescue.
// Writes exactly three short steps to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps: string[] = [
  "1. Off the heat, don't stir: spoon pale top rice into a clean bowl, stopping a finger-width above the dark layer.",
  "2. Cover with a damp towel for 5 minutes to trap smoky steam, then lift it away.",
  "3. Fluff gently, spread thin, rest 2 minutes uncovered; serve fluffy, char-free.",
];

const entry = steps.join("\n") + "\n";
if (steps.length !== 3 || entry.length > 280) {
  throw new Error(`entry must be 3 steps within 280 characters, got ${entry.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} characters to ${join(outputDir, "entry.txt")}`);
