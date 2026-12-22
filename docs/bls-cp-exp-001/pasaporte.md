# CP-EXP-PASAPORTE — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/pasaporte-panameno-costo-y-requisitos/` (Guías, tema Trámites).
- Pregunta que responde: ¿cuánto cuesta el pasaporte y qué llevo?
- Alcance: trámite nacional de la Autoridad de Pasaportes de Panamá (APAP).

## Registro de fuentes (todas oficiales, apap.gob.pa)

| Dato | Fuente | Fecha de la fuente |
|---|---|---|
| B/.100; B/.50 jubilados, tercera edad y Senadis; +B/.75 urgencia salvo casos médicos | Aviso «Costo del pasaporte» (id=223) | 18-11-2024 |
| Servicio exprés en Tocumen T1, una hora, desde el 24-11-2025; repite los B/.75 | Comunicado id=273 | 25-11-2025 |
| Menores también B/.100; requisitos; formularios de autorización; entrega en 24 horas; formas de pago | Página «Trámite de Pasaportes» (id=20) | modificada 31-07-2026 |
| Requisitos por caso, pérdida o robo, salvoconducto | Reglas de Procedimientos (DE 320 de 2008, Res. 03-APAP-JD de 2014) | sin fecha |

`pasaportes.gob.pa` no respondió; las fuentes salen de `apap.gob.pa`. No se encontraron cambios de tarifa en 2025 ni 2026.

## Pendiente de confirmar (visible en la página)

- Validez en años (no aparece en las fuentes oficiales leídas; La Estrella dice «generalmente cinco», sin cita: no se usó).
- Cómo se pide la cita y las oficinas regionales (la página de oficinas dio error).
- Horario del servicio exprés.
- Salvoconducto: B/.30 (reglamento) frente a B/.20 (TVN 2022).
- Entrega: 24 horas (APAP) frente a 7 a 10 días hábiles (La Estrella, 13-01-2026). La página usa el dato oficial y avisa de la diferencia.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/pasaporte.md                   | 38 +++++++++
 e2e/guia-pasaporte.e2e.ts                          | 19 +++++
 src/components/OfficialSources.astro               | 29 +++++++
 src/data/ad-policy.json                            |  4 +
 src/data/site.ts                                   |  6 ++
 .../pasaporte-panameno-costo-y-requisitos.astro    | 91 ++++++++++++++++++++++
 tests/guia-pasaporte.test.ts                       | 23 ++++++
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
12:57:50 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
12:57:50 [build] 89 page(s) built in 2.00s
12:57:50 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-pasaporte.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
