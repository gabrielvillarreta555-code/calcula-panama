# BLS-DOC-001 · CP-ECON-005 · seguimiento del 10 de diciembre de 2026

**Fecha y hora de Panamá:** 10 de diciembre de 2026, 08:29 (UTC−5). **Responsable:** Codex. **Autorización:** orden del CEO de investigar del 7 al 10 de diciembre, documentar cada revisión y preparar cambios editoriales solo con datos verificados; no fusionar ni desplegar sin autorización. **Estado:** revisión realizada, artículo publicado sin cambios.

## Búsqueda y fuentes consultadas

Se revisó el [artículo publicado](https://calculapanama.com/economia/festival-sombrero-pintao-la-pintada/) (HTTP 200) y el expediente original de GitHub. Se buscaron variantes de «Festival Nacional del Sombrero Pintao 2026», «balance», «ventas», «visitantes», «ganancias», «inversión» y «presupuesto» en Google News RSS y DuckDuckGo Lite, con filtros para notas posteriores al 5 de diciembre y consultas dirigidas a MiCultura, MIDA, ATP y Contraloría. Google Search respondió HTTP 429; Bing RSS no devolvió resultados útiles para las consultas exactas. **Los resultados de búsqueda son vías para localizar documentos, no una prueba de cobertura exhaustiva.**

| Fuente original | Consulta del 10-12-2026 | Qué aporta y qué no aporta |
| --- | --- | --- |
| [TVN, cierre del XIV festival, 6-12-2026](https://www.tvn-2.com/nacionales/desfile-cocle-cultura-sombreo-pintao-la-pintada_1_2274225.html) | HTTP 200; copia HTML recibida de 550,861 bytes, SHA-256 `a954b8bed22b86c572715576107957d31ed085a8907150668be042647158768d` | Cita al artesano Emilio Pinto: las ventas estuvieron «un poco bajas» en los primeros días; menciona sombreros desde B/.45. Es testimonio y precio de oferta, **no** total de ventas, precio promedio, margen ni balance final. No presenta conteo auditado de visitantes. |
| [Destino Panamá, vía renovada, 9-12-2026](https://destinopanama.com.pa/2026/12/via-renovada-en-la-pintada-abrio-el-camino-al-festival-del-sombrero-pintao/) | HTTP 200; HTML de 172,231 bytes, SHA-256 `ec68981499641d06dca7547456d21d76ce0734e6e698aa79dc3963f59cc085c3` | Describe la llegada de «cientos de visitantes» sin método de conteo. Los B/.52.9 millones citados corresponden a **una obra vial**, no a inversión en organizar el festival. No se trasladan al artículo como financiación del evento. |
| [The Visitor Panamá, crónica de cierre, 6-12-2026](https://www.thevisitorpanama.info/esp/2026/12/06/festival-nacional-del-sombrero-pintao-celebro-el-orgullo-de-sus-tradiciones-y-folklore/) | HTTP 200; HTML de 108,027 bytes, SHA-256 `7bda694a53a4c86621fcd8cd6211967eb2ef57acb70dfde8017c68c814afc2f4` | Contexto cultural y presencia de artesanos y visitantes; sin balance monetario ni serie comparable. |
| [MIDA, inauguración del 5-12-2026](https://mida.gob.pa/2026/12/05/viceministro-del-mida-participa-en-la-inauguracion-de-la-feria-agricola-y-artesanal-del-sombrero-pintao/) | HTTP 503 en esta revisión; original enlazado en el expediente inicial | Documento de inauguración, no balance de cierre verificado en esta ejecución. |
| Búsquedas institucionales MiCultura, MIDA y ATP | Sus interfaces `wp-json/wp/v2/search` respondieron HTTP 503; la página anterior de MiCultura también respondió 503 | No se pudo descartar que publiquen balances fuera del alcance de las búsquedas disponibles. |

Los enlaces originales, fecha de consulta, tamaños y huellas SHA-256 permiten identificar las respuestas HTML observadas. No se redistribuyen íntegramente textos ajenos en este repositorio. La noticia de Mi Favorita de 2025, conservada en [la investigación inicial](INVESTIGACION.md), sigue siendo una declaración histórica y una expectativa; no acredita resultados de 2026.

## Matriz editorial de la edición 2026

| Indicador requerido | Evidencia verificable al corte | Decisión |
| --- | --- | --- |
| Visitantes registrados y procedencia | Solo descripciones cualitativas; sin método de conteo | No publicar total |
| Sombreros y otros productos vendidos | Testimonio de ventas bajas al inicio y precio desde B/.45; sin unidades ni caja total | No crear gráfico de ventas |
| Movimiento económico del festival | Sin balance ejecutado de gasto y ventas, con riesgo de doble conteo | No estimar como dato observado |
| Inversión pública y privada de la organización | La cifra vial de B/.52.9 millones tiene otro objeto | No atribuir la obra al presupuesto del festival |
| Ganancias de artesanos y comerciantes | Sin costos efectivos ni ingresos individuales comparables | No inferir utilidad neta |
| Turismo, hospedaje y transporte | Crónicas de asistencia sin estadística auditable | No publicar impacto cuantificado |

**Conclusión editorial:** sí hay cobertura posterior al festival, pero en las fuentes accesibles no se encontró un balance primario final de la edición 2026 que permita completar las seis gráficas solicitadas. Esta conclusión está limitada a las consultas descritas y no equivale a afirmar que el balance no exista. Las citas de TVN podrían añadirse como contexto cualitativo en una revisión futura, con atribución; el artículo actual ya explica el mecanismo económico y la falta de balances. No se cambia contenido, simulador, fotografías, fórmulas, metadatos ni producción en esta entrega.

## Continuidad para Dark

Se incorpora este registro a la rama `docs/cp-econ-005-seguimiento-2026-12-08` y al [PR #71](https://github.com/gabrielvillarreta555-code/calcula-panama/pull/71), junto a los registros separados del 7, 8 y 9. La próxima revisión, cuando las instituciones publiquen cifras, debe solicitar al municipio y al comité organizador el balance ejecutado, su método de conteo, contratos, número de puestos, ventas por rubro y costos; después contrastar con ATP, MICULTURA, MIDA y Panamá Compra. Guardar el documento primario y sus metadatos antes de modificar la página. El PR permanece en borrador, sin fusionar ni desplegar.
