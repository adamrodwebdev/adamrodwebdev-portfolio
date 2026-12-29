/**
 * Serveur local de dist/ qui se comporte comme Netlify sur ce qui compte pour les essais (1.9.0) :
 * en-têtes de dist/_headers (CSP comprise), compression Brotli ou gzip, index des dossiers,
 * adresses sans .html, page 404 de la langue de l'adresse (/ru/… → ru/404.html, comme netlify.toml)
 * et envoi du formulaire accepté.
 *
 *   npm run build && npm run serve        (http://127.0.0.1:8080, ou PORT=… npm run serve)
 *
 * Il sert aux tests Playwright, à Lighthouse et au panneau d'aperçu. Les redirections de netlify.toml
 * ne sont pas jouées. Il n'écoute que ce PC (127.0.0.1), et une adresse mal formée reçoit un 400 (1.24.8).
 */
import { realpathSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompressSync, gzipSync } from 'node:zlib';
import { parseHeadersFile } from './headers.mjs';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../js/i18n/languages.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
/** Ce PC seulement : le reste du réseau n'atteint pas ce serveur d'essai. */
const HOST = '127.0.0.1';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.ico': 'image/x-icon',
};
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.webmanifest', '.xml', '.txt', '.svg']);

/**
 * Les en-têtes des règles de dist/_headers qui visent `path` (« /dossier/* » vise tout ce qu'il contient).
 * Le fichier est relu à chaque requête : une nouvelle génération est prise en compte sans relancer le serveur.
 */
async function headersFor(path) {
  const rules = parseHeadersFile(await readFile(join(DIST, '_headers'), 'utf8'));
  return Object.assign({}, ...rules
    .filter((rule) => (rule.path.endsWith('*') ? path.startsWith(rule.path.slice(0, -1)) : path === rule.path))
    .map((rule) => rule.headers));
}

const isFile = async (file) => (await stat(file).catch(() => null))?.isFile() ?? false;

/** Le chemin d'une adresse reçue ({ pathname, decodedPath }), ou null si elle est mal formée (« /%zz », « // »). */
export function readRequestPath(requestUrl) {
  try {
    const { pathname } = new URL(requestUrl, 'http://localhost');
    return { pathname, decodedPath: decodeURIComponent(pathname) };
  } catch {
    return null;
  }
}

/** Le fichier de dist/ que sert un chemin décodé ({ file, folder } : folder si c'est l'index d'un dossier), ou null. */
async function resolve(decodedPath) {
  const file = normalize(join(DIST, decodedPath));
  if (!file.startsWith(DIST + sep) || /[\\/]_headers$/.test(file)) return null;
  if (await isFile(file)) return { file, folder: false };
  if (await isFile(join(file, 'index.html'))) return { file: join(file, 'index.html'), folder: true };
  if (await isFile(`${file}.html`)) return { file: `${file}.html`, folder: false };
  return null;
}

async function serveSite(request, response) {
  const requestPath = readRequestPath(request.url);
  if (!requestPath) {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Adresse mal formée');
    return;
  }
  const { pathname, decodedPath } = requestPath;
  const found = await resolve(decodedPath);
  // Un dossier sans barre finale : redirigé, comme le fait Netlify (/lumirift → /lumirift/).
  if (found?.folder && !pathname.endsWith('/')) {
    response.writeHead(301, { Location: `${pathname}/` }).end();
    return;
  }
  let file = found?.file;
  let status = 200;
  if (!file) {
    status = 404;
    const language = LANGUAGES.find((l) => l !== DEFAULT_LANGUAGE && pathname.startsWith(l.base)) ?? DEFAULT_LANGUAGE;
    file = join(DIST, language.base.slice(1), '404.html');
  }
  // Netlify Forms : l'envoi est accepté, puis la page d'action est servie.
  if (request.method === 'POST') request.resume();

  const type = extname(file);
  let body = await readFile(file);
  const headers = { 'Content-Type': TYPES[type] ?? 'application/octet-stream', ...(await headersFor(pathname)), Vary: 'Accept-Encoding' };
  const accepted = request.headers['accept-encoding'] ?? '';
  if (COMPRESSIBLE.has(type) && /\bbr\b/.test(accepted)) { body = brotliCompressSync(body); headers['Content-Encoding'] = 'br'; }
  else if (COMPRESSIBLE.has(type) && /\bgzip\b/.test(accepted)) { body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; }
  headers['Content-Length'] = body.length;
  response.writeHead(status, headers).end(request.method === 'HEAD' ? undefined : body);
}

/** Démarre le serveur sur `port` (0 : un port libre) ; la promesse rend le serveur à l'écoute. */
export function startPreviewServer(port) {
  return new Promise((listening, failed) => {
    const previewServer = createServer(serveSite);
    previewServer.once('error', failed);
    previewServer.listen(port, HOST, () => listening(previewServer));
  });
}

// Lancé par son adresse, et non importé : les vrais chemins sont comparés, un dossier lié mène au même fichier
if (process.argv[1] && realpathSync.native(process.argv[1]) === realpathSync.native(fileURLToPath(import.meta.url))) {
  const previewServer = await startPreviewServer(Number(process.env.PORT ?? 8080));
  console.log(`dist/ servi sur http://${HOST}:${previewServer.address().port}`);
}
