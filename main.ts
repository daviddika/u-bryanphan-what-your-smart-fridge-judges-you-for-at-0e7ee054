// Smart-fridge group-chat line, written to /output/entry.txt.
// One sentence, 127 characters: the premise (fourth visit, 2 AM) lands
// in the first five words, the untouched cheese in the cold glow is the
// relatable detail, and the turn waits for the final phrase, where the
// fridge rebrands itself as an emotional support night-light: the
// visitor never wanted food, only the glow and a moment to think.
// Deterministic, standard library only, no network, no trailing newline.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Fourth visit at 2 AM, cheese still untouched in my cold glow: ' +
  "I'm not a fridge anymore, I'm your emotional support night-light.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`line is ${line.length} characters, outside 1-180`);
}
if (!line.includes('Fourth') || !line.includes('2 AM')) {
  throw new Error('line lost the fourth-visit-at-2-AM premise');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
