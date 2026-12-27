import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('both installable manifests declare the same pet data for backup discovery', async () => {
  const root = JSON.parse(await readFile(new URL('../../../package.json', import.meta.url), 'utf8'));
  const plugin = JSON.parse(await readFile(new URL('../../package.json', import.meta.url), 'utf8'));
  assert.equal(root.dsh.dataDirsVersion, 2);
  assert.equal(plugin.dsh.dataDirsVersion, 2);
  assert.deepEqual(root.dsh.dataDirs, plugin.dsh.dataDirs);
  const [dir] = root.dsh.dataDirs;
  assert.equal(root.dsh.dataDirs.length, 1);
  assert.equal(dir.root, 'dshHome');
  assert.equal(dir.path, 'dsh-pet');
  assert.deepEqual(dir.env, ['DSH_PET_DATA_DIR']);
  assert.equal(dir.allowOutsideHome, true);
  assert.equal(dir.role, 'config');
  assert.deepEqual(dir.exclude, ['logs.txt', '*.tmp*', 'voice-cache']);
});
