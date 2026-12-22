// Your Phone at 3% — one dying sentence, written to the judged artifact.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// 117 characters: three specific things only this phone can rescue,
// then the battery cuts the choice off mid-word.
const line =
  "At 3% I can save one thing: your boarding pass, your dignity in the group chat, or that draft to your ex. Choose fas—";

function validate(text: string): void {
  if (!text.trim()) throw new Error("line must not be blank");
  if (text.includes("\n")) throw new Error("line must be a single line");
  if ([...text].length > 140) throw new Error("line exceeds 140 characters");
}

validate(line);

const preferred = process.env.MAKEFUN_OUTPUT_DIR
  ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
  : "/output/entry.txt";

try {
  mkdirSync(dirname(preferred), { recursive: true });
  writeFileSync(preferred, line + "\n", "utf8");
} catch {
  const fallback = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
  try {
    writeFileSync(fallback, line + "\n", "utf8");
  } catch {
    // Stdout below still carries the exact judged line.
  }
}

console.log(line);
