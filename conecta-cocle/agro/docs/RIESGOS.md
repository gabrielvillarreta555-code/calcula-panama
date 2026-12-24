# Conecta Agro: análisis de riesgos

BLS-CC-AGRO-001 · Fase 6 · para auditoría de Dark · 24 de diciembre de 2026.

Probabilidad e impacto: alto, medio o bajo, según nuestro criterio. Dark puede cambiarlos.

| # | Riesgo | Prob. | Impacto | Cómo se reduce |
| --- | --- | --- | --- | --- |
| 1 | **Datos personales expuestos** (nombre, teléfono, finca) sin permiso | Media | Alto | Solo con AUTORIZO y código AUT-…; nunca ubicación exacta; registros de entrevistas solo en carpeta privada; la validación rechaza teléfonos reales sin autorización (Ley 81 de 2019). |
| 2 | **Registros de entrevistas en GitHub** (el repositorio es público) | Baja | Alto | Plantillas vacías en el repositorio; `.gitignore` para `registros-privados/`; los datos llenos viven solo en la carpeta privada del proyecto. |
| 3 | **Mercancía que ya no existe** sigue en pantalla | Alta sin caducidad | Medio | Caducidad automática por producto (2 a 30 días); aviso para responder SIGUE, VENDIDO o BORRAR. |
| 4 | **Estafas**: falso comprador o vendedor que pide adelanto, «enviame el pago y te mando el ganado» | Media | Alto | Conecta no maneja pagos; aviso visible «nunca pagues por adelantado a alguien que no conoces»; sello de verificación en palabras; botón para reportar con la referencia. |
| 5 | **Conflicto con intermediarios** que sienten que les quitan productores | Media | Medio | No presentarse como «contra el intermediario»; invitarlos como usuarios (transporte, compra al por mayor); medir antes de afirmar márgenes. |
| 6 | **El productor pierde a su comprador fijo** por probar otro canal | Baja | Alto para él | No empujar a nadie a cambiar; el kit pregunta qué le resuelve el intermediario (adelantos, contado). |
| 7 | **Productos con reglas sanitarias**: leche cruda, carne, queso artesanal, traslado de ganado | Media | Alto | Antes de publicar estas categorías, que Dark o Mare revisen las normas del MINSA y el MIDA (incluida la guía de movilización de ganado). Mientras tanto, el prototipo solo las muestra con datos ficticios. |
| 8 | **Precios publicados** usados para presionar al productor a la baja | Media | Medio | El precio es opcional; «A conversar» por omisión; no se publica un «precio de referencia» propio sin fuente oficial y fecha. |
| 9 | **La hipótesis es falsa**: los pequeños no tienen problemas para vender | Media | Alto para el proyecto | Fase 5 primero; criterio de corte (menos de 5 de 15 con un problema concreto) y cambiar de enfoque (transporte o insumos) sin rehacer el sistema. |
| 10 | **Sesgo de muestra**: solo se entrevista a quien ya va al mercado | Alta | Medio | Incluir ferias del norte y El Copé, y preguntar «¿conoce a alguien que no viene al mercado?». |
| 11 | **Carga de trabajo**: todo pasa por una persona que revisa a mano | Alta | Medio | Empezar pequeño (un distrito, pocos productos); medir horas por semana; automatizar solo cuando el volumen lo pida y el CEO lo apruebe. |
| 12 | **Brecha digital**: gente mayor sin teléfono inteligente o sin saldo | Alta | Medio | Registro asistido en persona y por audio; páginas de menos de 100 KB; WhatsApp como salida. |
| 13 | **Confusión con el Estado**: que crean que Conecta es del MIDA o del IMA | Baja | Medio | Decir siempre qué es Conecta (proyecto de Blue Labs); no usar logos oficiales. |
| 14 | **Publicaciones falsas o de mala fe** (precios inventados, competencia) | Media | Medio | Revisión manual en esta etapa; quitar con la referencia; registro de retiros como el de Conecta Coclé. |
| 15 | **Publicar por error** antes de la aprobación | Baja | Medio | El prototipo está fuera de la compilación del sitio; el armado exige datos ficticios; cualquier ruta nueva en producción espera el sí del CEO. |
| 16 | **Cifras mal leídas** de los PDF del INEC (tablas por distrito) | Media | Medio | Marcadas en los documentos para que Dark las coteje con el original. |

## Lo que queda fuera a propósito

- Pagos, comisiones y cuentas: no hay dinero pasando por Conecta, así que no hay riesgo de custodia ni de fraude financiero dentro de la plataforma.
- Dominio nuevo y aplicación Android: no se crean en esta etapa.
- Datos de terceros copiados de grupos de WhatsApp o Facebook: no se usan.

## Preguntas para Dark

1. ¿La Ley 81 de 2019 exige algo más para publicar el teléfono de una persona natural que su consentimiento por escrito por WhatsApp?
2. ¿Qué categorías conviene dejar fuera hasta revisar normas sanitarias (leche cruda, carne, queso)?
3. ¿Los días de caducidad propuestos son razonables?
4. ¿Las cifras de población 2023 por distrito (tomadas de una recopilación del censo) coinciden con el cuadro del INEC?
