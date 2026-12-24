# Conecta Agro: modelo de datos

BLS-CC-AGRO-001 · Fase 2 · 24 de diciembre de 2026.

Las reglas de este documento están programadas en `agro/lib/agro.mjs` (función `validar`) y probadas en `agro/pruebas/agro.prueba.mjs`. El ejemplo completo con datos ficticios está en `agro/datos/ficticios.json`.

## Principios

1. **Nada se publica sin contacto autorizado.** Cada publicación lleva `contactoAutorizado: true`, y en producción un teléfono solo se muestra con un código de autorización registrado (`AUT-AAAAMMDD-NNN`), igual que en Conecta Coclé (Ley 81 de 2019 de protección de datos personales).
2. **Nunca la ubicación exacta de una finca.** Solo distrito y corregimiento. Si alguien quiere un punto de entrega, se pone un lugar público («frente a la escuela de Pajonal»).
3. **Todo tiene fecha de actualización.** Y lo que caduca, caduca solo.
4. **Lo ficticio se marca.** En el prototipo, cada registro lleva `ficticio: true` y teléfonos que no existen (`5070000xxxx`). El armado del prototipo se niega a trabajar con datos sin esa marca.
5. **Los registros privados de entrevistas no viven aquí.** Van en la carpeta privada del proyecto, nunca en GitHub.

## Catálogo de productos (`CATALOGO`)

| Campo | Tipo | Ejemplo | Para qué |
| --- | --- | --- | --- |
| `id` | texto | `maiz-nuevo` | Identificador fijo |
| `nombre` | texto | Maíz nuevo (mazorca) | Lo que se muestra |
| `grupo` | texto | `granos` | Filtros: granos, raíces, frutas, hortalizas, aves, leche, ganado, insumos, servicios |
| `unidades` | lista | `ciento`, `unidad`, `saco` | Unidades válidas para ese producto |
| `dias` | número | 3 | Días de vida de una publicación sin confirmar |
| `sinonimos` | lista | mazorca, elote, maíz tierno | Para el buscador |

Hay 21 productos: maíz nuevo, maíz seco, arroz, frijol y guandú, yuca, ñame, otoe, naranja, plátano y guineo, otras frutas, legumbres y hortalizas, huevos, aves, leche, queso, ganado vacuno, cerdos y ovejas, semillas, abonos, herramientas y transporte.

Unidades: quintal, saco, ciento, libra, docena, cubeta (30 huevos), botella, galón, unidad, cabeza, racimo, caja y viaje.

## Productor (directorio)

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `id` | sí | `p-01`; transportistas `t-…`; proveedores de insumos `i-…` |
| `nombre` | sí | Nombre para mostrar; puede ser el de la finca o el grupo |
| `tipo` | sí | `productor`, `asociacion`, `transportista`, `proveedor` |
| `distrito` | sí | Uno de los seis de Coclé |
| `corregimiento` | sí | Texto |
| `productos` | sí | Lista de ids del catálogo |
| `entrega` | sí | `finca`, `punto`, `mercado`, `transporte` |
| `contacto.whatsapp` | no | Solo con autorización registrada |
| `contacto.autorizacion` | si hay teléfono | `AUT-20270125-001` |
| `verificado` | sí | `visita`, `whatsapp`, `sin-verificar` |
| `registro` | sí | `asistido`, `whatsapp`, `feria` |
| `revisado` | en producción (aún no programado) | Fecha de la última revisión; la ficha se vuelve a confirmar cada 6 meses |
| `ubicacionPrivada` | **prohibido** | La validación lo rechaza |

## Publicación de producto disponible (oferta)

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `id` | sí | `OF-001`; es la referencia que va en el mensaje de WhatsApp |
| `productor` | sí | id del directorio |
| `producto` | sí | id del catálogo |
| `detalle` | no | «Mazorca blanca, recién cortada» |
| `cantidad` | sí | Mayor que cero |
| `unidad` | sí | Una de las unidades del producto |
| `precio` | no | Por unidad, en balboas. Si falta: «A conversar» |
| `distrito`, `corregimiento` | sí | Ubicación pública |
| `entrega` | sí | Al menos una modalidad |
| `desde` | no | Si aún no está disponible («se cosecha el 26») |
| `hasta` | no | Fecha que pone el productor |
| `actualizado` | sí | Última confirmación; no puede ser futura |
| `estado` | no | `activa` (por omisión), `pausada`, `vendida` |
| `contactoAutorizado` | sí | Debe ser `true` |

**Caducidad:** `caduca = mínimo(hasta, actualizado + días del producto)`. Estado calculado: `proxima` antes de `desde`, `activa` hasta `caduca`, `caducada` después. Solo `activa` y `proxima` se muestran.

## Solicitud de comprador

Los mismos campos de la oferta, cambiando `productor` por:

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `comprador` | sí | `fonda`, `restaurante`, `supermercado`, `comerciante`, `mayorista`, `hogar`, `productor` |
| `nombre` | no | Nombre para mostrar del negocio |
| `frecuencia` | no | `una_vez`, `semanal`, `quincenal`, `mensual` |
| `lugar` | no | Dónde lo necesita, en palabras |
| `contacto` | sí | Con las mismas reglas de autorización |

## Coincidencias

Para cada oferta activa, las solicitudes activas del mismo producto y la misma unidad, primero las del mismo distrito. En la versión real servirían para avisar por WhatsApp: «alguien busca lo que tienes». En esta etapa solo se muestran en las herramientas de prueba.

## Mensajes

- **Contacto:** «Hola, vi en Conecta Agro su maíz nuevo (mazorca) (8 cientos) en Toabré, Penonomé. ¿Todavía lo tiene disponible? Ref. OF-001».
- **Alta (registro asistido):** empieza con `CONECTA-AGRO-1`, lleva las cuatro respuestas y termina con «Para publicarlo responde AUTORIZO. Puedes borrarlo cuando quieras respondiendo BORRAR.»
- **Renovación:** el aviso de vencimiento pide responder `SIGUE`, `VENDIDO` o `BORRAR`.

## Lo que se mide (sin rastrear personas)

- Publicaciones nuevas, renovadas, vendidas y vencidas por semana y por producto.
- Solicitudes nuevas y resueltas.
- Contactos: los mensajes llevan la referencia (OF-…, SO-…), así que el productor puede decir cuántos le escribieron sin que la página rastree a nadie.
- Productos con más ofertas sin compradores y al revés: eso dice dónde está la dificultad de comercialización.
