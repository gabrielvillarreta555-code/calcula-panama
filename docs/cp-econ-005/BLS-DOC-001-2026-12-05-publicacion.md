# BLS-DOC-001 · CP-ECON-005 · publicación y seguimiento

**Estado:** publicado y verificado. **Publicación:** 5 de diciembre de 2026; despliegue de GitHub Pages finalizado a las 21:32:13 UTC (16:32:13 en Panamá). **Autorización:** orden del CEO «CP-ECON-005 — Publicación definitiva», recibida el 5 de diciembre de 2026; autorizó fusionar PR #67, desplegar, verificar y registrar. Este documento registra una acción ya realizada, no una aprobación inferida de cifras económicas.

- Rama editorial: `feat/cp-econ-005-sombrero-pintao`.
- PR fusionado: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/67
- Commit de fusión en `main`: `fb438d80249fb60c25d266151503028194793eb3`.
- Acción de despliegue: https://github.com/gabrielvillarreta555-code/calcula-panama/actions/runs/47571664089 — éxito.
- URL pública: https://calculapanama.com/economia/festival-sombrero-pintao-la-pintada/
- Documento editorial anterior y metodología: `docs/cp-econ-005/INVESTIGACION.md`.

## Verificación

En el PR final `af0428c4c6fe022e7ebcda22bc49f22abe84b0c4`, los seis controles quedaron en verde: auditoría de dependencias, Blue Security Lab, pruebas (unitarias, Astro y SEO), interfaz móvil, Firefox/Safari y Cloudflare Pages. La ejecución de pruebas completa fue https://github.com/gabrielvillarreta555-code/calcula-panama/actions/runs/47569942390. En local: 413 pruebas unitarias; Astro check con 0 errores y 0 advertencias; compilación de 83 páginas; verificación SEO de 81 URL; las dos pruebas de navegador específicas del artículo y simulador pasaron. El fallo previo de desbordamiento de la tabla móvil fue corregido antes de la ejecución verde.

Tras el despliegue, la URL respondió HTTP 200 sin redirección, con un H1, descripción, canonical propio, JSON-LD Article, sin `noindex` y presente en el sitemap XML. La imagen respondió HTTP 200 y cargó en Chromium móvil; la página no tuvo desbordamiento horizontal. Los enlaces internos a Ferias y productores de Coclé y a Penonomé aparecen en el HTML público. Se ejecutó el simulador real en producción con el escenario hipotético predefinido: gasto de visitantes B/.40,000; compras locales B/.24,000; ingreso bruto medio B/.240; saldo operativo medio B/.140; inversión organizativa aparte B/.5,000. Estos importes son pruebas del modelo, no resultados del festival. No hay gráficos estadísticos históricos en esta versión por falta de series verificables.

## Fuentes y cifras

- Fuente institucional de contexto: Ministerio de Cultura, https://micultura.gob.pa/2025/10/16/la-tradicion-se-teje-con-orgullo-en-el-festival-nacional-del-sombrero-pintao/ ; Sicultura, https://sicultura.gob.pa/manifestaciones-culturales/festival-del-sombrero-pintao ; MIDA, https://mida.gob.pa/2026/12/05/viceministro-del-mida-participa-en-la-inauguracion-de-la-feria-agricola-y-artesanal-del-sombrero-pintao/ . La UNESCO documenta el oficio tradicional, no ventas del festival: https://ich.unesco.org/es/RL/procedimientos-y-tecnicas-artesanales-de-obtencion-de-fibras-vegetales-para-talcos-pintas-y-crinejas-del-sombrero-pintao-01272 .
- Contexto de reprogramación de 2026: TVN, https://www.tvn-2.com/nacionales/festival-sombrero-pintado-muda-diciembre-la-pintada_1_2271451.html .
- Cifras históricas atribuidas: Mi Favorita, nota de Edilsa González del 23-10-2025, https://mifavorita.com.pa/festival-del-sombrero-pintado-podria-generar-ventas-cercanas-el-medio-millon/ . La alcaldesa mencionó ventas cercanas a B/.350,000 en años anteriores, una *expectativa* de B/.500,000 para 2025 y unos 100 artesanos *inscritos*; la nota no aporta método ni balance auditado. El artículo no las usa como resultado verificado de 2026.
- Fotografía real: «Sombrero Pinta'o.jpg», Marig09, 29-04-2024, https://commons.wikimedia.org/wiki/File:Sombrero_Pinta%27o.jpg , CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/ . Se verificaron autor, obra propia y licencia en la ficha de Commons; se generaron derivados AVIF/WebP de 800/1200 píxeles. La página acredita autor y licencia e indica la adaptación. La fotografía no representa la edición 2026.

## Límites y calendario

No se dispone de un balance público final con visitantes, sombreros vendidos, ventas totales, inversión, márgenes y ganancias de la edición 2026. Las seis gráficas históricas propuestas quedan pendientes de datos comparables. No se atribuye un porcentaje del PIB a la actividad. El artículo contiene nota editorial de actualización cuando se publiquen balances verificables.

Seguimiento programado en hora de Panamá para los días **7, 8, 9 y 10 de diciembre de 2026**: revisar fuentes oficiales y balances de organizadores; visitantes registrados, ventas, movimiento económico, inversión, ganancias y turismo. Cada ejecución debe crear su propio registro fechado en GitHub, incluyendo consulta sin resultados, enlaces originales, fecha/hora, alcance, cambios y estado. Solo incorporar cifras y gráficos cuando su método y cobertura puedan verificarse. No alterar este registro retrospectivamente: añadir archivos de seguimiento fechados para conservar el historial de Dark.
