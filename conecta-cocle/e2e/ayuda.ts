import type { Page } from '@playwright/test';

/** Fija «hoy» en el navegador para que el aviso de 6 meses sea estable (19 dic. 2026, Panamá). */
export async function fijarHoy(page: Page) {
  await page.clock.setFixedTime(new Date('2026-12-19T12:00:00-05:00'));
}

export const PRODUCCION = 'http://127.0.0.1:4401/conecta-cocle/';

export const PAGINAS = [
  { nombre: 'inicio', ruta: '' },
  { nombre: 'busqueda-cemento', ruta: '?q=cemento' },
  { nombre: 'filtro-sector-pajonal', ruta: '?sector=pajonal' },
  { nombre: 'ficha-panaderia', ruta: 'negocios/panaderia-la-espiga-ejemplo/' },
  { nombre: 'ficha-vieja-minisuper', ruta: 'negocios/minisuper-el-ejemplo/' },
  { nombre: 'ficha-sin-contacto', ruta: 'negocios/tienda-moda-ejemplo/' },
  { nombre: 'categorias', ruta: 'categorias/' },
  { nombre: 'categoria-ferreterias', ruta: 'categorias/ferreterias-y-construccion/' },
  { nombre: 'sectores', ruta: 'sectores/' },
  { nombre: 'sector-el-coco', ruta: 'sectores/el-coco/' },
  { nombre: 'registrar', ruta: 'registrar/' },
  { nombre: 'reportar', ruta: 'reportar/' },
  { nombre: 'como-funciona', ruta: 'como-funciona/' },
  { nombre: 'privacidad', ruta: 'privacidad/' },
  { nombre: 'terminos', ruta: 'terminos/' }
] as const;
