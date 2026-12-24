import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { validarNegocios } from './src/lib/validacion.mjs';
import { validarComercio, planPublicacion, rutaProducto } from './src/lib/comercio.mjs';
import { validarPublico } from './src/lib/publico.mjs';
import { auditarFichas } from './src/lib/auditoria.mjs';
import { validarRegistro } from './src/lib/registro-solicitudes.mjs';

// Conecta Coclé (BLS-CC-001). Sitio 100 % estático, compatible con GitHub Pages.
//
// Variables de compilación (todas opcionales):
//   DATOS=prueba            usa src/data/negocios-prueba.json (negocios ficticios), marca todo como «no indexar»
//                           y muestra un aviso en cada página. Sin DATOS se usa src/data/negocios.json (producción).
//   SITE_URL / BASE_PATH    dónde se publica. Por defecto, GitHub Pages de un repositorio «conecta-cocle».
//   FORM_REGISTRO_URL       formulario externo (gratis) para pedir el registro de un negocio.
//   FORM_REPORTE_URL        formulario externo para reportar información incorrecta; admite {id}, {nombre} y {url}.
//   WHATSAPP_CONTACTO       número de WhatsApp de Conecta Coclé (507…) como alternativa al formulario de reporte.
//   CORREO_CONTACTO         correo para solicitudes de privacidad (derechos ARCO).
//   FORM_RECLAMAR_URL       formulario externo para que un negocio reclame o corrija su ficha pública; admite {id}, {nombre} y {url}.
const modo = process.env.DATOS === 'prueba' ? 'prueba' : 'produccion';
const leer = ruta => JSON.parse(readFileSync(new URL(ruta, import.meta.url), 'utf8'));
const categorias = leer('./src/data/categorias.json');
const { sectores } = leer('./src/data/sectores.json');
const negocios = leer(modo === 'prueba' ? './src/data/negocios-prueba.json' : './src/data/negocios.json');

const errores = validarNegocios(negocios, { modo, categorias, sectores });
if (errores.length) {
  throw new Error(`Conecta Coclé: la base de datos (${modo}) tiene ${errores.length} error(es):\n- ${errores.join('\n- ')}`);
}

// Datos comerciales 0.3 (BLS-CC-003). Los de prueba viven en otra carpeta y nunca se leen en producción.
const carpeta = modo === 'prueba' ? 'prueba' : 'produccion';
const comercio = {
  catalogo: leer('./src/data/comercio/catalogo.json'),
  rubros: leer('./src/data/comercio/rubros.json'),
  lugares: leer(`./src/data/comercio/${carpeta}/lugares.json`),
  establecimientos: leer(`./src/data/comercio/${carpeta}/establecimientos.json`),
  ofertas: leer(`./src/data/comercio/${carpeta}/ofertas.json`),
  fuentes: leer(`./src/data/comercio/${carpeta}/fuentes.json`),
  negocios, categorias, sectores
};
const hoyPanama = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
const erroresComercio = validarComercio(comercio, { modo, hoy: hoyPanama });
if (erroresComercio.length) {
  throw new Error(`Conecta Coclé: los datos comerciales (${modo}) tienen ${erroresComercio.length} error(es):\n- ${erroresComercio.join('\n- ')}`);
}

// Datos públicos 0.4 (OpenStreetMap y precios oficiales): sin verificar, con fuente, fecha y licencia.
const publico = leer(`./src/data/comercio/${carpeta}/publico.json`);
const erroresPublico = validarPublico(publico, {
  modo, hoy: hoyPanama, mapeo: leer('./src/data/comercio/mapeo-osm.json'), catalogo: comercio.catalogo, categorias, sectores,
  idsEstablecimientos: new Set([...negocios.map(n => n.id), ...comercio.establecimientos.map(e => e.id)])
});
if (erroresPublico.length) {
  throw new Error(`Conecta Coclé: los datos públicos (${modo}) tienen ${erroresPublico.length} error(es):\n- ${erroresPublico.join('\n- ')}`);
}

// Registro público de solicitudes de corrección y retiro: sin datos personales y coherente con «retiradas».
if (modo === 'produccion') {
  const erroresRegistro = validarRegistro(leer('./src/data/solicitudes.json'), {
    fichas: new Set([...publico.fichas.map(f => f.id), ...comercio.establecimientos.map(e => e.id)]),
    retiradas: new Set(publico.retiradas ?? []), hoy: hoyPanama
  });
  if (erroresRegistro.length) throw new Error(`Conecta Coclé: el registro de solicitudes tiene ${erroresRegistro.length} error(es):\n- ${erroresRegistro.join('\n- ')}`);
}

// Páginas por necesidad que existen pero aún no tienen información suficiente: noindex y fuera del sitemap.
const plan = planPublicacion(comercio, hoyPanama);
const noIndexables = new Set();
for (const p of comercio.catalogo) { const e = plan.productos.get(p.id); if (e.generar && !e.indexar) noIndexables.add('/' + rutaProducto(p)); }
if (plan.mayoristas.generar && !plan.mayoristas.indexar) noIndexables.add('/penonome/mayoristas/');
for (const l of comercio.lugares) { const e = plan.mercados.get(l.id); if (e?.generar && !e.indexar) noIndexables.add(`/penonome/mercados/${l.slug}/`); }
if (plan.hayMercados && !plan.mercadosIndexar) noIndexables.add('/penonome/mercados/');
// Fichas públicas que la auditoría marca sin información útil: visibles, pero noindex y fuera del sitemap.
{
  const retiradas = new Set(publico.retiradas ?? []);
  const visibles = publico.fichas.filter(f => !f.reemplazadaPor && !retiradas.has(f.id));
  const reglas = new Map(leer('./src/data/comercio/mapeo-osm.json').map(r => [r.etiqueta, r]));
  const aud = auditarFichas(visibles, reglas, sectores);
  for (const f of visibles) if (!aud.get(f.id).indexar) noIndexables.add(`/lugares/${f.slug}/`);
}

const site = process.env.SITE_URL || 'https://gabrielvillarreta555-code.github.io/';
const base = process.env.BASE_PATH || '/conecta-cocle/';
const whatsappContacto = process.env.WHATSAPP_CONTACTO || '';
if (whatsappContacto && !/^5076\d{7}$/.test(whatsappContacto)) {
  throw new Error('WHATSAPP_CONTACTO debe ser 507 seguido de un celular de 8 dígitos.');
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  outDir: process.env.OUT_DIR || './dist',
  build: { format: 'directory' },
  integrations: modo === 'prueba' ? [] : [sitemap({ filter: pagina => {
    const ruta = new URL(pagina).pathname.replace(base.replace(/\/$/, ''), '');
    return !/\/404\/?$/.test(ruta) && !ruta.startsWith('/herramientas/') && !noIndexables.has(ruta);
  } })],
  vite: {
    define: {
      __MODO__: JSON.stringify(modo),
      __FORM_REGISTRO__: JSON.stringify(process.env.FORM_REGISTRO_URL || ''),
      __FORM_REPORTE__: JSON.stringify(process.env.FORM_REPORTE_URL || ''),
      __WHATSAPP_CONTACTO__: JSON.stringify(whatsappContacto),
      __CORREO_CONTACTO__: JSON.stringify(process.env.CORREO_CONTACTO || ''),
      __FECHA_COMPILACION__: JSON.stringify(hoyPanama),
      __FORM_APORTE__: JSON.stringify(process.env.FORM_APORTE_URL || ''),
      __FORM_NO_ENCUENTRO__: JSON.stringify(process.env.FORM_NO_ENCUENTRO_URL || ''),
      __FORM_RECLAMAR__: JSON.stringify(process.env.FORM_RECLAMAR_URL || '')
    },
    build: { cssMinify: true }
  }
});
