# CP-EXP-PERMISO — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/permiso-de-construccion-panama/` (Guías, tema Vivienda).
- Pregunta que responde: ¿qué permiso necesito para construir o ampliar, y quién lo da?
- Separada de la calculadora de materiales, como pide la orden (la calculadora va en otro PR).
- Alcance: el permiso es **municipal**. La página separa tres bloques: lo nacional, el Municipio de Panamá (con un recuadro que dice que solo aplica a ese distrito) y Coclé.

## Registro de fuentes (todas oficiales)

| Dato | Fuente | Fecha |
|---|---|---|
| MIVIOT y municipios como autoridades; planes locales municipales; multa B/.50 a B/.100,000 (art. 38) | Ley 6 de 2006, G.O. 25478 (copia en dpu.mupa.gob.pa) | 03-02-2006 |
| REP-2021 vigente desde el 30-04-2023 | Resolución JTIA 017-2023, G.O. 29770-A | 19-04-2023 |
| Lista de permisos del distrito de Panamá | MUPA, Dirección de Obras y Construcciones | página vista 22-12-2026 |
| Visto Bueno: requisitos, 1 % del valor de los trabajos, alturas de cercas | MUPA, requisitos PCVB | 07-2025 |
| Visto Bueno: respuesta en 5 días hábiles (art. 125) | MUPA, guía PCVB | 05-2026 |
| Plano registrado: tabla 79 del Acuerdo 73 de 2017, 3 + 5 días hábiles, vigencia 5 años | MUPA, guía FPCP | 05-2026 |
| Ocupación: 3 + 3 días hábiles | MUPA, guía SPOC | 05-2026 |
| Penonomé no publica requisitos; Acuerdo 015 de 2007 (el ingeniero municipal autoriza o niega) | Sitio del Municipio de Penonomé y monitoreo de la ANTAI | vistos 22-12-2026 |

No se incluyeron las tasas de San Miguelito (Acuerdo 37 de 2009) porque no se pudo confirmar que sigan vigentes. No se incluye el anteproyecto de «ventanilla única» de julio de 2026 porque no es ley.

## Pendiente de confirmar (visible en la página)

- Requisitos, tasas y plazos de Penonomé, Aguadulce, Antón, Natá y La Pintada.
- Qué obras entran en el Visto Bueno (art. 119 del Acuerdo 110 de 2025, escaneado).
- Monto de la tabla 79 del Acuerdo 73 de 2017.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/permiso-construccion.md        | 41 +++++++++++
 e2e/guia-permiso-construccion.e2e.ts               | 19 +++++
 src/components/OfficialSources.astro               | 29 ++++++++
 src/data/ad-policy.json                            |  4 ++
 src/data/site.ts                                   |  6 ++
 .../guias/permiso-de-construccion-panama.astro     | 83 ++++++++++++++++++++++
 tests/guia-permiso-construccion.test.ts            | 23 ++++++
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
13:06:02 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
13:06:02 [build] 89 page(s) built in 1.70s
13:06:02 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-permiso-construccion.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
