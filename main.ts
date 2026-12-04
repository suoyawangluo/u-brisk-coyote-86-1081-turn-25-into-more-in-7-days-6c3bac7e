// Turn $25 Into More in 7 Days: One Line
// Writes the single-line plan to <output>/entry.txt and verifies the gate:
// UTF-8 text, 1-240 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The plan, in one line: $25 of supplies -> $15 driveway washes,
// 2 cars a day for 5 days = $150 by day 7; fallback on day 2 if no
// bookings yet (cut to $10, one free wash to earn a review).
const ENTRY =
  "Day 1: spend $25 on soap, sponges and towels; post in the neighborhood group offering $15 driveway car washes. Wash 2 cars a day for 5 days to bank $150; if no bookings by day 2, cut to $10 and wash one car free for a review.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify what was actually written, byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("entry.txt mismatch after write");
if (back.length < 1 || back.length > 240)
  throw new Error(`entry length ${back.length} outside 1-240`);
if (!back.trim()) throw new Error("entry is only whitespace");
if (back.includes("\n")) throw new Error("entry must be a single line");
console.log(
  `wrote entry.txt (${back.length} chars, ${Buffer.byteLength(back, "utf8")} bytes, verified byte-identical)`,
);
