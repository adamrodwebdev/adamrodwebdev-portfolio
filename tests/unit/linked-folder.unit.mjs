// Les scripts lancés par leur adresse à travers un dossier lié (jonction ou lien symbolique) : ils font leur travail,
// au lieu de finir en silence avec le code 0. Sans navigateur ni dist/ (node --test).
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { mkdtemp, rmdir, symlink, unlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const runNode = (...args) => promisify(execFile)(process.execPath, args, { timeout: 60_000 });

describe('les scripts, à travers un dossier lié', () => {
  let linkHolder;
  let linkedSite;
  before(async () => {
    linkHolder = await mkdtemp(join(tmpdir(), 'portfolio-lien-'));
    linkedSite = join(linkHolder, 'site');
    await symlink(ROOT, linkedSite, 'junction');
  });
  // Le lien seul est retiré, jamais par un effacement récursif : il mène au vrai dossier
  after(async () => {
    await unlink(linkedSite);
    await rmdir(linkHolder);
  });

  it('la copie de nos composants rend son compte', async () => {
    const { stdout } = await runNode(join(linkedSite, 'scripts', 'private-assets.mjs'));
    assert.match(stdout, /^✔ composants privés : \d+ fichier/);
  });

  it('le serveur d’aperçu démarre', { timeout: 60_000 }, async () => {
    const serverProcess = spawn(process.execPath, [join(linkedSite, 'scripts', 'serve.mjs')], { env: { ...process.env, PORT: '0' } });
    const ended = new Promise((resolve) => { serverProcess.once('exit', resolve); });
    const firstLine = await Promise.race([
      new Promise((resolve) => { serverProcess.stdout.once('data', (bytes) => resolve(String(bytes))); }),
      ended.then((code) => `fini seul, code ${code}`),
    ]);
    serverProcess.kill();
    await ended;
    assert.match(firstLine, /^dist\/ servi sur http:\/\/127\.0\.0\.1:\d+/);
  });
});
