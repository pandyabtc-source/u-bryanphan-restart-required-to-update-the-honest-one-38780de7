/**
 * Entry for the "Restart Required to Update: The Honest One-Line Popup" make.fun bounty.
 *
 * Output: Writes the exact 179-character reply with no trailing newline to
 * `${MAKEFUN_OUTPUT_DIR}/entry.txt` (falling back to `/output/entry.txt` when
 * MAKEFUN_OUTPUT_DIR is unset or blank).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Restart Required: we'll close your 40 unsaved tabs, forget what you were doing, and pretend this update was worth it. [Restart Now] [Remind Me Later (we both know you won't save)]";

function resolveOutputDir(envValue: string | undefined): string {
  const trimmed: string = envValue?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : "/output";
}

function writeEntry(): void {
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("Entry must be a single line with no line breaks.");
  }
  const outputDir: string = resolveOutputDir(process.env.MAKEFUN_OUTPUT_DIR);
  const outputPath: string = join(outputDir, "entry.txt");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, ENTRY, "utf8");
  if (readFileSync(outputPath, "utf8") !== ENTRY) {
    throw new Error("Written entry does not match the expected text.");
  }
}

writeEntry();
