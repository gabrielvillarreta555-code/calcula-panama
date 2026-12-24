# Registro de solicitudes de corrección y retiro

Orden de Gabriel del 24 de diciembre de 2026: «Implementar un registro de solicitudes de corrección y eliminación».

## Cómo llega una solicitud

Cada ficha de `/lugares/…` tiene dos botones que abren el correo de contacto (el Gmail que Gabriel autorizó) con la referencia ya escrita:

- **Reportar un dato incorrecto:** asunto «Corrección en Conecta Coclé: <negocio>».
- **Pídenos que quitemos esta ficha:** asunto «Quitar ficha de Conecta Coclé: <negocio>».

La página `/reportar/` tiene el mismo correo para quien llegue sin ficha. `verificar-seo.mjs` falla si alguna ficha no tiene los dos botones, y en la compilación que se publica (`npm run verificar:publicado`, la que corre el despliegue) también si el retiro no lleva a un correo o formulario real.

## Cómo se anota

El registro es `src/data/solicitudes.json`, en un repositorio **público**. Por eso guarda solo:

| Campo | Ejemplo |
|---|---|
| `id` | `SOL-2026-001` |
| `recibida` | `2026-12-24` |
| `ficha` | `osm-node-12051882239` |
| `tipo` | `correccion`, `retiro` o `reclamo` |
| `medio` | `correo`, `whatsapp`, `formulario` o `en-persona` |
| `estado` | `recibida`, `en-revision`, `aplicada` o `rechazada` |
| `resuelta` | fecha, solo si está aplicada o rechazada |
| `nota` | opcional, 160 caracteres, sin correos ni teléfonos |

Nunca nombres, correos, teléfonos ni el texto del mensaje: eso se queda en el Gmail. El validador (`src/lib/registro-solicitudes.mjs`) rechaza cualquier otro campo y cualquier nota que parezca un correo o un teléfono, y la compilación de producción falla si el registro no es válido.

```bash
# Nueva solicitud
npm run registrar:solicitud -- --tipo retiro --ficha osm-node-123 --medio correo
# Pasarla a revisión
npm run registrar:solicitud -- --cerrar SOL-2026-001 --estado en-revision
# Cerrarla
npm run registrar:solicitud -- --cerrar SOL-2026-001 --estado aplicada
```

Un **retiro aplicado** añade la ficha a `retiradas` en `publico.json`: deja de publicarse en el siguiente despliegue y no vuelve aunque se importe de nuevo OpenStreetMap. El validador falla si un retiro figura como aplicado y la ficha sigue publicada.

## Plazo

Para retiros, el objetivo es aplicarlos en el siguiente despliegue después de leer el correo. Para correcciones, se revisa con el dueño antes de cambiar la ficha.
