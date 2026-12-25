const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

test('writes the chosen excuse as one newline-terminated line', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'late-to-work-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const outputDir = join(temp, 'nested', 'output');

  execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: outputDir },
  });

  const contents = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  assert.match(contents, /^[^\r\n]+\n$/);
  const line = contents.slice(0, -1);
  assert.ok(line.length <= 160);
  assert.equal(line, 'I got here at eight, but I held the door for the entire night shift.');
});
