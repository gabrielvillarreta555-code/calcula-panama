// Arma el prototipo de Conecta Agro en UN solo archivo HTML, sin nada externo, para abrirlo en el teléfono
// (desde el archivo, sin internet) o mostrarlo como página privada. No publica nada.
// Uso: node agro/scripts/armar-prototipo.mjs  →  agro/prototipo/conecta-agro-prototipo.html
import { readFileSync, writeFileSync } from 'node:fs';

const leer = ruta => readFileSync(new URL(ruta, import.meta.url), 'utf8');
const lib = leer('../lib/agro.mjs').replace(/^export /gm, '');
const datos = JSON.parse(leer('../datos/ficticios.json'));
if (![...datos.productores, ...datos.ofertas, ...datos.solicitudes].every(x => x.ficticio === true)) {
  throw new Error('El prototipo solo se arma con datos marcados como ficticios.');
}
const app = leer('../prototipo/app.js');
const css = leer('../prototipo/estilos.css');
const script = `${lib}\nconst DATOS = ${JSON.stringify(datos)};\ndocument.getElementById('fecha-datos').textContent = DATOS.hoy;\n${app}`;
const html = leer('../prototipo/plantilla.html')
  .replace('/*ESTILOS*/', () => css)
  .replace('/*SCRIPT*/', () => script.replace(/<\/script/gi, '<\\/script'));
const salida = new URL('../prototipo/conecta-agro-prototipo.html', import.meta.url);
writeFileSync(salida, html);
console.log(`Prototipo armado: ${salida.pathname} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
