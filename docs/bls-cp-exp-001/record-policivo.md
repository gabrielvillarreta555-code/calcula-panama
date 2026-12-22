# CP-EXP-RECORD — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/record-policivo-panama/` (Guías, tema Trámites).
- Pregunta que responde: ¿cómo saco el récord policivo y cuánto dura?
- Alcance: trámite nacional de la Dirección de Investigación Judicial (DIJ).

## Registro de fuentes

| Dato | Fuente | Tipo | Fecha |
|---|---|---|---|
| En línea por Panamá Digital para cédula y carné E; pasaporte en persona en la DIJ; uso laboral; 311 | Panamá Digital, comunicado | Oficial | 15-02-2021 |
| Apostilla en Panamá Conecta | MIRE, Autenticaciones y legalizaciones | Oficial | página vista 22-12-2026 |
| Oficinas Ancón, San Miguelito, La Chorrera; «Uso Internacional»; autorización notariada del representante | Gobierno de Canadá (IRCC) | Oficial (gobierno extranjero) | 17-06-2025 |
| Validez 30 días; reapertura en línea | La Estrella, citando a la DIJ | Secundaria | 06-08-2026 |
| Suspensión del 4 de agosto | La Estrella | Secundaria | 04-08-2026 |

Se quitaron dos datos que solo tenían una nota de Telemetro sin enlace comprobable (nota de la empresa y carta simple para terceros). Se descartó el costo de B/.9 del consulado de Berlín porque es solo para el récord autenticado desde el exterior y probablemente de 2021.

## Pendiente de confirmar (visible en la página)

- Costo local, en línea o en persona (ninguna fuente lo indica; la página remite al 311).
- Tiempo de entrega en Panamá.
- Qué pasa si hay antecedentes o sentencias.
- Documento que necesita un tercero dentro de Panamá y si las empresas deben dar nota.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/record-policivo.md       | 38 +++++++++++++
 e2e/guia-record-policivo.e2e.ts              | 19 +++++++
 src/components/OfficialSources.astro         | 29 ++++++++++
 src/data/ad-policy.json                      |  4 ++
 src/data/site.ts                             |  6 +++
 src/pages/guias/record-policivo-panama.astro | 80 ++++++++++++++++++++++++++++
 tests/guia-record-policivo.test.ts           | 23 ++++++++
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
12:59:45 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
12:59:45 [build] 89 page(s) built in 1.52s
12:59:45 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-record-policivo.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
