# Datos y permisos: cómo publicar un negocio real

Conecta Coclé publica un negocio solo cuando el negocio lo pidió y autorizó por escrito cada dato de contacto. Esto responde al ajuste 3 del CEO y a la Ley 81 de 2019 de protección de datos personales de Panamá (reglamentada por el Decreto Ejecutivo 285 de 2021), que pide que el consentimiento se pueda demostrar. Muchos números de negocios pequeños son números personales.

> Esto es una guía práctica, no asesoría legal. Antes de publicar el primer negocio real conviene que un abogado revise el texto de autorización y la política de privacidad.

## Pasos

1. **Solicitud.** El negocio llena el formulario de registro (ver `FORMULARIOS.md`).
2. **Autorización escrita.** El formulario incluye una casilla por cada dato (WhatsApp, teléfono, ubicación, fotos) y una declaración de que la persona representa al negocio. La respuesta del formulario, con su fecha, es la prueba. Guárdala **fuera del repositorio** (por ejemplo, en la hoja de respuestas del formulario).
3. **Referencia.** Asigna una referencia `AUT-AAAA-NNN` (por ejemplo `AUT-2026-001`) y anótala en la hoja de respuestas.
4. **Confirmación.** Llama o escribe al negocio para confirmar los datos.
5. **Ficha.** Agrega el negocio a `src/data/negocios.json` con `autorizacion.referencia`, `autorizacion.fecha` y `autorizacion.campos` (solo los datos autorizados).
6. **Revisión.** `npm run validar:datos` debe decir que todo es válido. Si falta un permiso, la compilación se detiene.

## Ejemplo de ficha de producción

```json
{
  "id": "cc-2026-001",
  "slug": "nombre-del-negocio",
  "nombre": "Nombre del Negocio",
  "categoria": "restaurantes-y-fondas",
  "sector": "penonome-cabecera",
  "referencia": "Punto conocido cercano",
  "descripcion": "Una o dos frases (máximo 300 caracteres).",
  "productos": ["sancocho", "almuerzo ejecutivo"],
  "horario": [{ "dias": "Lunes a viernes", "horas": "11:00 a. m. a 3:00 p. m." }],
  "pagos": ["Efectivo", "Yappy"],
  "entregas": "Entregas en la cabecera",
  "contacto": { "whatsapp": "5076XXXXXXX" },
  "ubicacion": { "lat": 8.5187, "lng": -80.3573 },
  "actualizado": "2026-12-20",
  "confirmacion": { "fecha": "2026-12-20", "medio": "Llamada al negocio" },
  "autorizacion": { "referencia": "AUT-2026-001", "fecha": "2026-12-20", "campos": ["whatsapp", "ubicacion"] }
}
```

- `contacto.whatsapp`: 507 + celular de 8 dígitos que empieza en 6.
- `contacto.telefono`: 507 + 7 dígitos (fijo) u 8 (celular).
- `ubicacion`: coordenadas dentro de Coclé o `mapsUrl` de Google Maps.
- `fotos`: lista de rutas (aún sin uso en la 0.1); exige `"fotos"` en `autorizacion.campos`.
- `sector`: uno de los 10 corregimientos de `sectores.json`. El barrio o punto exacto va en `referencia`.
- No existen campos de reseñas, calificaciones ni datos del dueño: la validación los rechaza.

## Sectores

Corregimientos del distrito de Penonomé según el listado de AMUPA (2019): Penonomé (cabecera), Cañaveral, Coclé, Chiguirí Arriba, El Coco, Pajonal, Río Grande, Río Indio, Toabré y Tulú. Si se crean corregimientos nuevos, se agregan a `sectores.json`.

## Retiro de un negocio

Si un negocio pide salir, se borra su entrada de `negocios.json`, se recompila y se anota la fecha del retiro junto a su autorización (fuera del repositorio).

## Fichas viejas

A los 6 meses sin actualizar, la ficha muestra un aviso. Para quitarlo, confirma los datos con el negocio y cambia `actualizado` (y `confirmacion`).
