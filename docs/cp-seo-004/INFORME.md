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
