# BLS-CP-GROWTH-003 · Vigilancia diaria de fuentes oficiales

Objetivo: que no vuelva a pasar lo del calendario de pagos (página en vivo que decía «aún no publicado» cuando el MEF ya lo había publicado).

## Propuesta
Una tarea programada diaria (de lunes a viernes, por la mañana) que revise las fuentes del `docs/bls-cp-growth-001/REGISTRO-DE-FUENTES.md` y avise solo si algo cambió:
| Fuente | Qué buscar | Páginas afectadas |
|---|---|---|
| ASEP | Pliego tarifario de enero a junio de 2027 | Consumo eléctrico, nueva factura eléctrica |
| IFARHU | Apertura del concurso de becas 2027 | Becas IFARHU |
| Universidad de Panamá | Resultados de admisión, matrícula | Admisión UP |
| Gaceta Oficial | Decreto de Carnaval, feriados, salario mínimo | Calendario 2027, salario mínimo |
| Secretaría de Energía | Precios de combustible (cada 15 días) | Combustible por viaje |
| DGI | Fecha o prórroga de la declaración de renta | Renta 2027 |
| MEF | Calendario del segundo semestre de 2027 (esperado a mitad de año) | Calendario de quincenas, Calendario 2027 |
| MEDUCA | Cambios al calendario escolar | Calendario 2027, presupuesto escolar |

Reglas: la tarea solo lee y avisa; no edita ni publica. Cada cambio se propone en un PR y se publica con el visto bueno del CEO.

## Límite conocido
Desde estas sesiones, `www.mef.gob.pa` responde 403. Para el MEF, la tarea solo podrá detectar la noticia en medios o en el índice si es accesible; el documento en sí lo tendría que descargar el CEO, como el 23-12.

## Estado
La tarea programada la crea el chat principal con el visto bueno del CEO. No está creada.
