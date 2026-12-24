// Anota o cierra una solicitud en el registro público src/data/solicitudes.json. Sin datos personales.
//   Nueva:   node scripts/registrar-solicitud.mjs --tipo retiro --ficha osm-node-123 --medio correo [--nota "..."]
//   Cerrar:  node scripts/registrar-solicitud.mjs --cerrar SOL-2026-001 --estado aplicada|rechazada [--nota "..."]
//   Revisar: node scripts/registrar-solicitud.mjs --cerrar SOL-2026-001 --estado en-revision
// Un retiro aplicado también añade la ficha a «retiradas» de publico.json, para que no vuelva al importar.
import { readFileSync, writeFileSync } from 'node:fs';
import { validarRegistro, siguienteId, resumenRegistro } from '../src/lib/registro-solicitudes.mjs';

const arg = n => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };
const rutaReg = new URL('../src/data/solicitudes.json', import.meta.url);
const rutaPub = new URL('../src/data/comercio/produccion/publico.json', import.meta.url);
const rutaEst = new URL('../src/data/comercio/produccion/establecimientos.json', import.meta.url);
const reg = JSON.parse(readFileSync(rutaReg, 'utf8'));
const pub = JSON.parse(readFileSync(rutaPub, 'utf8'));
const est = JSON.parse(readFileSync(rutaEst, 'utf8'));
const hoy = arg('--fecha') ?? new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);

if (arg('--cerrar')) {
  const s = reg.solicitudes.find(x => x.id === arg('--cerrar'));
  if (!s) { console.error(`No existe ${arg('--cerrar')}.`); process.exit(1); }
  s.estado = arg('--estado') ?? 'aplicada';
  if (s.estado === 'aplicada' || s.estado === 'rechazada') s.resuelta = hoy; else delete s.resuelta;
  if (arg('--nota')) s.nota = arg('--nota');
  if (s.tipo === 'retiro' && s.estado === 'aplicada') {
    pub.retiradas = [...new Set([...(pub.retiradas ?? []), s.ficha])];
    writeFileSync(rutaPub, JSON.stringify(pub, null, 2) + '\n');
    console.log(`✓ ${s.ficha} añadida a «retiradas»: deja de publicarse en el próximo despliegue.`);
  }
} else {
  const s = { id: siguienteId(reg, hoy.slice(0, 4)), recibida: hoy, ficha: arg('--ficha'), tipo: arg('--tipo'), medio: arg('--medio') ?? 'correo', estado: 'recibida' };
  if (arg('--nota')) s.nota = arg('--nota');
  reg.solicitudes.push(s);
  console.log(`✓ Anotada ${s.id}.`);
}

const fichas = new Set([...pub.fichas.map(f => f.id), ...est.map(e => e.id)]);
const errores = validarRegistro(reg, { fichas, retiradas: new Set(pub.retiradas ?? []), hoy });
if (errores.length) { console.error(`✗ El registro no es válido:\n- ${errores.join('\n- ')}`); process.exit(1); }
writeFileSync(rutaReg, JSON.stringify(reg, null, 2) + '\n');
const r = resumenRegistro(reg);
console.log(`Registro: ${r.total} solicitudes, ${r.abiertas} abiertas.`);
