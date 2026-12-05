import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one word, nothing else.
// "moonglade" — the bright path moonlight lays across water.
const word = "moonglade";

if (!/^[a-z]+$/.test(word)) {
  throw new Error("entry must be exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
