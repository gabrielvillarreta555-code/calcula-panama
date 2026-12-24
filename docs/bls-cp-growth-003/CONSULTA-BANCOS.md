# BLS-CP-GROWTH-003 · Consulta «bancos»: impresiones sin clics

Estado: análisis, sin cambios en producción.

## Dato de partida (sin verificar contra el export)
Informe de Mare con capturas de Search Console: la consulta «bancos» tuvo 151 impresiones y 0 clics en una semana (datos hasta el 16-12-2026). En la captura de páginas del 21-12-2026 (24 h), `/economia/sistema-bancario/` tuvo 52 de 504 impresiones, la segunda página del sitio.

## Página que se posiciona (inferido)
`/economia/sistema-bancario/` es la única página del sitio cuyo título empieza por «Bancos»:
- Título: «Bancos en Panamá: cómo funcionan y cómo afectan tu crédito» (sin cambios desde que se creó; el PR #74 no lo tocó, comprobado en el historial).
- H1: «Cómo funcionan los bancos en Panamá, un centro financiero sin banco central».
- Contenido: análisis económico de 1 191 palabras (tipos de licencia, a quién prestan, liquidez sin banco central), con datos de la Superintendencia de Bancos.
- Etapa de publicidad: `never` (sección Economía, pendiente de que el CEO decida su etapa). Aunque tuviera clics, hoy no generaría ingresos.

Otras páginas que mencionan mucho «bancos»: la guía de deuda con tarjetas (20 menciones), cómo circula el dinero (16) y financiamiento de auto (11). Sin el export no se puede descartar que alguna también aparezca.

## Por qué hay impresiones sin clics (hipótesis, por orden de probabilidad)
1. **Intención distinta.** Quien busca solo «bancos» casi siempre quiere ir a un banco concreto: banca en línea, sucursal, horario o lista de bancos. La página es un análisis económico, así que Google la muestra pero la gente no la elige.
2. **Posición baja.** Para una palabra tan general compiten los propios bancos, la Superintendencia y directorios. Si la página aparece en la segunda página de resultados, suma impresiones sin clics.
3. **Feriados.** Diciembre tiene búsquedas de horarios bancarios en feriados, que la página no responde.

## Qué hace falta para confirmarlo
Search Console › Rendimiento › Resultados de búsqueda › filtro **Consulta contiene «bancos»**, últimos 28 días comparados con los 28 anteriores:
- pestaña **Páginas**: qué URL recibe esas impresiones;
- pestaña **Consultas**: las variantes exactas («bancos en panamá», «bancos abiertos hoy», «lista de bancos»…) con su **posición media**.

## Opciones (ninguna sin tu visto bueno)
| Opción | Efecto esperado | Cuándo |
|---|---|---|
| A. No tocar | Las impresiones sin clics no dañan la página; solo bajan el CTR del sitio | Recomendada hasta el export y la evaluación del PR #74 (16-01) |
| B. Añadir a la página una sección corta «Lista oficial de bancos en Panamá» que enlace al registro de la Superintendencia de Bancos | Responde la intención más común sin cambiar el título | Solo si el export confirma consultas tipo «lista de bancos» |
| C. Guía nueva de horarios bancarios en feriados 2027 | Captaría búsquedas de fechas (Carnaval, Semana Santa) | Solo si el export muestra esas consultas y hay fuente oficial (la Superintendencia publica los días de cierre) |

No se cambia el título: la orden prohíbe cambios generales de títulos antes del 16-01.
