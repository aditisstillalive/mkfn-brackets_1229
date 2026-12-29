// make.fun bounty "First to pass: balanced brackets" — entrypoint (main.ts).
//
// For each line of the mounted input file, writes "true" when the line's brackets
// are balanced and properly nested, "false" otherwise. Only (), [], {} are
// brackets; every other character is ignored. One output line per input line,
// in the same order. Run as: node main.ts  (MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR
// default to /input and /output; the grader mounts one case per run).
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Expected closer for each opener, so a closer matches the most recent opener.
const MATCHES = { 40: 41, 91: 93, 123: 125 }; // ( -> ), [ -> ], { -> }
const IS_CLOSER = { 41: 1, 93: 1, 125: 1 };

/** True when `line`'s brackets are balanced and properly nested.
 *
 * `stack` is reused across lines so a long run of short lines allocates once. */
function balanced(line: string, stack: number[]): boolean {
  const n = line.length;
  stack.length = 0;
  let top = 0;
  for (let i = 0; i < n; i++) {
    const c = line.charCodeAt(i);
    const want = MATCHES[c];
    if (want !== undefined) {
      stack[top++] = want;
    } else if (IS_CLOSER[c]) {
      if (top === 0 || stack[--top] !== c) return false;
    }
  }
  return top === 0;
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const names = readdirSync(INPUT_DIR);
  for (const name of names) {
    if (!name.endsWith('.in')) continue;
    const id = name.slice(0, -3);
    const text = readFileSync(join(INPUT_DIR, name), 'utf8');
    const lines = text.split('\n');
    // A trailing newline ends the last line; it is not an extra empty line.
    if (lines.length > 0 && lines[lines.length - 1] === '') lines.pop();
    const stack: number[] = [];
    const out: string[] = new Array(lines.length);
    for (let i = 0; i < lines.length; i++) out[i] = balanced(lines[i], stack) ? 'true' : 'false';
    writeFileSync(join(OUTPUT_DIR, `${id}.out`), out.length ? out.join('\n') + '\n' : '', 'utf8');
  }
}

main();
