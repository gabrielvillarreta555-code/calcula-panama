import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { validarNegocios } from './src/lib/validacion.mjs';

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
const modo = process.env.DATOS === 'prueba' ? 'prueba' : 'produccion';
const leer = ruta => JSON.parse(readFileSync(new URL(ruta, import.meta.url), 'utf8'));
const categorias = leer('./src/data/categorias.json');
const { sectores } = leer('./src/data/sectores.json');
const negocios = leer(modo === 'prueba' ? './src/data/negocios-prueba.json' : './src/data/negocios.json');

const errores = validarNegocios(negocios, { modo, categorias, sectores });
if (errores.length) {
  throw new Error(`Conecta Coclé: la base de datos (${modo}) tiene ${errores.length} error(es):\n- ${errores.join('\n- ')}`);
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
  integrations: modo === 'prueba' ? [] : [sitemap({ filter: pagina => !/\/404\/?$/.test(new URL(pagina).pathname) })],
  vite: {
    define: {
      __MODO__: JSON.stringify(modo),
      __FORM_REGISTRO__: JSON.stringify(process.env.FORM_REGISTRO_URL || ''),
      __FORM_REPORTE__: JSON.stringify(process.env.FORM_REPORTE_URL || ''),
      __WHATSAPP_CONTACTO__: JSON.stringify(whatsappContacto),
      __CORREO_CONTACTO__: JSON.stringify(process.env.CORREO_CONTACTO || ''),
      __FECHA_COMPILACION__: JSON.stringify(new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10))
    },
    build: { cssMinify: true }
  }
});
