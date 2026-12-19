// Uso: node scripts/validar-datos.mjs [produccion|prueba]
// Revisa src/data/negocios.json (producción) o negocios-prueba.json con las reglas de src/lib/validacion.mjs.
import { readFileSync } from 'node:fs';
import { validarNegocios } from '../src/lib/validacion.mjs';

const leer = r => JSON.parse(readFileSync(new URL(`../src/data/${r}`, import.meta.url), 'utf8'));
const modos = process.argv[2] ? [process.argv[2]] : ['produccion', 'prueba'];
let fallos = 0;
for (const modo of modos) {
  const negocios = leer(modo === 'prueba' ? 'negocios-prueba.json' : 'negocios.json');
  const errores = validarNegocios(negocios, { modo, categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores });
  if (errores.length) { fallos += errores.length; console.error(`✗ ${modo}: ${errores.length} error(es)\n- ${errores.join('\n- ')}`); }
  else console.log(`✓ ${modo}: ${negocios.length} negocio(s) válidos`);
}
process.exit(fallos ? 1 : 0);
