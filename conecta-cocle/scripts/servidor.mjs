// Servidor estático mínimo que imita GitHub Pages en una subcarpeta (/conecta-cocle/).
// Uso: node scripts/servidor.mjs <carpeta> <puerto>
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const [carpeta = 'dist', puerto = '4400'] = process.argv.slice(2);
const base = process.env.BASE_PATH || '/conecta-cocle/';
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json', '.png': 'image/png' };

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://x');
  let ruta = decodeURIComponent(url.pathname);
  const enviar = async (archivo, codigo = 200) => {
    const cuerpo = await readFile(archivo);
    res.writeHead(codigo, { 'Content-Type': tipos[extname(archivo)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(cuerpo);
  };
  try {
    if (!ruta.startsWith(base)) throw new Error('fuera de la base');
    ruta = normalize(ruta.slice(base.length)).replace(/^(\.\.[/\\])+/, '');
    let archivo = join(carpeta, ruta);
    const info = await stat(archivo).catch(() => null);
    if (info?.isDirectory()) {
      if (!url.pathname.endsWith('/')) { res.writeHead(301, { Location: `${url.pathname}/${url.search}` }); res.end(); return; }
      archivo = join(archivo, 'index.html');
    }
    await enviar(archivo);
  } catch {
    try { await enviar(join(carpeta, '404.html'), 404); } catch { res.writeHead(404); res.end('404'); }
  }
}).listen(Number(puerto), '127.0.0.1', () => console.log(`Sirviendo ${carpeta} en http://127.0.0.1:${puerto}${base}`));
