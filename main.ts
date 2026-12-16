import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));

// latin1 maps each byte to one code point, so non-ASCII bytes pass through
// unchanged and the ASCII-only patterns see exactly the same text. Guards
// (includes checks before each pass) measured slower on the practice log,
// where every trigger is present, so the three passes run unconditionally
// in the brief's order: keys, then emails, then cards.
const raw = readFileSync(inDir + '/' + name, 'latin1');
const text = raw
  .replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', text, 'latin1');
