// Les mentions légales nomment tout ce que le site garde dans le navigateur (1.24.8) : une clé ajoutée au code sans
// y être annoncée fait échouer ce test.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const LEGAL_NOTICES = ['mentions-legales.html', 'en/legal-notice.html'];
const STORAGE_KEY = /'(arwd-[a-z0-9-]+)'/g;

const siteFiles = execFileSync('git', ['-C', ROOT, 'ls-files', '--', '*.html', 'js/*.js', 'scripts/*.mjs'], { encoding: 'utf8' })
  .trim().split('\n');
const siteTexts = await Promise.all(siteFiles.map((path) => readFile(new URL(`../../${path}`, import.meta.url), 'utf8')));
const storageKeys = new Set(siteTexts.flatMap((text) => [...text.matchAll(STORAGE_KEY)].map(([, key]) => key)));

describe('les mentions légales', () => {
  it('le code garde bien le thème et le repère des polices', () => {
    assert.deepEqual([...storageKeys].sort(), ['arwd-fonts', 'arwd-theme']);
  });

  for (const path of LEGAL_NOTICES) {
    it(`${path} nomme chaque clé gardée dans le navigateur`, async () => {
      const visibleText = (await readFile(new URL(`../../${path}`, import.meta.url), 'utf8')).replace(/<script[\s\S]*?<\/script>/g, '');
      for (const key of storageKeys) assert.ok(visibleText.includes(key), key);
    });
  }
});
