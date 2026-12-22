# CP-EXP-LICENCIA — evidencias para Dark

Orden: BLS-CP-EXP-001 (22 de diciembre de 2026). Página nueva en su propio PR, en borrador, sin publicar: la publicación espera la aprobación del CEO.

## Página

- Ruta: `/guias/licencia-de-conducir-panama/` (Guías, tema Vehículos).
- Pregunta que responde: ¿qué necesito para sacar o renovar la licencia y cuánto cuesta?
- Alcance: trámite nacional de la ATTT, hoy emitido por Sertracen. Sucursal de Coclé: Penonomé.

## Registro de fuentes

| Dato | Fuente | Tipo | Fecha |
|---|---|---|---|
| Costos por edad (B/.40 / 36 / 16; duplicado B/.20 / 10); Senadis y MINSA sin descuento | Sertracen, Costos de licencia | Oficial (operador autorizado) | 08-10-2024 |
| Vigencia 4 años, 2 desde los 70; renovación en línea; hasta 1 año antes | Sertracen, Renovación | Oficial | 14-10-2026 |
| Requisitos de primera vez; alquiler de vehículo B/.20 / B/.15 + ITBMS | Sertracen, Primera vez | Oficial | 02-10-2026 |
| Duplicado en línea, 72 horas hábiles | Sertracen, Duplicado | Oficial | 23-05-2025 |
| Permiso provisional 16-17 años, fianza B/.25,000 | Sertracen, Permiso provisional | Oficial | 02-11-2026 |
| Sucursal Penonomé, horario, «sin pista de manejo temporalmente» | Sertracen, Sucursales | Oficial | 26-10-2026 |
| Contrato de Sertracen vence el 31-12-2026 | La Estrella y Panamá América | Secundaria | 03-12-2025 |
| Categorías A a I | Telemetro, citando a la ATTT | Secundaria | 17-01-2025 |

## Pendiente de confirmar (visible en la página)

- Operador de licencias desde el 1-01-2027 (aviso arriba de todo en la página).
- Costo del permiso provisional para menores.
- Si el duplicado por robo exige denuncia.
- Multa por licencia vencida (sin fuente oficial).
- Tabla oficial de categorías de la ATTT (solo en imagen).

La página no trae la tabla de categorías como dato principal porque su única fuente legible es secundaria.

## Qué no cambia

- Ninguna URL, título, descripción ni canonical existente cambia (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- AdSense sigue pausado (`active: false`). La página nueva queda en `never` en src/data/ad-policy.json.
- Sin dependencias nuevas.

## Archivos del cambio

```
 docs/bls-cp-exp-001/licencia.md                   | 42 ++++++++++
 e2e/guia-licencia.e2e.ts                          | 19 +++++
 src/components/OfficialSources.astro              | 29 +++++++
 src/data/ad-policy.json                           |  4 +
 src/data/site.ts                                  |  6 ++
 src/pages/guias/licencia-de-conducir-panama.astro | 96 +++++++++++++++++++++++
 tests/guia-licencia.test.ts                       | 23 ++++++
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
13:01:07 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
13:01:07 [build] 89 page(s) built in 1.80s
13:01:07 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 87 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

Las pruebas e2e nuevas (e2e/guia-licencia.e2e.ts o equivalente) corren en CI con Chromium, Firefox, WebKit y vista móvil.
