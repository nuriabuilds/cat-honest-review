import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Two stars: food's late, doors stay shut, my bed is a laptop now, and he does laps at 3am like it's his job.";

// The gate only accepts 1–120 characters: fail loudly here instead of
// submitting an entry the scorer would refuse.
const length = [...line].length;
if (length < 1 || length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
