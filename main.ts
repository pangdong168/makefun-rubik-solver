// SPDX-License-Identifier: GPL-3.0-or-later
// Deterministic file driver for Shuang Chen's min2phase.js (NOTICE).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const min2phase = require('./min2phase.cjs');
const input = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
min2phase.initFull();
for (const id of readdirSync(input).sort()) {
  const facelets = readFileSync(join(input, id, 'cube.txt'), 'utf8').trim();
  const search = new min2phase.Search();
  const answer = search.solution(facelets, 21, 50000, 20000, 0);
  if (typeof answer !== 'string' || /^Error/.test(answer)) throw new Error('Solver failed on ' + id);
  const moves = answer.trim().split(/\s+/).filter(Boolean);
  if (!moves.every(move => /^[URFDLB](2|')?$/.test(move))) throw new Error('Invalid move on ' + id);
  mkdirSync(join(output, id), {recursive:true});
  writeFileSync(join(output, id, 'solution.txt'), moves.join(' ')+'\n');
}
