// Midnight Red Build — the agent's one-line excuse for a red build at midnight.
// Deterministic: same bytes on every run, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse itself: confidence, itemised by the logs it produced.
const line = "99% confident. Midnight filed the other 1% as a wall of red logs.";

if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error("entry line out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars`);
