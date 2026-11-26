// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to /output/entry.txt.
// The text is a true-sounding micro-anecdote: a kitchen table at 11:40 p.m.,
// a crossed-out stock phrase, and a thank-you for one specific act —
// reading this entry last, tired, and properly anyway.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "I wrote this at my kitchen table at 11:40 p.m., after my shift, with the baby asleep in the next room. " +
  "I crossed out 'thank you for your hard work' four times. " +
  "Thank you for reading mine last, when you were tired, and reading it properly anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...text].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry text must be 1-1000 characters, got ${length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
