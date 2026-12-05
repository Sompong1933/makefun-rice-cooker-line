// main.ts — writes the rice cooker's line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Entry for make.fun bounty "What Your Rice Cooker Has Been Waiting to Say"
// (u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143).
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Eleven years you measured the water with your finger and blamed me for the mush — the receipts are stuck to my heating plate.";

// The house gate: entry.txt must be UTF-8 text of 1 to 140 characters,
// one line, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${chars}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (!/\S/.test(LINE)) {
  throw new Error("entry line must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm exactly the line was written, nothing else.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`Wrote ${outPath} (${chars} characters).`);
console.log(`Line: ${LINE}`);
