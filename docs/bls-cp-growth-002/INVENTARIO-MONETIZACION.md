# BLS-CP-GROWTH-002 · Inventario de páginas para monetización

Fuente: `src/data/ad-policy.json` en `main` (commit 116c410), 24 de diciembre de 2026. La publicidad sigue apagada (`active: false`).

## Respuesta corta: 29 páginas hoy, 44 como máximo después

- **29 páginas (stage1)** pueden llevar anuncios en cuanto AdSense apruebe el sitio y el CEO autorice activarlo. No piden datos personales.
- **15 páginas (stage2)** son calculadoras que piden salario, deudas, notas u otros datos personales. No llevan anuncios mientras la calculadora corra en la misma página. Podrían monetizarse más adelante si la calculadora se aísla en otro origen, como se hizo con Mi Quincena (app.calculapanama.com). Eso es un desarrollo aparte que necesita autorización. Por eso se habló de «44 en monetización progresiva»: 29 ahora y 15 solo después de aislarlas.
- **52 páginas (never)** no llevan anuncios: Economía (hasta que el CEO decida su etapa), Observatorio de Penonomé, las guías ciudadanas de BLS-CP-EXP-001 y BLS-CP-EST-001, legales e institucionales, error 404 y ensayo interno.

## Conciliación: 96 páginas con política frente a 94 URL en el sitemap

La diferencia es intencional: 96 = 94 URL del sitemap + `/404/` (página de error) + `/ensayo/traslado-quincena/` (ensayo interno con `noindex`). Una prueba exige que cada página pública tenga política, aunque no esté en el sitemap.
Conecta Coclé (`/conecta-cocle/`) tiene su propio sitemap y su propio sitio, sin publicidad, y Mi Quincena vive en `app.calculapanama.com`: ninguno de los dos cuenta en estas 96.

## Tráfico (único dato por página disponible)

Captura de Search Console del 21 dic 2026, últimas 24 h, pestaña Páginas: 504 impresiones; solo se ven las 10 primeras de 41 páginas. Son impresiones de un día, no clics.

| Grupo | Impresiones | % |
|---|---:|---:|
| 29 con anuncios posibles | 254 | 50.4 % |
| 15 excluidas por datos personales | 78 | 15.5 % |
| nunca | 52 | 10.3 % |
| fuera de las 10 primeras (sin detalle) | 120 | 23.8 % |

Con el export de Search Console de 28 días se recalcula por clics. Para la meta de USD 20 al mes importan los clics de las 29 páginas stage1.

## Las 29 páginas que pueden llevar anuncios

| Página | Título | Impresiones 21 dic (24 h) |
|---|---|---:|
| `/` | Calcula Panamá: calculadoras gratis de salario, décimo y más | 31 |
| `/guias/` | Guías de trabajo, impuestos y finanzas en Panamá | — |
| `/guias/descuentos-del-salario-en-panama/` | ¿Cuánto te descuentan del salario en Panamá? CSS e ISR | — |
| `/guias/fechas-de-pago-del-decimo-tercer-mes/` | Décimo tercer mes 2026 y 2027 en Panamá: fechas de pago | 30 |
| `/guias/prima-de-antiguedad-e-indemnizacion/` | Prima de antigüedad e indemnización en Panamá: cálculo | — |
| `/herramientas/` | Herramientas y calculadoras gratuitas · Calcula Panamá | — |
| `/compras/` | Compras y gastos · Calcula Panamá | — |
| `/compras/precio-por-unidad/` | Comparador de precio por kilo, libra o litro en Panamá | — |
| `/compras/descuentos-y-promociones/` | Calculadora de descuentos, 2x1 y 3x2 en Panamá | — |
| `/vehiculos/combustible-por-viaje/` | Calculadora de combustible por viaje en Panamá | 24 |
| `/vida-cotidiana/consumo-electrico/` | Calculadora de consumo eléctrico en kWh en Panamá | 25 |
| `/impuestos/itbms/` | Calculadora de ITBMS en Panamá: 7%, 10% y 15% | — |
| `/compras/dividir-la-cuenta/` | Dividir la cuenta y la propina: calculadora | — |
| `/guias/horas-extras-en-panama/` | Horas extras en Panamá: recargos del 25%, 50% y 75% | — |
| `/guias/itbms-en-panama/` | ITBMS en Panamá: tarifas del 7%, 10% y 15% y cómo calcularlo | — |
| `/vida-cotidiana/dias-habiles-y-feriados/` | Días hábiles y feriados de Panamá: calculadora | — |
| `/calculadoras/salario-minimo/` | Salario mínimo Panamá 2026–2027: tabla y calculadora | 10 |
| `/guias/calendario-de-quincenas-2027/` | Calendario de pago 2027 en Panamá: quincenas y Gobierno | 134 |
| `/guias/calendario-2027-panama/` | Calendario 2027 de Panamá: feriados, Carnaval y pagos | — |
| `/guias/como-administrar-el-decimo/` | Cómo administrar el décimo tercer mes en Panamá | — |
| `/guias/gastos-de-comprar-vivienda/` | Gastos de comprar vivienda en Panamá: abono, cierre e ITBI | — |
| `/vivienda/` | Vivienda en Panamá: hipoteca, capacidad de compra y alquiler | — |
| `/guias/renuncia-y-preaviso-en-panama/` | Renuncia en Panamá: preaviso de 15 días y qué te pagan | — |
| `/guias/declaracion-de-renta-2027/` | Declaración de renta 2027 en Panamá: plazos y deducciones | — |
| `/guias/deuda-con-tarjetas-de-credito-en-panama/` | Deuda con tarjetas de crédito en Panamá: cifras 2026 | — |
| `/guias/interes-de-tarjeta-de-credito-en-panama/` | ¿Cuánto interés cobra una tarjeta de crédito en Panamá? | — |
| `/guias/pagar-solo-el-minimo-de-la-tarjeta/` | ¿Qué pasa si solo pagas el mínimo de tu tarjeta? Ejemplo | — |
| `/guias/cuanto-cuesta-financiar-un-auto-en-panama/` | ¿Cuánto cuesta financiar un auto en Panamá? Ejemplos | — |
| `/guias/como-calcular-los-intereses-de-una-deuda/` | ¿Cómo calcular los intereses de una deuda bancaria? | — |

## Las 15 excluidas por datos personales

| Página | Título | Impresiones 21 dic (24 h) |
|---|---|---:|
| `/calculadoras/salario-neto/` | Calculadora de salario neto Panamá: descuentos de CSS e ISR | — |
| `/calculadoras/decimo-tercer-mes/` | Calculadora del décimo tercer mes en Panamá 2026 y 2027 | — |
| `/calculadoras/horas-extras/` | Calculadora de horas extras Panamá: noche, domingo y feriado | — |
| `/calculadoras/vacaciones/` | Calculadora de vacaciones Panamá: días acumulados y pago | — |
| `/calculadoras/liquidacion-laboral/` | Calculadora de liquidación laboral Panamá: renuncia, despido | — |
| `/finanzas/calculadora-prestamos/` | Calculadora de préstamos en Panamá: cuota e intereses | 44 |
| `/finanzas/meta-de-ahorro/` | Calculadora de metas de ahorro por quincena en Panamá | 21 |
| `/vehiculos/financiamiento-de-auto/` | Calculadora de financiamiento de auto en Panamá | 13 |
| `/vehiculos/costo-mensual-de-un-auto/` | Costo mensual de un auto en Panamá: calculadora | — |
| `/educacion/promedio-de-notas/` | Calculadora de promedio de notas y nota necesaria | — |
| `/compras/modo-pasillo/` | Modo Pasillo: calculadora de compras del supermercado | — |
| `/finanzas/tarjeta-de-credito/` | Tarjeta de crédito en Panamá: intereses y pago mínimo | — |
| `/vivienda/calculadora-de-hipoteca/` | Calculadora de hipoteca en Panamá: abono, letra y gastos | — |
| `/vivienda/capacidad-de-compra/` | ¿Cuánta vivienda puedo pagar? Calculadora en Panamá | — |
| `/vivienda/alquilar-o-comprar/` | ¿Alquilar o comprar vivienda en Panamá? Calculadora | — |

