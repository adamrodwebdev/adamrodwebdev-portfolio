// Tests unitaires du serveur d'aperçu (1.24.8), sans navigateur ni dist/ (node --test) : une adresse mal formée
// est refusée avant toute lecture de fichier.
import assert from 'node:assert/strict';
import { request } from 'node:http';
import { after, before, describe, it } from 'node:test';
import { readRequestPath, startPreviewServer } from '../../scripts/serve.mjs';

const MALFORMED_ADDRESSES = ['/%zz', '/%', '/%E0%A4%A', '//'];

describe('le serveur d’aperçu', () => {
  let previewServer;
  before(async () => { previewServer = await startPreviewServer(0); });
  after(() => previewServer.close());

  /** Le statut rendu pour une adresse envoyée telle quelle (fetch la corrigerait ou la refuserait). */
  const statusOf = (path) => new Promise((answered, failed) => {
    const { address, port } = previewServer.address();
    request({ host: address, port, path, agent: false }, (response) => {
      response.resume();
      answered(response.statusCode);
    }).on('error', failed).end();
  });

  it('n’écoute que ce PC', () => {
    assert.equal(previewServer.address().address, '127.0.0.1');
  });

  it('répond 400 à chaque adresse mal formée, et reste debout', async () => {
    for (const path of MALFORMED_ADDRESSES) assert.equal(await statusOf(path), 400, path);
    assert.equal(previewServer.listening, true);
  });

  it('lit une adresse correcte, accents et paramètres compris', () => {
    assert.deepEqual(readRequestPath('/en/?a=1'), { pathname: '/en/', decodedPath: '/en/' });
    assert.equal(readRequestPath('/%C3%A9t%C3%A9').decodedPath, '/été');
  });
});
