// release-notes-real-life: one brutally honest changelog line, 160
// characters at most, for an everyday habit / minor life bug. Entry for
// make.fun's "Release Notes From Real Life" bounty
// (u-mgwals-release-notes-from-real-life-d5b2f040).
//
// The program writes the single line to /output/entry.txt (the path in
// MAKEFUN_OUTPUT_DIR, falling back to /output). The gate wants UTF-8 text
// of 1 to 160 characters, a single line, not only white space.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// then read out/entry.txt.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself: a chair that quietly became a wardrobe. Flat, factual,
// unflattering release-note voice; the concrete numbers (14 shirts, zero
// people) make the joke fit this habit and no other, and the funniest
// phrase — seats zero people — lands last.
const LINE =
  'v1.2.0: Fixed the chair that quietly became a wardrobe. It now holds 14 shirts and seats zero people.';

const MIN_CHARS = 1;
const MAX_CHARS = 160;
const OUTPUT_NAME = 'entry.txt';

function validateLine(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('line must be a single line');
  }
  if (!line.trim()) {
    throw new Error('line must not be only whitespace');
  }
}

function writeEntry(line: string, outDir: string): void {
  validateLine(line);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUTPUT_NAME), line, 'utf-8');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
console.log(`release-notes: writing one line (${LINE.length} chars) to ${outDir}/${OUTPUT_NAME}.`);
writeEntry(LINE, outDir);
console.log('release-notes: done.');
