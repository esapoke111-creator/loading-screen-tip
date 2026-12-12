import { mkdirSync, writeFileSync } from 'node:fs';

const line =
  "Tip: Nobody knows what they're doing. The adults are just taller children with rent due and a favourite burner on the stove.";

const words = line.trim().split(/\s+/).length;
if (line.trim().length === 0 || [...line].length > 160 || words > 25) {
  throw new Error(`tip must be 1-160 characters and at most 25 words, got ${[...line].length} chars / ${words} words`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line + '\n');
