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
  { nombre: 'terminos', ruta: 'terminos/' },
  { nombre: 'necesidad-hamacas', ruta: '?q=%C2%BFD%C3%B3nde%20puedo%20comprar%20una%20hamaca%3F' },
  { nombre: 'necesidad-sin-resultados', ruta: '?q=helic%C3%B3pteros' },
  { nombre: 'pagina-hamacas', ruta: 'penonome/donde-comprar/hamacas/' },
  { nombre: 'pagina-neveras', ruta: 'penonome/servicios/reparacion-de-neveras/' },
  { nombre: 'mayoristas', ruta: 'penonome/mayoristas/' },
  { nombre: 'mercados', ruta: 'penonome/mercados/' },
  { nombre: 'mercado-ejemplo', ruta: 'penonome/mercados/mercado-ejemplo/' },
  { nombre: 'ficha-referencia-puesto', ruta: 'negocios/puesto-de-hamacas-ejemplo/' },
  { nombre: 'aportar', ruta: 'aportar/?q=hamacas' },
  { nombre: 'no-encuentro', ruta: 'no-encuentro/?q=helic%C3%B3pteros' },
  { nombre: 'plantilla-visita', ruta: 'herramientas/plantilla-visita/' },
  { nombre: 'necesidad-maiz-publicos', ruta: '?q=%C2%BFD%C3%B3nde%20compro%20buen%20ma%C3%ADz%3F' },
  { nombre: 'lugar-publico-agro', ruta: 'lugares/agro-el-surco-ejemplo/' },
  { nombre: 'lugar-publico-viejo', ruta: 'lugares/ferreteria-antigua-ejemplo/' },
  { nombre: 'reclamar', ruta: 'reclamar/' },
  { nombre: 'mapa', ruta: 'mapa/' }
] as const;
