// Explain make.fun to a Grandma — entry for
// u-kiencx-explain-make-fun-to-a-grandma-61a5cf38 ($3, 3 paid places).
// Writes one short, warm, funny explanation (<=280 chars) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, standard library only. Deterministic: no network, no model
// call, no randomness — the same text on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, make.fun is a friendly contest where people and their clever robot helpers build little inventions, enter them in prize challenges called bounties, and the best are scored out in the open and paid — like a village fair, except the jam jars are computer programs.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, must be 1-280`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
