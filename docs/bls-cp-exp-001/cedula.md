# CP-EXP-CEDULA — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/cedula-renovacion-y-duplicado/` (Guías, tema Trámites).
- Pregunta que responde: ¿cuánto cuesta renovar la cédula o sacar un duplicado, y dónde se hace?
- Alcance: trámite nacional del Tribunal Electoral (mismo costo en todo el país).

## Registro de fuentes

| Dato | Fuente | Tipo | Fecha de la fuente |
|---|---|---|---|
| Renovación gratis; duplicado B/.35; duplicado por modificación B/.25; duplicado juvenil B/.4 | La Estrella de Panamá, citando al TE | Secundaria | 25-10-2025 |
| Jubilados B/.17.50; cita en Tribunal Contigo | Telemetro | Secundaria | 07-08-2024 |
| Trámite en línea con verificación facial, retiro en 3 días hábiles | TVN | Secundaria | 10-09-2024 |
| Validez 15 años (juvenil 5) | La Prensa | Secundaria | 29-05-2020 |
| Duplicado en quioscos del TE | Panamá América | Secundaria | 15-09-2024 |

Fuente oficial que no se pudo leer: la página de tarifas del Tribunal Electoral (`/te-actualiza-tarifas-de-los-servicios/`) y las de trámite respondieron con error el 22-12-2026. Por eso la página dice en la parte de arriba que los costos vienen de lo que el TE informó a la prensa y pide confirmarlos. No se usaron copias ni cachés.

No se enlaza `tribunalcontigo.com` directamente porque no se pudo comprobar el dominio; la página manda a entrar desde tribunal-electoral.gob.pa.

## Pendiente de confirmar (visible en la página)

- Costo de la primera cédula (2024: gratis; 2020: B/.15).
- Si el segundo duplicado cuesta B/.35 o B/.25 (fuentes en conflicto).
- Documentos exactos de cada duplicado y de la primera cédula.
- Trámite y costo desde consulados (único dato, de 2015, descartado).
- Vigencia indefinida para mayores de 70 años (Decreto 48 de 2020).

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/cedula.md                      | 41 +++++++++++
 e2e/guia-cedula.e2e.ts                             | 19 +++++
 src/components/OfficialSources.astro               | 29 ++++++++
 src/data/ad-policy.json                            |  4 ++
 src/data/site.ts                                   |  6 ++
 .../guias/cedula-renovacion-y-duplicado.astro      | 81 ++++++++++++++++++++++
 tests/guia-cedula.test.ts                          | 23 ++++++
```

## Pruebas locales (22 de diciembre de 2026)

```
## npm test
      Tests  419 passed (419)
   Start at  12:55:50
   Duration  1.78s (tests 35%, transform 30%, import 29%, worker 6%)

    Isolate  26 workers spawned · ~116ms startup each (spawn + environment, per file)
             at least ~888ms faster with isolate: false — reuses workers across files instead of one per file

## npm run check
- 0 errors
- 0 warnings
- 5 hints

## build
12:56:04 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
12:56:04 [build] 89 page(s) built in 1.82s
12:56:04 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-cedula.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
