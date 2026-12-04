# Herramientas propuestas, sin implementación

Primero revisar los 12 simuladores económicos descritos en CP-ECON-002 y los módulos de Penonomé. Una función similar se amplía o enlaza; no se duplica. Todo resultado debe ser estimativo y mostrar supuestos, sin cuentas, servicios pagos ni carga de importes personales al servidor.

| Propuesta | Valor y cálculo orientativo | Reutilización | Esfuerzo / condición |
|---|---|---|---|
| Presupuesto escolar anual | Gastos únicos + suma de cuotas y gastos recurrentes por meses. Evitar sumar dos veces una cuota incluida en inscripción. | Mi Quincena, Meta de ahorro y Modo Pasillo; evaluar primero un ejemplo preconfigurado sin nueva herramienta. | Bajo-medio; ECON-025/026; no precargar F18 hasta aclarar edición. |
| Costo total de carrera | Suma de créditos × tarifa del período, matrícula, materiales, transporte y vivienda; rango para escenarios de duración. | Meta de ahorro y calculadora de préstamos para financiación; no reemplazar sus fórmulas. | Medio; ECON-027/035; obtener aranceles por programa y sede. |
| Punto de equilibrio de puesto ferial | Costos fijos / (precio unitario − costo variable). Para varios productos usar mezcla explícita; si margen ≤ 0, no hay equilibrio finito. | Componentes financieros; precio por unidad como apoyo, no duplicar su propósito. | Medio; ECON-002/007; validar permisos, unidades y tratamiento de merma. |
| Presupuesto de visita a feria | Entradas + transporte + alojamiento + alimentación + reserva elegida. | Combustible por viaje y dividir la cuenta; preferir enlaces con valores explícitos si están soportados y probados. | Bajo; ECON-006; tarifas confirmadas o introducidas por usuario. |
| Comparador de revisiones macro | Tabla interactiva de organismo, edición, horizonte y supuesto; no promediar pronósticos como consenso oficial. | Gráficos y simulador de perspectivas-2027 existentes. | Medio; ECON-039/041; series originales, sin probabilidad inventada. |
| Explorador provincial | Selector de provincia y año en serie compatible; participación nominal o variación real según indicador. | Observatorio regional y `src/data/regiones/`; no inferir PIB municipal. | Medio-alto; ECON-009–017/047; datos revisados y tabla descargable. |
| Plan de reserva estacional | Flujo mensual elegido y reserva necesaria para cubrir déficits acumulados, sin sugerir rendimientos garantizados. | Extender escenarios de Mi Quincena/Meta de ahorro antes de proponer URL nueva. | Medio; ECON-020; definir reglas de saldo inicial, deuda y meses sin ingresos. |
| Comparador de movilidad para estudiar | Suma de pasajes o gasto de automóvil, alquiler y tiempo declarado; valorar tiempo solo si el lector elige hacerlo. | Herramientas de vehículos, vivienda y presupuesto. | Bajo-medio; ECON-014/028/031; cotizaciones con fecha. |

No se desarrolló ninguna herramienta. Antes de aprobar una, comprobar equivalencia funcional en `src/lib`, `src/scripts`, catálogo de herramientas y PR abiertos. Mantener separada la intención de la guía (entender) y la calculadora (resolver con datos del usuario).
