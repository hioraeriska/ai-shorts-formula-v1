// Best AI Shorts Formula — Lock Hook, Caption & Retention
// Writes the 278-char formula to /output/entry.txt (gate: 1-280 chars).
// H = hook lock (first 2s), C = caption lock, R = retention lock (beat map
// applied to "I Let My AI Farm a Testnet While I Slept"), T = tool chain,
// Srs = how the three locks carry across the series.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "H:0-2s alarm 06:00,'My AI farmed while I slept',loop 'bal moved,1 trade failed.' " +
  "C:word-by-word Anton bold,yellow $/#=stakes,low-ctr. " +
  "R:0-2 hook,2-7 alarm/bal,7-17 02:00/03:30/05:00,17-23 fail,23-30 bal+'Recovered? Tmrw.' RH7,17. " +
  "T:11Labs 1x,CapCut,9:16/30fps. Srs:same 3 locks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-check (stdout only, never touches the output dir beyond the write):
const n = [...ENTRY].length;
if (n < 1 || n > 280) {
  console.error(`entry length ${n} outside gate 1-280`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${n} chars)`);
