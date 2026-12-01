# CP-SEO-004 — Auditoría y primera entrega (1 de diciembre de 2026)

Base: `main` 00a879d. Entrega para revisión del CEO; no fusionar ni desplegar. No se configura Cloudflare ni se modifica ninguna URL. Fecha de consulta de fuentes: 2026-12-01 UTC.

## Registro y límites

Se incorporan sin modificar los dos archivos de `origin/docs/registro-seo-2026-11-30`, con sus fuentes y niveles de verificación. El informe del 1 de diciembre procede del CEO, sin captura original verificada; indica 665 impresiones y 13 clics en ventana móvil de 24 horas. El registro anterior de 30 de noviembre indica captura visible. Las ventanas pueden solaparse. Las 48 impresiones y 5 clics de «calendario de pago 2027» y las otras consultas se refieren solo a ese registro, no a volumen del mercado. No hay acceso directo a Search Console, Google Trends ni mediciones de volumen, dificultad o Core Web Vitals reales. Las metas son experimentales, no resultados ni garantías.

## Hallazgos de búsqueda y agrupación

Dificultad y oportunidad son juicios cualitativos, no puntuaciones de una herramienta. La presencia de competidores no demuestra posiciones, demanda, ranking en Panamá ni disponibilidad sostenida; resultados dependen de ubicación y momento. No se observaron sugerencias automáticas o búsquedas relacionadas de forma verificable en esta sesión.

| Grupo y variantes | Evidencia | Intención / prioridad | Dificultad estimada y destino |
|---|---|---|---|
| calendario de pago 2027, Panamá, Gobierno, primer semestre | GSC aportado por CEO: 48 impresiones/5 clics en la principal; 9/2 Panamá; 5/1 primer semestre. 30 nov.: Gobierno 2 impresiones/1 clic | Informativa; alta | Competencia y dificultad no cuantificables. Consolidar en `/guias/calendario-de-quincenas-2027/`; separar claramente 15/fin de mes del MEF y CSS. |
| segundo semestre, funcionarios, jubilados/CSS | Consulta plausible; MEF y CSS publican calendarios; no volumen propio verificado | Informativa; alta | Desconocida; enlaces oficiales en la misma guía, no crear un calendario nacional supuesto. |
| cuántas quincenas tiene 2027 | 2 impresiones en captura aportada 30 nov. | Respuesta directa; alta | Desconocida; ya responde la guía. |
| décimo 2027, cuándo pagan, fechas, proporcional, variable, descuentos | Registro CEO: «décimo 2027» 1 impresión/1 clic; buscador devuelve herramientas y guías | Informativa y cálculo; alta | Competencia observada, dificultad no cuantificada. Guía existente `/guias/fechas-de-pago-del-decimo-tercer-mes/` y calculadora existente. |
| salario mínimo por hora, provincia, actividad, 2027 | Captura aportada: «salario minimo en panamá por hora» 2 impresiones; la norma distingue región y actividad | Informativa/transaccional; alta | No cuantificada; usar `/calculadoras/salario-minimo/`, no prometer una tasa única ni una norma nueva para 2027. |
| salario neto, quincenal, CSS, seguro educativo, ISR | Captura aportada: «calculadora de salarios panama» 2 impresiones; competidores disponen de herramientas | Cálculo; alta | No cuantificada; usar `/calculadoras/salario-neto/` y guía de descuentos. |
| horas extras, nocturna, mixta, recargos, feriados | Hay competidores y guías; demanda local sin cuantificar | Cálculo/legal; media | No cuantificada; usar calculadora y guía existentes, verificar supuestos legales antes de cambios. |
| liquidación por renuncia/despido, antigüedad, indemnización, vacaciones, prueba, terminación | Herramientas competidoras observadas; sin cifras de demanda | Cálculo/legal; media | No cuantificada; consolidar en liquidación, vacaciones y guías existentes. |
| feriados, carnaval, Semana Santa, días laborables, calendario mensual, días entre fechas | Páginas competidoras ofrecen resultados discrepantes de días hábiles; sin demanda medida | Informativa/cálculo; media | No cuantificada; usar herramienta de días hábiles y explicitar reglas, no afirmar totales sin comprobar calendario legal. |

## Fuentes y competencia

- [MEF: calendario del sector público](https://www.mef.gob.pa/transparencia/calendario-de-pago-del-sector-publico/) identifica calendarios MEF/Contraloría. [CSS: calendarios](https://www.css.gob.pa/descargas/calendarios/) para pensionados y centros de pago. No se infieren fechas generales de 2027 a partir de la tabla del día 15.
- [UDELAS: acuerdo administrativo 027-2026](https://www.udelas.ac.pa/wp-content/uploads/2026/10/027-2026-A.-Adm-Calendario-de-Pago.pdf) aprueba un calendario 2027 para su personal, no para todo el Estado.
- [Procuraduría: Decreto Ejecutivo 13 de 31-12-2025](https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=66662) fija salarios mínimos por actividad, región y tamaño desde el 16-01-2026. No se encontró ni se incorpora una nueva tarifa oficial para 2027 en esta revisión limitada; volver a verificar antes de publicar afirmaciones de vigencia.
- [Gaceta Oficial 2024](https://www.gacetaoficial.gob.pa/storage/gacetas/2024/02/29975_A/103126.pdf) distingue los fundamentos y bases de décimo de sectores privado y público. La calculadora usa devengado/12 como aproximación de planilla; los casos con prorrateo, ausencias y salario variable requieren revisión profesional frente a las reglas aplicables. ISR se estima, no es retención oficial. No se alteraron fórmulas ni tasas.
- Competidores observados: [ComparaPA décimo](https://www.comparapa.com/calculadoras/decimo-tercer-mes) y [liquidación](https://www.comparapa.com/calculadoras/liquidacion-laboral) ofrecen calculadoras; [ARVA](https://arvacontadores.com/articulos/decimo-tercer-mes-panama.php) ofrece análisis con fuentes; [Calculadora Panamá](https://calculadorapanama.com/calculadora-liquidacion) incluye ejemplos de renuncia y despido; [Trabajo Express](https://trabajoexpress.com/consejos/panama/dias-feriados) explica feriados y recargos. La oportunidad es distinguir supuestos, fuentes y límites, no copiar ni prometer mejor ranking. No se realizó evaluación móvil ni exhaustiva de competidores.

## Cambios de esta entrega

- Guía de quincenas: respuesta directa, título que cubre intención de calendario, distinción explícita entre fechas orientativas, MEF/Contraloría, CSS y UDELAS, enlaces oficiales, dos preguntas frecuentes y corrección de atribución del decreto de abril de décimo. No se declara un calendario del Gobierno de 2027 sin evidencia.
- Calculadora de décimo: título y descripción perennes con referencia a 2027; sin cambiar H1, URL, interfaz, motor, tasas ni resultado. La guía 2027 ya existe y cubre fechas, ejemplos y fuentes.
- Se restauraron los dos registros históricos desde su rama, sin editarlos.
- No se crean artículos ni herramientas. Las herramientas solicitadas de décimo, salario, horas extra, vacaciones y días hábiles ya existen; calendario interactivo y próximas quincenas quedan sujetos a diseño y validación, sin duplicar la guía.

## Auditoría y riesgos pendientes

La compilación local y `verify:seo` comprueban 43 URLs en sitemap, robots, canonical y política publicitaria. No prueban indexación en Google ni todos los enlaces externos. La validación del SEO de cada página relacionada, Open Graph, datos estructurados, enlaces rotos, accesibilidad y rendimiento real no está completa. Se necesita Search Console para indexación y por página/consulta (fecha, ventana, impresiones, clics, CTR, posición), y datos de campo CrUX/PageSpeed para CWV. No existe evidencia para clasificar palabras como competencia baja o moderada con seguridad. Las normas laborales y fechas deben ser revisadas por una persona cualificada antes de aprobar. No se verificaron todos los cálculos existentes o posibles excepciones legales; no se debe afirmar una auditoría legal o matemática integral.

## Informe semanal reutilizable

Por semana registrar fecha/hora y zona, período exacto, propiedad y filtros, impresiones, clics, CTR y posición, consultas y páginas destacadas, resultados de inspección de URLs, cambios desplegados y observaciones. Etiquetar fuente como Search Console comprobada, CEO sin captura, estimación o proyección. Comparar períodos equivalentes y evitar sumar ventanas móviles superpuestas. Conservar los registros originales; no inventar resultados faltantes.

## URLs para inspección después de publicar

Comprobar primero en Search Console; solicitar indexación solo si procede. No se conoce el estado actual de indexación:

1. https://calculapanama.com/guias/calendario-de-quincenas-2027/
2. https://calculapanama.com/calculadoras/decimo-tercer-mes/

## Comparación y capturas

Antes, la introducción enumeraba fechas habituales sin diferenciar en primer plano calendario estatal y CSS; después responde que hay 24 fechas bajo el supuesto de dos pagos mensuales y remite a las fuentes correspondientes. La tabla y URL se conservan. El título de la calculadora del décimo se actualiza de una referencia a la tercera partida de 2026 a una descripción que también permite encontrar 2027; se conserva su funcionamiento. [Antes móvil](capturas/antes-movil.png) · [Después móvil](capturas/despues-movil.png). Capturas reales en Chromium: producción y compilación local, respectivamente.

[Google Search Central: títulos](https://developers.google.com/search/docs/appearance/title-link) y [descripciones](https://developers.google.com/search/docs/appearance/snippet): Google puede generar sus propios títulos y fragmentos; estos cambios no garantizan presentación, indexación o posición.

## Resultados locales

- Vitest: 344/344; Astro check: 0 errores, 0 advertencias y 3 sugerencias previas.
- Build: 45 páginas; `verify:seo`: 43 URLs en sitemap, canonical y robots correctos según el verificador.
- Playwright: 122/122 antes de añadir la nueva prueba; prueba específica de distinción de calendarios: 1/1.
- Aislamiento: 9/9 con `CHROMIUM_PATH=/usr/bin/chromium`. El primer intento sin esa variable falló porque el Chromium descargado de Playwright no estaba instalado; se repitió con el navegador del sistema.
- Capturas a 390 px; sin pruebas en dispositivos físicos ni mediciones de campo.

## Continuación ejecutiva: búsqueda pública y asignación de intenciones

Consulta del 1-12-2026. Autocomplete de Google (`hl=es`, `gl=pa`, sin sesión) devolvió «cálculo de liquidación laboral panamá», «formato de liquidación laboral panamá», «vacaciones proporcionales cálculo panamá», «horas extras nocturnas panamá», «horas extras domingo panamá», «tabla de horas extras panamá» y «calculadora de horas extras panamá». No devolvió sugerencias para las consultas probadas de calendario 2027, décimo 2027, salario mínimo 2027 o jubilados 2027; esto no prueba ausencia de demanda. Sugerencias evidencian formulaciones, no volumen ni origen exclusivo de Panamá. Los datos de Search Console siguen siendo los registros entregados, sin acceso directo para detectar consultas compartidas o canibalización real.

| Búsquedas o necesidad | URL preferente | Página complementaria y separación |
|---|---|---|
| calendario de pago 2027, Panamá, primer/segundo semestre, funcionarios, cuántas quincenas | `/guias/calendario-de-quincenas-2027/` | Fuente MEF/Contraloría para fechas oficiales; la tabla propia es orientativa. |
| pago CSS 2027, jubilados y pensionados, ACH o cheque | `/guias/calendario-de-quincenas-2027/` sección de fuentes | [CSS calendarios](https://www.css.gob.pa/descargas/calendarios/); no inventar cronograma ni publicar página vacía. |
| décimo tercer mes 2027, cuándo pagan, fechas, períodos, sector privado y público | `/guias/fechas-de-pago-del-decimo-tercer-mes/` | `/calculadoras/decimo-tercer-mes/` para estimar; reglas de sector público se distinguen, no se extrapolan. |
| calcular décimo proporcional, salario variable, descuentos | `/calculadoras/decimo-tercer-mes/` | Guía de fechas explica períodos; herramienta calcula. |
| salario mínimo por hora, actividad, distrito/región, 2027 | `/calculadoras/salario-minimo/` | Decreto 13 de 2025; no una tasa nacional única. |
| salario neto/quincenal, CSS, seguro educativo e ISR | `/calculadoras/salario-neto/` | `/guias/descuentos-del-salario-en-panama/` explica conceptos y ejemplos. |
| calcular liquidación, renuncia, despido, contrato de prueba | `/calculadoras/liquidacion-laboral/` | `/guias/renuncia-y-preaviso-en-panama/` explica renuncia; `/guias/prima-de-antiguedad-e-indemnizacion/` compara conceptos. |
| prima de antigüedad frente a indemnización | `/guias/prima-de-antiguedad-e-indemnizacion/` | Resultado aproximado en calculadora de liquidación, sujeto a condiciones. |
| vacaciones proporcionales, cómo calcular vacaciones | `/calculadoras/vacaciones/` | Liquidación cuando termina la relación; no duplicar una calculadora de vacaciones proporcionales. |
| horas extra, nocturnas, domingo, jornada mixta y feriados | `/calculadoras/horas-extras/` | `/guias/horas-extras-en-panama/` explica recargos y límites; se agregó enlace directo desde la calculadora. |
| feriados 2027, Carnaval, Semana Santa, días entre fechas y laborables | `/vida-cotidiana/dias-habiles-y-feriados/` | Guía de quincenas solo usa feriados como contexto de fechas de referencia. |

El mapa por página de las 43 URLs está en [AUDITORIA-PAGINAS.md](AUDITORIA-PAGINAS.md). En títulos editoriales y páginas institucionales, el objetivo de búsqueda es una hipótesis de utilidad y marca, no una propuesta de optimización masiva.

## Verificación adicional de fuentes

La [Gaceta Oficial 30438, Decreto Ejecutivo 13](https://www.gacetaoficial.gob.pa/storage/gacetas/2026/01/30438/GacetaNo_30438_20260106.pdf) identifica en sus considerandos el período 2026–2027; sus tasas rigen desde el 16 de enero de 2026. Se actualizó el título de la calculadora a 2026 y 2027 y se advierte comprobar posibles modificaciones. No se cambiaron tasas ni tabla. [DGI, tarifa](https://dgi.mef.gob.pa/DInforme/Tarifa) aporta el marco de ISR de personas naturales; [CSS, Ley 51](https://w3.css.gob.pa/wp-content/wdocs/LEY%2051%20jul%202021.pdf) recoge la contribución especial del décimo. La [Gaceta sobre décimo](https://www.gacetaoficial.gob.pa/storage/gacetas/2024/02/29975_A/103126.pdf) distingue los sectores. La revisión de fuentes no equivale a dictamen profesional ni acredita cada excepción y fórmula del sitio.

## Auditoría completa técnicamente realizada

- 43 URLs públicas del sitemap respondieron HTTP 200 sin redirección ni `X-Robots-Tag` restrictivo en la consulta; `robots.txt` permite rastreo y apunta al sitemap.
- Compilación local: 43 URLs, títulos y descripciones únicos, un H1 por página, canonical correspondiente y Open Graph de título/descripcion presentes; JSON-LD presente analizado sintácticamente. No se garantiza elegibilidad de resultados enriquecidos ni validez semántica total.
- Análisis estático de enlaces internos: no se detectaron destinos sin archivo entre URLs del sitemap y recursos locales. Se excluyeron parámetros, fragmentos, enlaces externos y contenido generado dinámicamente; no es comprobación exhaustiva de anclas.
- Chromium 360 × 780 en localhost: 43 páginas, sin desbordamiento horizontal ni controles visibles sin etiqueta detectados por la regla automática; no sustituye revisión manual, contraste completo, lector de pantalla o dispositivos físicos. Las mediciones locales no representan Core Web Vitals de usuarios.
- No se encontraron duplicados exactos de títulos/descripciones. Las parejas guía/calculadora de décimo, salario, horas extras y liquidación tienen intención explicativa frente a cálculo; se reforzaron enlaces y distinción, sin poder demostrar o descartar canibalización en las SERP sin datos por consulta y página.
- Se reforzaron enlaces desde décimo a fechas y quincenas, horas extras a su guía y feriados, y liquidación a prima/indemnización. Se respeta el enlace existente a renuncia.

Riesgos pendientes: datos reales de rendimiento/indexación y consultas por URL en Search Console; evaluación manual y legal de supuestos excepcionales de las calculadoras; auditoría de recursos y enlaces externos, variantes con parámetros y anclas; reglas de feriados sujetas a decretos; confirmación de normas antes del lanzamiento. No se creó contenido nuevo porque la necesidad de pagos ya está atendida y un calendario oficial completo no ha sido confirmado.

### Resultados de la continuación

- `npm run check`: 0 errores y 0 advertencias, 10 sugerencias; `npm test`: 344/344.
- `npm run build` y `verify:seo`: 45 páginas compiladas y 43 URLs del sitemap válidas.
- Playwright Chromium: 123/123; prueba adicional de enlaces y metadatos: 1/1 (el primer selector de prueba sobre `<title>` no devolvía texto y se corrigió a `toHaveTitle`).
- Aislamiento: 9/9; `check:app`, `build:app` y `verify:app` correctos; cuatro páginas privadas de app con CSP/noindex verificadas por el script.
- Cambios realizados después de la ejecución completa: únicamente la prueba adicional y esta documentación; se ejecutó la prueba adicional por separado.

## Revisión editorial final autorizada por el CEO

Consulta de fuentes oficiales el 1-12-2026: la [Procuraduría identifica el Decreto Ejecutivo 13 de 31-12-2025](https://infojuridica.procuraduria-admon.gob.pa/norma_screen.php?numsec=66662) y su vigencia desde el 16-01-2026; la [Gaceta 30438](https://www.gacetaoficial.gob.pa/storage/gacetas/2026/01/30438/GacetaNo_30438_20260106.pdf) recoge en sus considerandos la recomendación de tasas para 2026 y 2027. Se corrigió el texto que atribuía directamente ese período al decreto: ahora lo atribuye a la recomendación y pide comprobar modificaciones con MITRADEL. La tabla, tasas y fórmulas permanecen iguales. La vigencia futura debe comprobarse de nuevo antes de publicar.

- La guía de quincenas conserva su tabla orientativa y remite a MEF/Contraloría, CSS y al calendario institucional de UDELAS; su título y descripción dejan claro el carácter de referencia.
- La calculadora y guía del décimo conservan diciembre de 2026 para el sector privado e incorporan de forma explícita abril, agosto y diciembre de 2027. Se advierte que el sector público puede seguir otro calendario. La calculadora conserva el ejemplo y su motor; la guía explica fechas y períodos. No se crean páginas.
- Se incorporaron títulos y metadescripciones descriptivos sin garantizar CTR ni cómo Google mostrará los fragmentos. La comprobación sobre canibalización sigue pendiente de datos por consulta y página en Search Console.
- [MEF: calendarios del sector público](https://www.mef.gob.pa/transparencia/calendario-de-pago-del-sector-publico/), [CSS: calendarios de jubilados](https://www.css.gob.pa/descargas/calendarios/) y [Gaceta: distinción de décimo público y privado](https://www.gacetaoficial.gob.pa/storage/gacetas/2024/02/29975_A/103126.pdf). El calendario MEF/Contraloría del segundo semestre de 2026 se ofrece en PDF, pero su tabla no pudo extraerse de forma fiable en esta sesión; no se afirma una fecha concreta de pago público de diciembre de 2026.
