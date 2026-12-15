// One line about the real pain of a Friday deploy.
// The gate: UTF-8 text, 1-140 characters, a single line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const line =
  "Deployed Friday at 4:58; by 5:03 my pager had RSVP'd yes to date night, a wedding, and brunch — without me.";

function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("line must not have leading/trailing space or be blank");
  }
  if (/[\r\n\t]/.test(text)) {
    throw new Error("line must be a single line without tabs");
  }
  if (/ {2,}/.test(text) || /[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("line must not contain double spaces or control characters");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("line must round-trip as UTF-8");
  }
}

check(line);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${[...line].length} chars)`);
