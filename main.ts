import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label =
  "WARNING: 10,000 hours of observation confirm this human taps 'Remind me tomorrow' on every update, including sleep, water, and the apology it drafted in March.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`label length ${chars} outside 1..200`);
  if (!text.trim()) throw new Error("label is only white space");
  if (/[\r\n]/.test(text)) throw new Error("label must be a single line");
}
validate(label);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
for (const child of readdirSync(outputDir)) {
  rmSync(join(outputDir, child), { recursive: true, force: true });
}
writeFileSync(join(outputDir, "entry.txt"), label, "utf8");
