import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const index = readFileSync('index.md', 'utf8'), lines = index.split('\n').filter(l => l.startsWith('- '));

test('every line has a complaint, a name and a file', () => {
  assert.ok(lines.length > 150);
  for (const l of lines) assert.match(l, /^- .+ → .+ → [a-z]+\/\d+-[a-z0-9-]+\.md$/);
});
test('files named in SKILL.md are in the index', () => {
  for (const [, file] of readFileSync('SKILL.md', 'utf8').matchAll(/`((?:sections|guide)\/\d[^`]*\.md)`/g)) assert.ok(index.includes(file), file);
});
test('one real address answers', async () => {
  const base = index.match(/https:\/\/raw[^`]+/)[0], file = lines[0].split(' → ').at(-1);
  assert.equal((await fetch(base + file)).status, 200);
});
