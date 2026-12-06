// What Your Rice Cooker Has Been Waiting to Say — a make.fun entry.
// The rice cooker finally speaks: two decades of perfect rice,
// and the owner still lifts the lid to peek every single time.
// A tiny program that writes the line to
// $MAKEFUN_OUTPUT_DIR/entry.txt for the sealed scorer.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Twenty years I have steamed your rice perfectly, and you still lift my lid to peek — trust me just once, and let the steam finish its job.";
const MAX_CHARS = 140;

const text = LINE.trim();
if (text.length < 1 || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of 1-${MAX_CHARS} characters, got ${text.length}`);
}

const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} characters)`);
