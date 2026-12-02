# CP-SEO-005 — Auditoría y optimización estratégica

Fecha: 1 de diciembre de 2026 · Rama: `claude/cp-seo-005` (parte de `feat/cp-seo-004-posicionamiento-2027`, PR #54) · Estado: **sin fusionar ni publicar**.

## 1. Resumen

El PR #54 de Codex es correcto en lo que hace: las fórmulas, los feriados de 2027 y las fuentes legales son correctas, y los títulos y descripciones están dentro de los límites. Su mayor carencia está en la intención de búsqueda que más tráfico trae hoy.

Según el registro de Search Console del 1 de diciembre, las consultas del tipo «calendario de pago 2027» generan el **61,5 % de los clics**. Quien busca eso en Panamá suele ser funcionario o jubilado y quiere saber **cuándo paga el Gobierno**. La guía solo ofrecía el 15 y fin de mes como referencia y enviaba al usuario al MEF.

El Gobierno no paga en esas fechas. Paga por **tres grupos de instituciones** en días consecutivos, según un calendario semestral firmado por el MEF y la Contraloría. Esta rama incorpora ese calendario oficial, verificado contra el documento firmado, y dice con claridad que el de 2027 todavía no está publicado.

## 2. Hallazgos

### Errores u omisiones con impacto

| # | Hallazgo | Evidencia | Estado |
|---|---|---|---|
| H1 | La guía no responde a la intención principal («cuándo paga el Gobierno»). | Search Console: 61,5 % de los clics vienen de consultas de calendario. Los medios (Telemetro, La Estrella, La Prensa) posicionan con un artículo por quincena y grupo. | **Corregido** |
| H2 | No había `og:image` en ninguna de las 43 URL, y `twitter:card` era `summary`. Al compartir por WhatsApp, Facebook o X no se mostraba imagen. | Auditoría de `dist/`: og:image 0/43. | **Corregido** |
| H3 | La guía de calendario tenía solo 4 enlaces internos entrantes (ninguno desde la portada ni desde Salario neto). | Auditoría de enlaces dentro de `<main>`. | **Corregido** (portada y Salario neto) |
| H4 | La guía no mencionaba los **días puente** que puede decretar el Ejecutivo (Código de Trabajo, art. 46). | Texto del art. 46, descargado del Órgano Judicial. | **Corregido** (nota) |
| H5 | El título «…fechas y fuentes» no contenía «pago», la palabra de las consultas con clics. | Search Console: «Calendario de pago 2027» tuvo 5 clics y 48 impresiones. | **Corregido** |

### Comprobaciones sin cambios necesarios

- **Feriados de 2027**: coinciden con el art. 46, el art. 47 (lunes 29 de noviembre) y la Ley 291 de 2022 (20 de diciembre). Carnaval cae el 9 de febrero y Viernes Santo el 26 de marzo.
- **Décimo (sector privado)**: las fechas del 15 de abril, el 15 de agosto y el 15 de diciembre son correctas (DG 221 de 1971 y DG 52 de 1972).
- **Redirecciones en producción**: http→https, www→dominio sin www y URL sin barra→con barra devuelven 301.
- **Títulos y descripciones**: ningún título pasa de 60 caracteres y todas las descripciones tienen entre 110 y 160.
- **Fórmulas**: no se modificó ninguna.

### Oportunidades que no se implementaron (recomendaciones)

1. **`lastmod` en el sitemap**: no se añadió porque el checkout poco profundo del CI daría fechas de git falsas. Se recomienda generarlo desde una fecha de revisión declarada en cada página, como el `reviewedOn` que ya usa `LegalSources`.
2. **Schema `Article` con `dateModified`** en las guías, por la misma razón: necesita una fecha de revisión fiable por página.
3. **WebApplication** en `/calculadoras/salario-minimo/` y JSON-LD en `/herramientas/`: es un cambio menor, pendiente de confirmar el criterio de Codex.
4. **Vigilar el MEF**: en años anteriores, el calendario del primer semestre apareció entre noviembre y diciembre (URL de subida 2022/11, 2023/12, 2024/11 y 2025/12). Cuando aparezca el de 2027, basta con añadir `PUBLIC_PAY_2027_H1` al archivo de datos y actualizar la sección. Ser los primeros en publicarlo con fechas por grupo es la mayor palanca de tráfico de enero.
5. **Lectores recurrentes**: ofrecer un archivo `.ics` (calendario descargable) con las quincenas y los feriados de 2027. Se genera en el navegador, sin datos personales ni servidor. El calendario del Gobierno, cuando esté disponible, podría ir en un `.ics` por grupo.
6. **Jubilados de la CSS**: no hay calendario 2027 publicado. La CSS paga por ACH y cheque en fechas que varían. No se añadió nada para no inventar fechas.

## 3. Mejoras realizadas

| Archivo | Cambio |
|---|---|
| `src/data/public-pay-calendar.ts` (nuevo) | Fechas de pago del segundo semestre de 2026 por grupo (jubilados y grupos 1, 2 y 3), décimo aproximado (6 de agosto y 4 de diciembre) y lista de instituciones por grupo. Transcrito del [PDF firmado por el MEF y la Contraloría](https://www.mef.gob.pa/wp-content/uploads/2026/06/Calendario-de-Registro-y-Pago-de-Salario-Segundo-semestre-del-2026.pdf). |
| `src/pages/guias/calendario-de-quincenas-2027.astro` | La sección «Calendario de pagos del Gobierno en 2027» ahora incluye:<ul><li>aviso de que el de 2027 no está publicado al 1 de diciembre de 2026;</li><li>explicación de los tres grupos;</li><li>fechas de **diciembre de 2026** destacadas;</li><li>tabla del semestre con fuente;</li><li>desplegable «¿En qué grupo está mi institución?».</li></ul>También cambian el título y la descripción, dos preguntas frecuentes (una sustituida y una nueva sobre diciembre de 2026), la nota de días puente y los `id` de las tablas. |
| `src/data/site.ts` | La descripción de la guía en el índice menciona el calendario del Gobierno. |
| `src/pages/index.astro` | Enlace «Calendario de pago 2027: quincenas y Gobierno» en la sección Trabajo. |
| `src/pages/calculadoras/salario-neto.astro` | Enlace contextual a la guía del calendario. |
| `src/layouts/Layout.astro` y `public/og-default.jpg` | Imagen social de 1200×630 (57 KB) generada con HTML propio y los colores de la marca, sin IA. Se añaden `og:image` (más ancho, alto y texto alternativo) y `twitter:card` `summary_large_image` en todas las páginas. |
| `tests/public-pay-calendar.test.ts` (nuevo) | 5 pruebas: meses en orden, fechas válidas en su mes y en día laborable, orden G1<G2<G3, contraste con fechas publicadas por la prensa (segunda quincena de octubre del 27 al 29) y unicidad de instituciones. |
| `e2e/herramientas-cotidianas.e2e.ts` | Pruebas actualizadas al nuevo texto. Nuevas comprobaciones de la tabla del Gobierno (6 meses), las fechas de diciembre, el enlace al PDF oficial y el aviso de 2027. Se mantiene la comprobación de que no hay desbordamiento horizontal a 390 px. |

Título nuevo: «Calendario de pago 2027 en Panamá: quincenas y Gobierno» (55 caracteres). Descripción: 147 caracteres.

Fuentes verificadas: el PDF del MEF (firmado por el director general de Tesorería del MEF y por la Contraloría) y el Código de Trabajo, arts. 46, 47, 148 y 153. El cruce con la prensa (Telemetro informó del pago de la segunda quincena de octubre entre el 27 y el 29, con la Asamblea y la Contraloría el 28) coincide con el documento.

## 4. Pruebas

| Comando | Resultado |
|---|---|
| `npx vitest run` | 19 archivos, **349 pruebas superadas** (344 del PR #54 + 5 nuevas) |
| `npm run check` | 0 errores, 0 avisos |
| `npm run build` (`SITE_URL=https://calculapanama.com/`) | 45 páginas |
| `npm run verify:seo` | Correcto: 43 URL, canonical, robots y ads.txt |
| `npm run test:e2e` (Chromium) | **125/125 superadas** |

## 5. Impacto esperado

No se dan cifras de tráfico estimadas, porque no hay datos que las respalden. El impacto esperado es cualitativo y se puede medir en Search Console:

- **CTR de las consultas de calendario.** Hoy ronda el 1,3–2,1 % en posición media de 8,5–10,2. El título contiene ahora «pago 2027» y «Gobierno», y la página responde a la pregunta real con fechas oficiales. Indicador: CTR y clics de «calendario de pago 2027» en las próximas 2–4 semanas.
- **Nuevas consultas de cola larga**: «pago quincena diciembre 2026 gobierno», «grupo 1 2 3 pago MEF», «cuándo pagan al Minsa / Meduca / Órgano Judicial». La página contiene las instituciones de cada grupo. Indicador: nuevas consultas en el informe de Rendimiento.
- **Retención**: la sección se actualiza cada semestre y quien la consulta vuelve en cada pago. Indicador: usuarios recurrentes en Analytics, si se activa.
- **Clics desde redes y mensajería**: los enlaces compartidos muestran ahora una imagen grande.

## 6. Competencia

- **Medios** (Telemetro, La Estrella, La Prensa, TVN): dominan las consultas de pago del Gobierno con una noticia por quincena. Son fuertes en frescura y débiles en consulta, porque no tienen una tabla semestral ni la lista de instituciones por grupo. Esta rama cubre ese hueco.
- **Calculadoras** (ComparaPA, ARVA, calculadorapanama.com, Trabajo Express; listadas por Codex): compiten en salario neto y liquidación, no en calendario oficial. La ventaja de Calcula Panamá es citar la norma y la fuente en cada regla.

## 7. Próximos pasos propuestos (requieren autorización)

1. Revisar y fusionar el PR #54 y luego esta rama, o esta rama sola, que ya lo contiene.
2. Cuando el MEF publique el calendario de 2027, añadir el primer semestre de 2027 (cambio pequeño, de datos y pruebas).
3. Implementar el `.ics` descargable y el `lastmod` y `dateModified` basados en fechas de revisión.
