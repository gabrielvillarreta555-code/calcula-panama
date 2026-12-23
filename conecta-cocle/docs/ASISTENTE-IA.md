# Asistente con IA: diseño y costo (no activado)

Estado: **solo diseño.** No hay ninguna clave, servicio de pago ni llamada a IA en el código. Activarlo necesita el sí de Gabriel.

## Lo que ya hace el buscador sin IA

El motor de la 0.3 corre en el teléfono de la persona, gratis: entiende preguntas completas, sinónimos, plurales, errores de ortografía, «al por mayor», unidades y corregimientos. En la 0.4 también ignora calificativos como «buen», «mejor» o «cercano» («¿Dónde compro buen maíz?» encuentra maíz) y suma los lugares de datos públicos que podrían tenerlo. Para la mayoría de las preguntas esto alcanza.

## Para qué serviría la IA

Solo para **entender** preguntas que el motor no entiende («algo para que las gallinas pongan más», «lo que se le echa al techo para que no gotee»), traduciéndolas a productos del catálogo. **La IA nunca escribe nombres de negocios, precios ni ubicaciones:** devuelve solo identificadores del catálogo y filtros, y el resultado lo arma el motor con los datos que ya existen. Así no puede inventar tiendas.

```
Pregunta ──► motor local ──► ¿encontró algo? ── sí ──► resultados
                                   │ no
                                   ▼
                    función pequeña (Cloudflare Worker)
                    · guarda la clave fuera del sitio
                    · límite de preguntas por persona
                    · no guarda la pregunta
                                   ▼
                    modelo de IA con salida estructurada:
                    { productos: ["maiz", …], sector?, mayor? }
                                   ▼
                    el motor local responde con esos productos
```

Reglas: la pregunta solo sale del teléfono cuando el motor local no encontró nada, se avisa antes («Esta pregunta la entenderá un servicio de IA externo»), y no se guarda con datos de la persona.

## Cuánto costaría

Supuestos por pregunta: unos 1.500 tokens (pedazos de palabra) de entrada (instrucciones, los 29 productos y los 10 corregimientos) y unas 300 de salida.

| Opción | Precio por millón de tokens (entrada / salida) | Costo por pregunta | 1.000 preguntas | 10.000 preguntas |
|---|---|---|---|---|
| Claude Haiku 5.5 | $0.10 / $0.50 | ≈ $0.0003 | ≈ $0.30 | ≈ $3 |
| Gemini 2.5 Flash-Lite (pago) | $0.10 / $0.40 | ≈ $0.00027 | ≈ $0.27 | ≈ $2.70 |
| Gemini, nivel gratis | $0 | $0 | $0 | con límites; Google usa esos datos para mejorar sus productos |

- La función intermedia cabe en el plan gratis de Cloudflare Workers (100.000 peticiones al día).
- Como la IA solo se usa cuando el motor no entiende la pregunta, el número real de llamadas sería una fracción de las búsquedas.
- Precios leídos el 21 dic 2026 en la tabla de precios de Anthropic y en ai.google.dev; hay que confirmarlos antes de activar.
- Recomendación: no usar el nivel gratis de Gemini, porque las preguntas de la gente pueden llevar datos personales y ese nivel los usa para entrenar.

## Alternativa sin costo por pregunta

Un modelo pequeño de «parecido de frases» (embeddings) que corre en el navegador. No cuesta por pregunta, pero obliga a descargar decenas de MB, lo que en un celular con datos es caro y lento. Por eso no se recomienda para Penonomé ahora.

## Qué falta para activarlo

1. Sí de Gabriel y elegir proveedor.
2. Cuenta del proveedor y la clave, guardada solo en Cloudflare (nunca en el repositorio).
3. Un tope de gasto mensual en el proveedor.
4. Pruebas con 100 preguntas reales anotadas por Mare, para medir cuántas mejora.
