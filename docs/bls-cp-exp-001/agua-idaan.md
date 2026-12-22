# CP-EXP-AGUA — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/tarifa-de-agua-idaan/` (Guías, tema Servicios).
- Pregunta que responde: ¿cuánto debería pagar de agua y cómo reclamo un recibo alto?
- Alcance: clientes residenciales del IDAAN en todo el país; la tarifa cambia por zona (Panamá-Colón, interior urbano, especial, juntas).

## Registro de fuentes (oficiales, ASEP)

| Dato | Fuente | Fecha |
|---|---|---|
| Cargos fijos, consumo mínimo y precio por m³ por tramo | ASEP, documento tarifario del IDAAN (tarifa_1_IDAAN.pdf) | sin fecha ni resolución; leído dos veces el 22-12-2026 |
| Reclamo primero a la empresa antes del vencimiento; 30 días calendario para responder; luego ASEP con comprobante, respuesta, facturas y cédula | ASEP, Procedimiento de reclamaciones | sin fecha |

El documento tarifario se contradice en dos límites (38 frente a 41 m³; residencial frente a comercial por encima de 192 m³). La página usa la tabla y lo explica en un recuadro visible. No se calcula un recibo de ejemplo porque el documento no explica cómo se combinan cargo fijo y consumo mínimo.

## Pendiente de confirmar (visible en la página)

- Número y fecha de la resolución tarifaria; no se encontró cambio aprobado para 2026-2027 (solo una propuesta de 2019).
- Precio entre 39 y 41 m³.
- Cómo se factura el consumo mínimo.
- Plazo para acudir a la ASEP.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/agua-idaan.md          | 35 ++++++++++++
 e2e/guia-agua-idaan.e2e.ts                 | 19 +++++++
 src/components/OfficialSources.astro       | 29 ++++++++++
 src/data/ad-policy.json                    |  4 ++
 src/data/site.ts                           |  6 ++
 src/pages/guias/tarifa-de-agua-idaan.astro | 91 ++++++++++++++++++++++++++++++
 tests/guia-agua-idaan.test.ts              | 23 ++++++++
```

## Pruebas locales (22 de diciembre de 2026)

```
## npm test
 Test Files  26 passed (26)
      Tests  419 passed (419)
## npm run check
- 0 errors
- 0 warnings
- 5 hints

## build
13:04:25 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
13:04:25 [build] 89 page(s) built in 1.87s
13:04:25 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-agua-idaan.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
