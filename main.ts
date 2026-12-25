const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'I held the door for one guy and out came the whole night shift.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry + '\n');
