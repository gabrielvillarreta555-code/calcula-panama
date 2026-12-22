# CP-EXP-BECAS — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/becas-ifarhu-2027/` (Guías, tema Educación), enlazada con la calculadora de promedio de notas.
- Pregunta que responde: ¿qué promedio necesito para la beca y cuándo abre el concurso?
- Alcance: nacional (IFARHU).

## Registro de fuentes

| Dato | Fuente | Tipo | Fecha |
|---|---|---|---|
| Tipos de beca, promedios (4.5 / 2.0 de 3.0; Puesto Distinguido 4.0), montos mensuales, requisitos, plazo de 30 días, mantener 4.2 | Reglamento de becas, Resolución No. 024 de 30-12-2024 (G.O. 30189), ifarhu.gob.pa | Oficial | subido ene-2026; releído el 22-12-2026 |
| Concurso 2026: 12 al 23 de enero, en línea | La Prensa | Secundaria | ene-2026 |
| Tope de seleccionados en 2027; anuncio en las primeras semanas del año | Panamá América | Secundaria | 17-11-2026 |

Los promedios y montos se comprobaron dos veces contra el PDF del reglamento (artículos 10, 12, 13, 18 y 20).

## Pendiente de confirmar (visible en la página)

- Fecha y cupo del Concurso Nacional 2027.
- Lista completa de documentos por modalidad para 2027.
- Carreras prioritarias 2027 (primer trimestre).

No se incluyeron becas de Cultura o Deporte porque no aparecen en el reglamento vigente.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/becas-ifarhu.md     | 37 ++++++++++++++
 e2e/guia-becas-ifarhu.e2e.ts            | 19 ++++++++
 src/components/OfficialSources.astro    | 29 +++++++++++
 src/data/ad-policy.json                 |  4 ++
 src/data/site.ts                        |  6 +++
 src/pages/guias/becas-ifarhu-2027.astro | 85 +++++++++++++++++++++++++++++++++
 tests/guia-becas-ifarhu.test.ts         | 23 +++++++++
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
13:02:42 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
13:02:42 [build] 89 page(s) built in 1.34s
13:02:42 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-becas-ifarhu.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
