import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 2 a.m. he hugged me and begged, 'Don't let me get up.' I obeyed—now the sun's out and suddenly I'm the traitor.";

// Gate guard: the entry must be a single non-blank line of 1-160 characters.
const charCount = [...line].length;
if (line.trim().length === 0 || /[\r\n]/.test(line) || charCount > 160) {
  console.error(`Invalid entry: ${charCount} characters, expected one line of 1-160.`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
