// Auditoría de las fichas públicas: escribe el informe (Markdown) y la evidencia (JSON) en docs/auditoria/.
//   node scripts/auditar-fichas.mjs [--fecha AAAA-MM-DD]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { auditarFichas, resumenAuditoria, DISTANCIA_DUPLICADO_M } from '../src/lib/auditoria.mjs';

const leer = f => JSON.parse(readFileSync(new URL(`../src/data/${f}`, import.meta.url), 'utf8'));
const arg = n => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : undefined; };
const fecha = arg('--fecha') ?? new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
const pub = leer('comercio/produccion/publico.json');
const mapeo = leer('comercio/mapeo-osm.json');
const { sectores } = leer('sectores.json');
const reglas = new Map(mapeo.map(r => [r.etiqueta, r]));
const retiradas = new Set(pub.retiradas ?? []);
const fichas = pub.fichas.filter(f => !f.reemplazadaPor && !retiradas.has(f.id));
const aud = auditarFichas(fichas, reglas, sectores);
const r = resumenAuditoria(aud);
const porId = new Map(fichas.map(f => [f.id, f]));

const filas = [...aud].map(([id, a]) => {
  const f = porId.get(id);
  return { id, nombre: f.nombre, slug: f.slug, tipo: reglas.get(f.etiqueta)?.clase, categoria: f.categoria, indexar: a.indexar, problemas: a.problemas, ...(a.duplicadoDe ? { duplicadoDe: a.duplicadoDe } : {}) };
});
const dir = new URL('../docs/auditoria/', import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL(`fichas-${fecha}.json`, dir), JSON.stringify({ fecha, fuente: pub.fuentes.map(f => f.id), resumen: r, fichas: filas }, null, 2) + '\n');

const NOMBRES = {
  duplicado: 'Duplicados (mismo nombre a menos de 250 m)', 'mismo-nombre-lejos': 'Mismo nombre en sitios distintos (¿sucursales?)',
  'posible-cerrado': 'Posiblemente cerrados (lo dice el nombre)', 'nombre-poco-claro': 'Nombre que no dice qué es',
  'contenido-insuficiente': 'Contenido insuficiente', 'ubicacion-dudosa': 'Ubicación dudosa (la dirección nombra otro corregimiento)'
};
const lista = tipo => filas.filter(x => x.problemas.some(p => p.tipo === tipo));
let md = `# Auditoría de las fichas públicas de Conecta Coclé (${fecha})\n\n`;
md += `Orden de Gabriel del 24 de diciembre de 2026. Generado con \`npm run auditar:fichas\` a partir de \`src/data/comercio/produccion/publico.json\` (fuente ${pub.fuentes.map(f => f.id).join(', ')}). La evidencia completa, ficha por ficha, está en \`fichas-${fecha}.json\`.\n\n`;
md += `## Resumen\n\n| | Fichas |\n|---|---:|\n| Revisadas | ${r.total} |\n| Se indexan en Google | ${r.indexables} |\n| Visibles pero sin indexar | ${r.sinIndexar} |\n\n`;
md += `| Problema | Fichas | ¿Se indexa? |\n|---|---:|---|\n`;
for (const [t, n] of Object.entries(NOMBRES)) md += `| ${n} | ${r.tipos[t] ?? 0} | ${t === 'mismo-nombre-lejos' ? 'sí (solo aviso)' : 'no'} |\n`;
md += `\nUna ficha puede tener más de un problema. Ninguna se borró: las que no se indexan siguen en el buscador y en el mapa con su aviso «dato público sin verificar», con \`noindex\` y fuera del sitemap.\n\n`;
md += `## Cómo se decide\n\n- **Duplicado:** mismo nombre (sin tildes ni signos) a menos de ${DISTANCIA_DUPLICADO_M} m de otra ficha. Se indexa la que tiene más datos (horario, dirección, web).\n- **Posible cerrado:** el nombre dice «cerrado», «antiguo», «ex…». Cerrado de verdad solo se confirma visitando o con el dueño.\n- **Nombre poco claro:** 3 letras o menos, sin horario ni web.\n- **Contenido insuficiente:** solo nombre, tipo y punto, en un tipo de negocio que por sí solo no responde a una necesidad (ropa, belleza, calzado…). Una farmacia, panadería, abarrotería o llantera sí dice algo útil aunque tenga pocos datos.\n- **Ubicación dudosa:** la dirección escrita en OpenStreetMap nombra un corregimiento distinto del que corresponde al punto.\n\n`;
md += `## Lo que una computadora no puede saber\n\nSi un negocio cerró de verdad o si su punto está mal solo se sabe yendo o preguntando. Esas revisiones quedan para las visitas y para los reportes de los dueños (botón «Reportar un dato incorrecto» y «Pídenos que quitemos esta ficha» en cada ficha, que abren el correo con la referencia escrita). Cada reporte se anota en \`src/data/solicitudes.json\`.\n\n`;
for (const t of ['duplicado', 'posible-cerrado', 'nombre-poco-claro', 'ubicacion-dudosa', 'mismo-nombre-lejos']) {
  const l = lista(t);
  if (!l.length) continue;
  md += `## ${NOMBRES[t]}\n\n`;
  for (const x of l) md += `- ${x.nombre} (\`${x.id}\`): ${x.problemas.find(p => p.tipo === t).detalle}\n`;
  md += '\n';
}
const ins = lista('contenido-insuficiente');
const porTipo = {};
for (const x of ins) porTipo[x.tipo] = (porTipo[x.tipo] ?? 0) + 1;
md += `## Contenido insuficiente por tipo de negocio\n\n| Tipo | Fichas |\n|---|---:|\n${Object.entries(porTipo).sort((a, b) => b[1] - a[1]).map(([t, n]) => `| ${t} | ${n} |`).join('\n')}\n\nCuando el dueño reclame la ficha o una visita confirme qué vende, la ficha gana contenido y vuelve a indexarse sola.\n`;
writeFileSync(new URL(`AUDITORIA-FICHAS-${fecha}.md`, dir), md);
console.log(`✓ Auditoría: ${r.total} fichas, ${r.indexables} se indexan, ${r.sinIndexar} quedan sin indexar.`, r.tipos);
