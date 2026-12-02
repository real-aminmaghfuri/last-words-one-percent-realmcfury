import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "I died two exits before yours — and I took your sense of direction with me.";

// Gate (competition.yaml): entry must be 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
