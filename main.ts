import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const text =
  "A coworker said foil keeps pasta warm in the microwave; the sparks were lovely, and the smoke alarm now knows my name.";

if (text.length === 0) {
  throw new Error("Output text must not be empty.");
}
if (text.length > 140) {
  throw new Error(`Output text must be at most 140 characters (got ${text.length}).`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, text, "utf8");
