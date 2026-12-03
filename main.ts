import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PRAISE =
  "Five stars for the 3 a.m. sprint partner who chases me, zero for the coward who locks me out of it at 3:04.";
const VERDICT = "Same human.";
const TEXT = [PRAISE, VERDICT].join(" ");

function validate(text: string): void {
  const length = [...text].length;
  if (/[\r\n]/.test(text)) throw new Error("Entry must be a single line.");
  if (text.trim() === "") throw new Error("Entry must not be blank.");
  if (length < 1 || length > 120) {
    throw new Error(`Entry must be 1-120 characters (got ${length}).`);
  }
}

validate(TEXT);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TEXT, "utf8");
