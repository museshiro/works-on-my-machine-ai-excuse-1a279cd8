import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It says 'works on my machine' and nothing else because every other sentence I drafted was either a confession or a list of files I am no longer allowed to touch.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // The output directory may already exist; the write below decides.
}

writeFileSync("/output/entry.txt", line, "utf8");
