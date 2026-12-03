import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Seven-day desk-break plan: one short routine a day, five minutes or
// less, no equipment. Safety first, then one timed routine per day with
// the exact moves, how long to hold or repeat them, and when in the
// workday to do them.
const lines: string[] = [
  "Move gently, never bounce or force a stretch. Stop if anything hurts. Sit tall, feet flat.",
  "Day 1, 10:00 - Neck and eyes, 4 min: chin tucks x10; ear-to-shoulder hold 15s each side; look 20ft away 20s, x3.",
  "Day 2, 10:00 - Shoulders, 4 min: shoulder rolls x10 each way; blade squeezes, hold 5s, x8; arm circles x8 each way.",
  "Day 3, after lunch - Back and posture, 5 min: seated twist 20s each side; chest opener, hands behind back, 15s x3; stand, hands on hips, gentle back bend 10s x3.",
  "Day 4, 15:30 - Eyes and breathing, 4 min: look 20ft away 20s, x3; slow blinks x10; breathe in 4s, out 6s, x6.",
  "Day 5, 10:00 - Wrists and hands, 4 min: wrist circles x10 each way; prayer stretch 15s; finger spreads x10; shake hands 10s.",
  "Day 6, after lunch - Hips and legs, 5 min: seated marches x10 a leg; ankle circles x10 each way; stand, calf raises x10; sit, knee straighten, hold 10s each side.",
  "Day 7, 15:30 - Full reset, 5 min: favourite move each day, 30s each; finish: 6 slow breaths, in 4s out 6s.",
];

const text = lines.join("\n") + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (text.length < 1 || text.length > 1000) {
  throw new Error("desk-break plan must be 1-1000 characters");
}
writeFileSync(outDir + "/entry.txt", text, "utf8");
// Read the file back and verify the gate on the bytes actually written,
// not just on the string in memory.
const written = readFileSync(outDir + "/entry.txt", "utf8");
if (written.length < 1 || written.length > 1000) {
  throw new Error("written entry.txt must be 1-1000 characters");
}
