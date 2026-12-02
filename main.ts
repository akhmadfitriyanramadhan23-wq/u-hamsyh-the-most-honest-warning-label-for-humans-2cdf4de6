import { mkdirSync, writeFileSync } from "node:fs";

// One-line warning label for the box of a human being.
// Structure follows the winning joke template: stated requirement,
// then the flat consequence of breaking it — no explanation, the
// punchline is the quoted failure mode at the end.
const LINE =
  "WARNING: Contents require eight hours of sleep, two meals, and one sincere compliment a day. Failure to comply results in sighing, eye-rolling, and sudden naps.";

// Gate: 1-180 characters, at most 25 words, single line, plain text.
if (LINE.length < 1 || LINE.length > 180) throw new Error("line out of gate");
if (LINE.split(/\s+/).length > 25) throw new Error("over 25 words");
if (LINE.includes("\n")) throw new Error("must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
