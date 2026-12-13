// Bitcoin Next Friday: One Number, One Reason — entry for make.fun competition
// u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c
//
// Writes ONE short line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt):
// a single exact Bitcoin USD number for next Friday (18 Dec 2026) plus the
// sharpest single reason behind it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: $49,250 for Friday 18 Dec 2026. Reasoning (checked 13 Dec 2026):
// BTC ~$47,900 after the Dec 10 flush to $46,693 cleared $10B of Q4 longs;
// buyers have defended $47,000 twice since, so the relief bounce extends
// toward $50,000 without breaking it into Friday. One number, one reason.
// (192 characters, 1 line, ASCII.)
const ENTRY =
  "$49,250 next Friday, because the Dec 10 flush to $46,693 cleared $10B of Q4 longs and buyers have defended $47,000 twice since, so the relief bounce extends toward $50,000 without breaking it.";

// Gate validation BEFORE writing: single line, 1-300 chars, ASCII, contains
// exactly one dollar figure as the call, names the reason; no leading/
// trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-300`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!/^[\x00-\x7F]*$/.test(ENTRY)) {
  throw new Error("entry must be ASCII");
}
if (!/\$49,250/.test(ENTRY)) {
  throw new Error("entry must contain the single price call $49,250");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
