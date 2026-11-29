# CP-SEO-002: expansión estratégica 2027 — informe de la entrega

- **Fecha:** 29 de noviembre de 2026.
- **Estado:** **sin publicar**; pendiente de aprobación. No hay PR abierto.
- **Ramas:**

  | Rama | Base | Contenido | Publicación prevista |
  |---|---|---|---|
  | `feat/cp-seo-002-expansion-2027` | `main` @ `00a879d` | Calculadora de renta, impuesto de inmueble, carnaval 2027 y este informe | Al aprobarse |
  | `feat/cp-seo-002-enero-2027` | La rama anterior | Actualización de 2027 | Del 1 al 5 de enero de 2027 |

- **Sin cambios:** diseño, privacidad (cálculo local, CSP estricta, sin analítica), publicidad desactivada y páginas del décimo (estables hasta el pago del 15 de diciembre).

---

## 1. Herramientas nuevas

### 1.1 Calculadora de declaración de renta de persona natural

- **URL:** `/impuestos/declaracion-de-renta/`.
- **Qué hace:**
  - Sigue el orden del instructivo oficial de la DGI: renta gravable, deducciones personales, renta neta gravable, impuesto del art. 700, retenciones y saldo a pagar o a favor.
  - Muestra la tasa efectiva y la marginal.
  - Indica cuánto reducen el impuesto las deducciones y a qué partidas se aplicó el tope legal.
  - Permite añadir dependientes con gastos escolares.

**Topes verificados en fuentes oficiales:**

| Deducción | Tope | Fuente |
|---|---|---|
| Cónyuges con declaración conjunta | B/.800 fijos | Código Fiscal, art. 709, num. 2 (Ley 8 de 2010, art. 25) |
| Gastos médicos y primas de seguro de hospitalización | Sin tope | Art. 709, num. 7 |
| Intereses hipotecarios de la vivienda principal | B/.15,000; no aplica a préstamos con interés preferencial | Art. 709, num. 5; instructivo de la DGI, línea 86 |
| Intereses de préstamos educativos y del IFARHU | Sin tope | Art. 709, num. 6 |
| Gastos escolares por dependiente | B/.3,600; sin tope si el dependiente tiene una discapacidad que le impide asistir a un aula regular | Ley 37 de 2018 (Gaceta Oficial 28541-B, copia de la DGI) y página de la DGI sobre gastos escolares |
| Fondos de jubilación | El 10% del ingreso bruto o B/.15,000, lo que sea menor | Ley 10 de 1993, art. 6; instructivo de la DGI, línea 91 |

**Comprobaciones adicionales:**
- Ninguna ley de 2019 a 2026 modifica los arts. 700 o 709 para personas naturales. Se revisó el listado de leyes de la DGI (Leyes 208, 254, 256, 257 y 280 de 2021; 337 de 2022; 401 y 412 de 2023; 438, 446 y 451 de 2024; 546 de 2026).
- La **Ley 526 de 2026** (Gaceta Oficial 30534-B) cambia el ISR de entidades con rentas pasivas extranjeras desde el período fiscal 2027. **No afecta a personas naturales.**

**Exclusiones declaradas en la página:**
- Donaciones.
- Gastos de representación.
- Arrastre de pérdidas.
- Incentivos especiales.
- Declaración estimada del año siguiente.

**Integración en el sitio:**
- Portada (3.7), colofón y directorio («Impuestos»).
- Buscador y sitemap.
- La guía de renta 2027 enlaza la calculadora y ahora detalla los topes, con dos fuentes nuevas en `legal.ts`: `dgiReturnGuide` y `law37of2018`.
- **Política:** `stage2`, porque pide ingresos y gastos personales.

**Ejemplo verificado:**
- **Datos:** salario de B/.30,000, B/.2,850 retenidos y B/.18,000 de intereses hipotecarios.
- **Deducción:** B/.15,000, el tope.
- **Resultado:** renta neta de B/.15,000, impuesto de B/.600 y **B/.2,250 a favor**.

### 1.2 Calculadora del impuesto de inmueble

- **URL:** `/impuestos/impuesto-de-inmueble/`.
- **Base legal:** Ley 66 de 2017 (Gaceta Oficial 28388-C, LEGISPAN) y la tabla vigente de la DGI.
- **Tarifas progresivas combinadas:**

  | Régimen | Tarifas |
  |---|---|
  | Vivienda principal o patrimonio familiar tributario (art. 766) | 0% hasta B/.120,000; 0.50% hasta B/.700,000; 0.70% del excedente |
  | Otros inmuebles (art. 766-A) | 0% hasta B/.30,000; 0.60% hasta B/.250,000; 0.80% hasta B/.500,000; 1% del excedente |

- **Exoneraciones:**
  - Primera compra de vivienda con valor catastral de B/.120,000 a B/.300,000, durante tres años (art. 766, parágrafo 1).
  - Vivienda principal de una persona con discapacidad, hasta B/.250,000 (art. 764, num. 12).
- **Pago (art. 786):**
  - Tres partidas: 30 de abril, 31 de agosto y 31 de diciembre.
  - Una sola partida si el impuesto no pasa de B/.10.
  - 10% de descuento si se paga hasta el último día de febrero.
  - 10% de recargo por partida pagada tarde.
- **Demanda estacional:**
  - Enero y febrero, por el descuento.
  - Abril, agosto y diciembre, por los vencimientos.
- **Integración en el sitio:** portada (4.6), colofón, `/vivienda/`, la calculadora de hipoteca y la guía de gastos de comprar vivienda.
- **Política:** `stage2`, porque son datos patrimoniales.

### 1.3 Carnaval y Semana Santa 2027

- **Dónde:** pregunta frecuente nueva en días hábiles y feriados.
- **Contenido:**
  - Martes de carnaval: 9 de febrero.
  - Viernes Santo: 26 de marzo.
  - Pascua: 28 de marzo.
- **Cálculo:** con las reglas de feriados ya verificadas.

**Capturas en iPhone 13:** `capturas/renta-resultado.png` y `capturas/inmueble-resultado.png`.

---

## 2. Actualización de 2027 (rama `feat/cp-seo-002-enero-2027`)

Preparada y probada, para publicar **del 1 al 5 de enero de 2027**, cuando ya se haya pagado el décimo de diciembre:

| Página | Cambio |
|---|---|
| Décimo tercer mes | Título «Décimo tercer mes 2027 en Panamá: calculadora y partidas». La sección y la pregunta de la partida de diciembre se sustituyen por la **primera partida del jueves 15 de abril de 2027** (período del 16-12-2026 al 15-4-2027), con ejemplos del mismo motor |
| Horas extras | Título con 2027 (las reglas no cambian) |
| Descuentos del salario | Título con 2027. CSS del 9.75% y Seguro Educativo del 1.25% sin cambios para el trabajador |
| Salario mínimo | Título, H1 y preguntas con 2027. **Verificado:** el Decreto Ejecutivo 13 de 2025 fija las tasas «que regirán para el periodo 2026 y 2027» (considerandos) |
| Días hábiles y feriados | Se retiran los feriados que quedaban en diciembre de 2026 |

**Pendiente para abril:** la guía «Cómo administrar el décimo» está escrita para la partida de diciembre. Se propone revisarla antes del 15 de abril.

---

## 3. Investigación: 30 oportunidades de búsqueda

### 3.1 Método y limitación

**Limitación:** el entorno no tiene acceso a herramientas de volumen de búsqueda. El proxy bloquea las sugerencias de Google, Bing y DuckDuckGo, y no hay exportación de Search Console.

**Por eso, la demanda se estimó cualitativamente** a partir de cuatro señales:
- estacionalidad y obligación legal;
- tamaño del público (asalariados, propietarios, padres, empleadores);
- cobertura reiterada en la prensa panameña;
- presencia de competidores.

**Escala:** de 1 (baja) a 5 (alta).
- **D:** demanda.
- **C:** competencia (5 significa mucha).
- **U:** utilidad.
- **V:** viabilidad: fuente oficial accesible y cálculo sin datos en vivo, porque la CSP bloquea las peticiones externas.

**Competidores identificados:**
- finiquitojusto.com y toptrabajos.com: liquidación, décimo y vacaciones.
- Rivermate: costo de un empleado, sin respaldo oficial.
- La calculadora oficial de pensiones de la CSS.
- No se encontró una calculadora panameña fiable de salario neto ni de impuesto de inmueble.

### 3.2 Matriz priorizada

| # | Oportunidad | Tipo | D | C | U | V | Prioridad y estado |
|---|---|---|---|---|---|---|---|
| 1 | Impuesto de inmueble | Calculadora | 4 | 2 | 5 | 5 | **Construida** |
| 2 | Calendario escolar 2027 (DE 43 de 2026: inicio el 1 de marzo, según la prensa) | Guía | 5 | 4 | 4 | 3 | **Alta, enero.** Falta leer el decreto en la Gaceta o en MEDUCA |
| 3 | Presupuesto de regreso a clases (lista y metas, con cifras del usuario) | Guía | 4 | 3 | 4 | 5 | **Alta, enero.** Reutiliza Modo Pasillo y metas de ahorro |
| 4 | Costo total de un empleado (CSS patronal, Seguro Educativo, riesgos profesionales, décimo y vacaciones) | Calculadora | 4 | 2 | 5 | 3 | **Alta, antes de abril de 2027,** cuando sube la cuota patronal (Ley 462). Verificar las tasas en el texto único de la Ley 51 (css.gob.pa) |
| 5 | Licencia de maternidad: 14 semanas (6 antes y 8 después del parto), fechas y quién paga | Calculadora de fechas y guía | 4 | 3 | 5 | 4 | **Alta.** Código de Trabajo disponible; verificar el subsidio en la Ley 51 |
| 6 | Courier: impuestos de importación por valor CIF | Calculadora | 4 | 3 | 5 | 2 | **Alta en cuanto se lea** la Resolución ANA 049 (ver la sección 4) |
| 7 | Requisitos para jubilarse 2027 (57/62 años, 240 cuotas, subsistemas de la Ley 462) | Guía | 5 | 4 | 4 | 3 | Media. Sin calculadora de pensión: la fórmula es compleja y la CSS ya tiene la suya |
| 8 | Interés compuesto y depósito a plazo fijo | Calculadora | 4 | 4 | 4 | 5 | Media. Fórmula matemática, sin norma; tráfico todo el año |
| 9 | Salario por hora, por quincena y por mes | Calculadora | 4 | 3 | 4 | 5 | Media. Reutiliza el salario mínimo; vigilar la canibalización con salario neto |
| 10 | Ganancia de capital por venta de inmueble (adelanto del 3% o tarifa del 10%) | Calculadora | 3 | 2 | 4 | 4 | Media. Código Fiscal, art. 701, lit. a; formulario 107 de la DGI |
| 11 | ITBI: impuesto de transferencia (2% general y escala de la Ley 546) | Calculadora | 3 | 2 | 4 | 4 | Media. El motor ya existe en la guía de gastos |
| 12 | Jornada nocturna y mixta, y recargos | Guía | 3 | 3 | 4 | 5 | Media. Código de Trabajo ya verificado |
| 13 | Cuota de la CSS del trabajador independiente (9.36% IVM más enfermedad y maternidad) | Calculadora | 3 | 2 | 4 | 2 | Media. Falta la tasa de enfermedad y maternidad oficial |
| 14 | Retención de ISR a independientes y servicios profesionales | Guía | 3 | 2 | 4 | 3 | Media |
| 15 | Préstamo personal con FECI y descuento directo | Ampliación de Préstamos | 3 | 3 | 4 | 3 | Media. Verificar la Ley 4 de 1994 (FECI) |
| 16 | Alquiler: depósito, aumentos y desahucio | Guía | 3 | 2 | 4 | 3 | Media. Verificar el texto vigente de la Ley 93 de 1973 |
| 17 | Impuesto de circulación y placa 2027 | Guía | 5 | 3 | 4 | 2 | Media. Tarifas municipales sin fuente oficial accesible (Municipio de Panamá) |
| 18 | PASE-U 2027: montos y requisitos (B/.270, 360 y 450 al año, según la prensa) | Guía | 5 | 4 | 4 | 2 | Media. Falta la fuente oficial del IFARHU |
| 19 | Calendario de pago a jubilados y pensionados de la CSS | Guía | 5 | 4 | 3 | 2 | Baja. Se publica mes a mes y exige mantenimiento |
| 20 | Prima de antigüedad (calculadora específica) | Calculadora | 4 | 4 | 4 | 5 | Baja. Ya la cubren la liquidación y la guía; riesgo de canibalización |
| 21 | Vacaciones proporcionales al renunciar | Mejora de contenido | 4 | 4 | 4 | 5 | Baja. Ampliar la página existente, no crear otra |
| 22 | Indemnización por despido injustificado | Mejora de contenido | 4 | 4 | 4 | 5 | Baja. Ya existe la guía |
| 23 | Precio del combustible semanal | Guía | 5 | 3 | 3 | 2 | Baja. Resolución semanal de la Secretaría de Energía; mantenimiento manual. La calculadora usa el precio que escribe el usuario |
| 24 | Canasta básica | Guía | 4 | 3 | 3 | 2 | Baja. Dato mensual del MICI o la ACODECO |
| 25 | Tarifa y subsidio eléctrico | Calculadora | 4 | 3 | 4 | 2 | Baja. Pliegos tarifarios de la ASEP complejos |
| 26 | Becas del IFARHU 2027 | Guía | 4 | 4 | 3 | 2 | Baja |
| 27 | Programas sociales («120 a los 65» y otros): fechas | Guía | 4 | 4 | 3 | 2 | Baja. Cambian a menudo |
| 28 | Calculadora de porcentajes | Calculadora | 5 | 5 | 3 | 5 | Baja. No es específica de Panamá |
| 29 | Días entre fechas y edad | Calculadora | 4 | 5 | 3 | 5 | Baja. La página de días hábiles cubre la intención |
| 30 | Fondo de cesantía | Guía | 2 | 2 | 3 | 3 | Baja |

### 3.3 Herramientas con tráfico durante todo el año

1. **Costo de un empleado:** pymes, todo el año, con un pico en abril de 2027.
2. **Licencia de maternidad.**
3. **Interés compuesto y plazo fijo.**
4. **Salario por hora, quincena y mes.**
5. **Courier:** todo el año, con un pico de noviembre a diciembre.
6. **Impuesto de inmueble:** picos en febrero, abril, agosto y diciembre.
7. **Declaración de renta:** pico de enero a abril.

---

## 4. Documentación pendiente: vías oficiales

| Documento | Resultado | Siguiente paso |
|---|---|---|
| **DGI: deducciones del ISR** | **Resuelto.** Instructivo de la declaración de persona natural (líneas 84 a 108), Ley 37 de 2018, página y preguntas frecuentes de gastos escolares, página de inmuebles. Todo de `dgi.mef.gob.pa` | El instructivo publicado es de 2020; confirmar en e-Tax 2.0 en marzo que el formulario no cambió |
| **ANA: régimen courier** | `www.ana.gob.pa` ya es accesible. Sus publicaciones sobre courier son listas de empresas autorizadas (junio y noviembre de 2026), no normas. Se localizó la **Resolución ANA 049** del régimen de entrega rápida en `tramites.ana.gob.pa/Portal_Registro/docs/resolucion049Courier.pdf`. Con tu aprobación se añadieron al entorno `tramites.ana.gob.pa` e `infojuridica.procuraduria-admon.gob.pa`, pero **la descarga la bloquearon los permisos de esta sesión**; no se intentó otra vía | Autorizar la descarga en la próxima sesión, o facilitar el PDF. Con él se puede construir la calculadora de courier |
| **Ley 468 de 2025 (tramos 1 y 2)** | La Gaceta Oficial (`storage/gacetas/2025/04/30264_A/...`) responde con la protección Incapsula: **no se eludió**. El espejo oficial de la Procuraduría (`gacetas.procuraduria-admon.gob.pa`) es accesible, pero exige el nombre exacto del archivo, que figura en el índice de Infojurídica (host añadido; consulta pendiente de permiso). LEGISPAN no tiene la ley | 1) Consultar Infojurídica (Gaceta 30264-A) para obtener el archivo del espejo; 2) o facilitar el PDF. El modo preferencial sigue desactivado |
| **Calendario escolar 2027 (DE 43 de 2026)** | La prensa indica que el decreto cambió el inicio de clases al 1 de marzo de 2027 | Leerlo en el espejo de la Procuraduría o en `www.meduca.gob.pa` (permitido) antes de publicar la guía |

---

## 5. Pruebas (rama de la expansión)

| Prueba | Resultado |
|---|---|
| vitest | **361/361**: 9 nuevas de renta y 8 de inmueble, con cálculos a mano |
| e2e en Chromium | **126/126**: dos pruebas nuevas en móvil (renta con topes, dependientes y saldo; inmueble con regímenes, exoneraciones y partidas). Navegación completa de todas las rutas |
| Aislamiento | 9/9 |
| `astro check` | 0 errores y 0 avisos |
| `verify:seo` | **45 URLs** |
| `verify:app` | Correcto |
| Auditoría de metadatos (45 páginas) | Ningún título de más de 60 caracteres ni descripción de más de 160; sin duplicados; JSON-LD válido; un único H1 |
| Peticiones de red en las calculadoras nuevas | 0 |
| Rama de enero | vitest 361/361, e2e 126/126, `astro check` sin errores |
| Firefox y Safari | En la CI del PR, cuando se autorice |

---

## 6. Decisiones que necesito

1. **Aprobar la publicación** de `feat/cp-seo-002-expansion-2027`: PR, CI en los tres motores, fusión y verificación en producción.
2. **Aprobar la publicación de enero** (`feat/cp-seo-002-enero-2027`), del 1 al 5 de enero de 2027.
3. **Permitir la descarga** de la Resolución ANA 049 y la consulta de Infojurídica en la próxima sesión, o facilitar los PDF de esa resolución y de la Ley 468.
4. **Orden del siguiente ciclo propuesto:**
   1. Calendario escolar y presupuesto de regreso a clases (enero).
   2. Costo de un empleado (antes de abril).
   3. Licencia de maternidad.
   4. Courier (cuando se lea la resolución).
   5. Interés compuesto y plazo fijo.
5. **Exportación de Search Console** (páginas y consultas) para sustituir la demanda estimada por datos reales.
