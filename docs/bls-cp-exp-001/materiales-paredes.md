# CP-EXP-MATERIALES — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/vivienda/materiales-para-paredes/` (Herramientas, categoría Vivienda; aparece sola en el directorio de herramientas y en Vivienda).
- Pregunta que responde: ¿cuántos bloques, sacos de cemento y arena compro para una pared?
- Separada de la guía de permisos de construcción (PR aparte), como pide la orden.
- No usa datos personales: solo medidas de una pared. Política de publicidad `never` mientras AdSense esté pausado.

## Registro de fuentes

| Dato | Fuente | Tipo | Fecha |
|---|---|---|---|
| Pared de bloque 4" y 6" sin refuerzo: 12 bloques, 0.22 saco de cemento, 0.66 pie³ de arena por m² | Contraloría General, Base de Costos Directos – Obra Gris V10.4 | Oficial | 25-01-2023 |
| Repello (hasta 6 m de alto): 0.22 saco y 0.66 pie³ por m² | Misma fuente | Oficial | 25-01-2023 |
| Mismas cantidades | Obra Gris V5 | Oficial | 04-02-2021 |
| Pie cúbico = 0.3048³ m³ | Definición internacional del pie | — | — |

## Decisiones

- El desperdicio empieza en 0 %: ninguna fuente panameña da un factor, así que lo escribe el usuario.
- La calculadora no da precios (dependen de cada ferretería) ni columnas, varillas o cimientos (dependen del diseño del profesional).
- Los límites dicen que la Contraloría no indica el largo del bloque ni el peso del saco, y que con bloques más largos se usan menos por m².
- El motor (`src/lib/tools/materials.ts`) es puro y tiene 6 pruebas: cantidades, el ejemplo de la página, redondeo, desperdicio y datos imposibles.

## Pendiente

- Largo de bloque más común en el mercado panameño (16" o 18") y peso del saco: no hay ficha pública de los fabricantes.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/materiales-paredes.md        | 40 +++++++++++++++++++++
 e2e/materiales-paredes.e2e.ts                    | 21 +++++++++++
 src/data/ad-policy.json                          |  4 +++
 src/data/expansion-tools.ts                      | 34 +++++++++++++++++-
 src/lib/tools/materials.ts                       | 35 +++++++++++++++++++
 src/pages/vivienda/materiales-para-paredes.astro |  6 ++++
 src/scripts/expansion-tools.ts                   |  8 +++++
 tests/expansion-tools.test.ts                    |  4 +--
 tests/materiales.test.ts                         | 44 ++++++++++++++++++++++++
```

## Pruebas locales (22 de diciembre de 2026)

```
## npm test
 Test Files  26 passed (26)
      Tests  422 passed (422)
## npm run check
- 0 errors
- 0 warnings
- 5 hints

## build
13:08:36 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
13:08:36 [build] 89 page(s) built in 1.76s
13:08:36 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-materiales-paredes.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
