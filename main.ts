const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'I got here at eight, but I held the door for the entire night shift.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n');
