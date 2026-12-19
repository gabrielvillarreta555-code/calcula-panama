// Uso: node scripts/validar-datos.mjs [produccion|prueba]
// Revisa src/data/negocios.json (producción) o negocios-prueba.json con las reglas de src/lib/validacion.mjs.
import { readFileSync } from 'node:fs';
import { validarNegocios } from '../src/lib/validacion.mjs';
import { validarComercio } from '../src/lib/comercio.mjs';

const leer = r => JSON.parse(readFileSync(new URL(`../src/data/${r}`, import.meta.url), 'utf8'));
const modos = process.argv[2] ? [process.argv[2]] : ['produccion', 'prueba'];
let fallos = 0;
for (const modo of modos) {
  const negocios = leer(modo === 'prueba' ? 'negocios-prueba.json' : 'negocios.json');
  const errores = validarNegocios(negocios, { modo, categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores });
  const c = modo === 'prueba' ? 'prueba' : 'produccion';
  const comercio = {
    catalogo: leer('comercio/catalogo.json'), rubros: leer('comercio/rubros.json'),
    lugares: leer(`comercio/${c}/lugares.json`), establecimientos: leer(`comercio/${c}/establecimientos.json`),
    ofertas: leer(`comercio/${c}/ofertas.json`), fuentes: leer(`comercio/${c}/fuentes.json`),
    negocios, categorias: leer('categorias.json'), sectores: leer('sectores.json').sectores
  };
  errores.push(...validarComercio(comercio, { modo }));
  if (errores.length) { fallos += errores.length; console.error(`✗ ${modo}: ${errores.length} error(es)\n- ${errores.join('\n- ')}`); }
  else console.log(`✓ ${modo}: ${negocios.length} negocio(s) registrados, ${comercio.establecimientos.length} referencias, ${comercio.lugares.length} lugares, ${comercio.ofertas.length} ofertas, ${comercio.fuentes.length} fuentes y ${comercio.catalogo.length} productos en el catálogo`);
}
process.exit(fallos ? 1 : 0);
