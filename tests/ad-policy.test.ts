import { describe, expect, it } from 'vitest';
import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { AD_POLICY, ADS_ACTIVE, ADS_CSP, STRICT_CSP, adPolicyFor, adsAllowed, pagesByTier, policyKey } from '../src/data/ad-policy';
import { SITEMAP_EXCLUDED, sitemapPaths } from '../src/lib/sitemap';

const pageFiles = (dir: string): string[] => readdirSync(dir).flatMap(name => {
  const file = join(dir, name);
  return statSync(file).isDirectory() ? pageFiles(file) : file.endsWith('.astro') ? [`./${relative('src/pages', file).replaceAll('\\', '/')}`] : [];
});

describe('política de publicidad por página (CP-ADS-002)', () => {
  it('cada página pública tiene una política explícita', () => {
    const paths = sitemapPaths(pageFiles('src/pages'));
    expect(paths.filter(path => !(path in AD_POLICY))).toEqual([]);
    expect(Object.keys(AD_POLICY).filter(path => !SITEMAP_EXCLUDED.has(path) && !paths.includes(path))).toEqual([]);
  });
  it('la publicidad está pausada y ninguna página la carga', () => {
    expect(ADS_ACTIVE).toBe(false);
    expect(Object.keys(AD_POLICY).filter(adsAllowed)).toEqual([]);
  });
  it('Mi Quincena, páginas legales, institucionales y de error nunca llevan publicidad', () => {
    for (const path of ['/finanzas/mi-quincena/', '/privacidad/', '/terminos/', '/contacto/', '/sobre-nosotros/', '/404/']) expect(adPolicyFor(path).tier).toBe('never');
  });
  it('las herramientas con datos personales quedan en la segunda etapa', () => {
    expect(pagesByTier('stage2').sort()).toEqual([
      '/calculadoras/decimo-tercer-mes/', '/calculadoras/horas-extras/', '/calculadoras/liquidacion-laboral/', '/calculadoras/salario-neto/', '/calculadoras/vacaciones/', '/compras/modo-pasillo/', '/economia/costo-de-vida/', '/economia/crecimiento-y-salarios/', '/economia/dolarizacion/', '/economia/finanzas-publicas/', '/economia/megaproyectos/', '/economia/perspectivas-2027/', '/economia/regiones/penonome/', '/economia/sistema-bancario/', '/educacion/indice-academico-universitario/', '/educacion/promedio-de-notas/', '/finanzas/calculadora-prestamos/', '/finanzas/meta-de-ahorro/', '/finanzas/tarjeta-de-credito/', '/vehiculos/costo-mensual-de-un-auto/', '/vehiculos/financiamiento-de-auto/', '/vivienda/alquilar-o-comprar/', '/vivienda/calculadora-de-hipoteca/', '/vivienda/capacidad-de-compra/'
    ]);
  });
  it('la primera etapa contiene solo guías, directorios y herramientas sin datos personales', () => {
    expect(pagesByTier('stage1').sort()).toEqual([
      '/', '/calculadoras/salario-minimo/', '/compras/', '/compras/descuentos-y-promociones/', '/compras/dividir-la-cuenta/', '/compras/precio-por-unidad/', '/economia/', '/economia/agricultura-productiva-cocle/', '/economia/canal-de-panama/', '/economia/cobre-panama/', '/economia/comercio-internacional/', '/economia/como-circula-el-dinero/', '/economia/costo-carrera-universitaria/', '/economia/desempleo/', '/economia/deuda-con-tarjetas-de-credito/', '/economia/deuda-publica/', '/economia/economia-de-panama-esta-semana/', '/economia/ferias-cocle-productores/', '/economia/festival-sombrero-pintao-la-pintada/', '/economia/inversion-extranjera/', '/economia/ley-64-descuentos-de-diciembre/', '/economia/nueva-factura-electrica-2027/', '/economia/pib-provincias-panama/', '/economia/presupuesto-escolar/', '/economia/sectores-productivos/', '/economia/tema/estructura-de-la-economia/', '/economia/tema/trabajo-y-hogares/', '/economia/transporte-logistica-panama/', '/guias/', '/guias/admision-universidad-de-panama-2027/', '/guias/becas-ifarhu-2027/', '/guias/calendario-2027-panama/', '/guias/calendario-de-quincenas-2027/', '/guias/como-administrar-el-decimo/', '/guias/como-calcular-los-intereses-de-una-deuda/', '/guias/cuanto-cuesta-financiar-un-auto-en-panama/', '/guias/declaracion-de-renta-2027/', '/guias/descuentos-del-salario-en-panama/', '/guias/deuda-con-tarjetas-de-credito-en-panama/', '/guias/fechas-de-pago-del-decimo-tercer-mes/', '/guias/gastos-de-comprar-vivienda/', '/guias/horas-extras-en-panama/', '/guias/interes-de-tarjeta-de-credito-en-panama/', '/guias/itbms-en-panama/', '/guias/pagar-solo-el-minimo-de-la-tarjeta/', '/guias/pasaporte-panameno-costo-y-requisitos/', '/guias/permiso-de-construccion-panama/', '/guias/prima-de-antiguedad-e-indemnizacion/', '/guias/record-policivo-panama/', '/guias/renuncia-y-preaviso-en-panama/', '/guias/tarifa-de-agua-idaan/', '/herramientas/', '/impuestos/itbms/', '/vehiculos/combustible-por-viaje/', '/vida-cotidiana/consumo-electrico/', '/vida-cotidiana/dias-habiles-y-feriados/', '/vivienda/', '/vivienda/materiales-para-paredes/'
    ]);
  });
  it('una ruta desconocida no admite publicidad y las rutas se normalizan', () => {
    expect(adPolicyFor('/nueva-pagina/').tier).toBe('never');
    expect(policyKey('/404.html')).toBe('/404/'); expect(policyKey('/guias')).toBe('/guias/'); expect(policyKey('/?a=1')).toBe('/');
  });
  it('la CSP estricta conserva todas sus protecciones', () => {
    for (const rule of ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "connect-src 'none'", "form-action 'none'", "object-src 'none'", "base-uri 'self'", "img-src 'self' data:"]) expect(STRICT_CSP).toContain(rule);
    for (const rule of ["object-src 'none'", "base-uri 'self'", "form-action 'none'"]) expect(ADS_CSP).toContain(rule);
  });
});
