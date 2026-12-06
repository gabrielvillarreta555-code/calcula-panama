# BLS-DOC-001 · CP-ECON-006 · publicación

**Responsable:** Codex, Blue Lab Studios. **Autorización:** orden del CEO «CP-ECON-006 — Publicación definitiva», recibida antes de la fusión del 5 de diciembre de 2026, hora de Panamá. La orden autorizó fusionar el PR #69, desplegar, verificar y documentar; no autoriza publicar datos económicos sin respaldo. **Estado:** publicado y verificado.

## Trazabilidad y horario de Panamá

| Hito | Hora de Panamá (UTC−5) | Referencia |
| --- | --- | --- |
| Rama y PR editorial | 5-12-2026, antes de la fusión | `feat/cp-econ-006-expansion`, [PR #69](https://github.com/gabrielvillarreta555-code/calcula-panama/pull/69) |
| Último commit del PR | 5-12-2026 | `c5452a40f743ef5175c33e237ea172ab3dde7665` |
| Fusión en `main` | 5-12-2026, 21:40:20 | `97a8e8e308249abc000534ed751cec58e3683379` |
| Despliegue de GitHub Pages completado | 5-12-2026, 21:41:09 | [Ejecución 47599422033](https://github.com/gabrielvillarreta555-code/calcula-panama/actions/runs/47599422033), `build` y `deploy` correctos |

El commit de fusión es un *squash* del PR. El registro incremental de investigación, decisiones, fuentes, archivos y pruebas está en [REGISTRO-DARK.md](REGISTRO-DARK.md). La publicación de esta documentación se realiza después del despliegue del contenido y no cambia fórmulas ni páginas públicas.

## Páginas públicas y comprobaciones

| Investigación | Estado | URL |
| --- | --- | --- |
| PIB de las provincias | Nueva; mapa, tres gráficos y selector | https://calculapanama.com/economia/pib-provincias-panama/ |
| Sectores productivos | Guía ampliada; cuatro gráficos | https://calculapanama.com/economia/sectores-productivos/ |
| Transporte y logística | Nueva; gráfico de aportes ACP | https://calculapanama.com/economia/transporte-logistica-panama/ |
| Agricultura productiva de Coclé | Nueva; gráfico y simulador | https://calculapanama.com/economia/agricultura-productiva-cocle/ |
| Perspectivas 2027 | Guía ampliada; dos gráficos | https://calculapanama.com/economia/perspectivas-2027/ |

Verificación realizada tras el despliegue: las cinco URLs y el mapa WebP respondieron HTTP 200 en `calculapanama.com`. En Chromium móvil, cada página mostró un H1, canonical propio, datos estructurados Article, sus gráficos renderizados, al menos una referencia oficial enlazada y ningún `noindex` ni desbordamiento horizontal. El mapa cargó a 1112 píxeles de ancho natural; el selector mostró Coclé B/.2,577.7 millones nominales y B/.8,994.5 por habitante según INEC. El simulador agrícola mostró un **escenario hipotético** de ingreso B/.2,835.00, costo B/.2,454.66 y diferencia B/.380.34. No son resultados observados de agricultores de Coclé.

Las cinco páginas están enlazadas desde `/economia/` y figuran en `sitemap.xml` y `sitemap-0.xml`; `robots.txt` permite rastreo. Ambas variantes de sitemap respondieron HTTP 200 y contienen 84 URL. Se comprobó HTTP 200 de `/herramientas/`, `/calculadoras/horas-extras/`, `/compras/precio-por-unidad/` y `/vehiculos/financiamiento-de-auto/`. En producción, el comparador de precio por unidad calculó correctamente que B/.3 por 1000 g cuesta menos por kg que B/.2 por 500 g. Esto verifica acceso y una función existente; las regresiones más amplias se cubrieron en CI. La accesibilidad de una URL no acredita su indexación efectiva en Google; no se consultó Search Console en esta verificación.

**Pruebas previas a la fusión:** 415/415 Vitest, 177/177 Playwright local, Astro check sin errores ni advertencias, compilación de 86 páginas y `verify:seo` de 84 URL. Los seis checks del PR aprobaron: test, interfaz móvil, Firefox/Safari, blue-guard, auditoría de dependencias y Cloudflare Pages. La ejecución de publicación repitió pruebas unitarias, Astro, compilación y SEO antes de desplegar.

## Fuentes, límites y seguimiento

Fuentes originales preservadas en `docs/cp-econ-006/fuentes/` y enlazadas en las páginas: [INEC, PIB provincial 2018–2025](https://www.inec.gob.pa/publicaciones/Default3.aspx?ID_CATEGORIA=4&ID_PUBLICACION=1448&ID_SUBCATEGORIA=76), [ACP, informe anual 2025](https://pancanal.com/wp-content/uploads/2026/01/Informe-2025Esp.pdf), [AMP, contenedores 2025](https://www.amp.gob.pa/noticias/notas-de-prensa/movimiento-portuario-de-contenedores-crece-3-6-en-2025/), [MIDA, costo normativo del arroz 2026–2027](https://mida.gob.pa/wp-content/uploads/2026/05/Costo-de-produccion-normativo-de-arroz-2026-2027.pdf) y [FMI, WEO de octubre de 2026](https://www.imf.org/-/media/files/publications/weo/2026/october/english/text.pdf). El mapa deriva de la cartografía 2024 del Instituto Geográfico Nacional Tommy Guardia difundida por STRI, [CC BY-SA 4.0](https://www.arcgis.com/home/item.html?id=b4c6ce7c427c43c4b9599b80f6b863fd), con cambios y atribución visibles. Los créditos fotográficos y sus licencias constan en las páginas y en el registro incremental.

El INEC agrega ciertas comarcas a provincias: no se publica PIB comarcal separado. Faltan series comparables de empleo sectorial, balances detallados de Tocumen y Copa, y costos agrícolas **efectivos** de Coclé. Los costos MIDA son normativos; las cifras 2027 del FMI son proyecciones. No se presentan como resultados oficiales realizados.

**Próximos pasos:** revisar futuras publicaciones oficiales de INEC, MIDA, ACP y FMI antes de actualizar cifras. El seguimiento CP-ECON-005 del Festival del Sombrero Pintao permanece activo para el 7, 8, 9 y 10 de diciembre de 2026, a las 08:00 hora de Panamá aproximadamente. La automatización existente conserva esas cuatro ejecuciones; su instrucción fue corregida para reconocer el artículo ya publicado y exigir un registro fechado en GitHub incluso sin nuevos datos. Cada actualización editorial posterior requiere cifras verificadas y su propio control de publicación.
