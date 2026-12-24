# Evidencia documental: calendario de pago del sector público, primer semestre de 2027

Condición 2 de la orden BLS-CP-SEO (22-12-2026): copia del documento oficial con su URL, fecha de consulta y hash SHA-256.

| Dato | Valor |
|---|---|
| Documento | MEF y Contraloría General de la República — Calendario de registro y pago de salarios, primer semestre del 2027 |
| URL oficial | https://www.mef.gob.pa/wp-content/uploads/2026/12/CALENDARIO-DE-PAGO-PRIMER-SEMESTRE-2027.pdf |
| Índice del MEF | https://www.mef.gob.pa/transparencia/calendario-de-pago-del-sector-publico/ |
| Copia | `MEF-calendario-pago-primer-semestre-2027.pdf` (esta carpeta) |
| SHA-256 | `c4aa18f66524ba2e6e0f7717c8ac9b503bdfd2e9e5d67fb68932066e1c48ff41` |
| Tamaño | 346 776 bytes, 1 página, PDF 1.4 |
| Metadatos del PDF | Creado con un escáner RICOH IM C2000; creación 01-12-2026 08:08:35 (UTC−5) |
| Firmas visibles | Lcdo. Vladimir Sáenz (Director General de Tesorería, MEF) y Lcdo. Héctor R. Sandoval B. (Director Nacional de Métodos y Sistemas de Contabilidad, Contraloría) |
| Cómo se obtuvo | El CEO lo descargó desde la URL oficial en su teléfono y lo adjuntó el 23-12-2026 a las 22:19 (hora de Panamá). Esta sesión no puede descargar de `www.mef.gob.pa` (la red responde 403). |

## Comprobaciones (24-12-2026)
1. **Autenticidad del contenido:** el PDF es el mismo documento que se vio en la URL oficial el 22-12-2026 con el navegador remoto (captura en la carpeta de evidencias del proyecto, `captura-pdf-mef-primer-semestre-2027.png`): mismo encabezado, mismas firmas y sello, misma nota al pie y la misma marca `/dag`.
2. **Las 48 fechas:** tercera lectura, esta vez sobre el PDF renderizado a 300 ppp. Las 48 fechas de pago (6 meses × 4 grupos × 2 quincenas) y el XIII mes aproximado del 19-02-2027 coinciden con `PUBLIC_PAY_2027_H1` en `src/data/public-pay-calendar.ts`. «Gastos de representación» tiene las mismas fechas que «Jubilados».
3. **Instituciones por grupo:** coinciden con `PUBLIC_PAY_GROUPS`.

Límite: los bytes vienen del teléfono del CEO, no de una descarga directa de esta sesión. El hash identifica esta copia; si el MEF reemplaza el archivo, el hash del nuevo será otro.
