// L'ordre de la génération chez Netlify (1.24.8) : nos composants d'abord, puis la génération avec le seul nécessaire.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { describe, it } from 'node:test';

const netlifySettings = await readFile(new URL('../../netlify.toml', import.meta.url), 'utf8');
const assetsScript = await readFile(new URL('../../scripts/private-assets.mjs', import.meta.url), 'utf8');

describe('la génération chez Netlify', () => {
  it('copie nos composants, puis génère le site sans leur accès', () => {
    const [, command] = /^\s*command = "(.+)"$/m.exec(netlifySettings);
    assert.equal(command, 'npm run assets && env -u PRIVATE_ASSETS_TOKEN -u PORTFOLIO_ASSETS_TOKEN npm run build');
  });

  it('installe les paquets sans jouer leurs scripts', () => {
    assert.match(netlifySettings, /^\s*NPM_FLAGS = "--ignore-scripts"$/m);
  });

  it('installe les paquets sans poser leurs raccourcis de commande', () => {
    const [, buildEnvironment] = /^\[build\.environment\]\n([\s\S]*?)(?=^\[|(?![\s\S]))/m.exec(netlifySettings);
    assert.match(buildEnvironment, /^\s*NPM_CONFIG_BIN_LINKS = "false"$/m);
  });

  it('la copie de nos composants ne charge que des modules de Node', () => {
    const imported = [...assetsScript.matchAll(/(?:from|import)\s*\(?\s*'([^']+)'/g)].map(([, name]) => name);
    assert.ok(imported.length > 0);
    for (const name of imported) assert.match(name, /^node:/);
  });
});
