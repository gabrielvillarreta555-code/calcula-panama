# Conecta Agro: arquitectura

BLS-CC-AGRO-001 · Fases 2 y 3 · 24 de diciembre de 2026 · borrador para Dark.

Conecta Agro es una sección de Conecta Coclé para que productores, compradores, comerciantes y transportistas de Coclé se encuentren. No vende, no cobra y no guarda pagos: conecta y termina en WhatsApp.

Ubicación propuesta: `calculapanama.com/conecta-cocle/agro/` (falta que Gabriel lo confirme). Nada de esto está publicado.

## Qué problema resuelve (y cuál no)

- Resuelve: «tengo producto y no sé quién lo compra cerca», «necesito producto y no sé quién lo tiene», «tengo que bajar mi carga y no tengo cómo», «necesito insumos y no sé dónde hay».
- No resuelve todavía: pagos, crédito, calidad garantizada, logística propia. Tampoco reemplaza al intermediario; lo puede usar como cualquier otro.
- La hipótesis de que los pequeños tienen problemas para vender **no está comprobada**. La arquitectura está pensada para que, si las entrevistas dicen que el problema real es otro (transporte o insumos), se pueda dar más peso a ese componente sin rehacer nada.

## Los cuatro componentes

```
           ┌────────────────────────── BUSCADOR DE PRODUCTOS (2) ──────────────────────────┐
           │  «maíz nuevo en Toabré» · «necesito huevos para fonda» · «flete a Penonomé»   │
           │  entiende producto + distrito + si la persona compra o vende                  │
           └──────────────┬──────────────────────────┬───────────────────────────┬────────┘
                          │                          │                           │
              DIRECTORIO DE PRODUCTORES (1)   PUBLICACIONES DE            SOLICITUDES DE
              quién produce qué y dónde       PRODUCTOS DISPONIBLES (3)   COMPRADORES (4)
              (ficha estable, se revisa       «tengo 8 cientos de         «busco 2 quintales de
               cada 6 meses)                  mazorca, vence en 3 días»   yuca cada semana»
                          │                          │                           │
                          └──────────── COINCIDENCIAS (mismo producto y unidad) ─┘
                                                     │
                                         contacto por WhatsApp (botón)
```

1. **Directorio de productores.** Ficha estable: nombre para mostrar (puede ser el de la finca), tipo (productor, asociación, transportista, proveedor de insumos), distrito y corregimiento, qué produce, cómo entrega, cómo se verificó y contacto autorizado. Nunca la ubicación exacta de la finca.
2. **Buscador de productos.** Usa el mismo enfoque que el buscador de Conecta Coclé: palabras cotidianas y sinónimos locales («mazorca», «guineo», «flete»). Detecta el distrito y si la persona vende o compra: quien compra ve ofertas, quien vende ve solicitudes.
3. **Publicaciones de productos disponibles.** Producto, cantidad, unidad, precio opcional, ubicación, disponibilidad, entrega, fecha de actualización, contacto autorizado. **Caducan solas** (ver abajo).
4. **Solicitudes de compradores.** Lo mismo desde el otro lado, más el tipo de comprador (fonda, restaurante, supermercado, comerciante, mayorista, hogar o productor que busca insumos) y la frecuencia (una vez, semanal, quincenal, mensual).

El transporte entra como un producto más del catálogo («Transporte de carga»): el transportista publica sus viajes y quien necesita mover carga publica una solicitud. Así no hace falta un quinto sistema.

## Caducidad automática

Cada producto del catálogo tiene un número de días de vida. Una publicación vence lo que pase primero:

- la fecha que puso el productor («hasta el 27»), o
- los días del producto contados desde la última vez que la confirmó.

| Producto | Días | Por qué |
| --- | ---: | --- |
| Leche fresca | 2 | Se daña en horas |
| Maíz nuevo (mazorca) | 3 | Se vende tierno |
| Legumbres y hortalizas | 4 | Perecedero |
| Yuca, otras frutas, queso | 5 | Dura pocos días |
| Plátano | 6 | |
| Huevos, naranja, aves, transporte | 7 | Una semana |
| Otoe | 10 | |
| Ñame, frijol | 14 | Se guarda |
| Ganado, cerdos y ovejas | 15 | |
| Maíz seco, arroz | 21 | Grano seco |
| Semillas, abonos, herramientas | 30 | No se dañan |

Para renovar, el productor responde **SIGUE** al mensaje de aviso; para quitarla, **VENDIDO** o **BORRAR**. Lo vendido y lo vencido desaparece de la página; no se borra del registro interno hasta 90 días después, para medir.

Estos días son una propuesta de escritorio. Se ajustan con lo que digan los productores en las entrevistas (pregunta P6 del kit).

## Cómo entra una publicación (sin aplicación y sin cuentas)

```
Productor ──(WhatsApp o en persona)──► Mensaje CONECTA-AGRO-1 ──► Equipo de Conecta revisa
                                        (4 preguntas + AUTORIZO)        │
                                                                         ▼
                              Página actualizada ◄── archivo de datos ◄── script de alta
                              (sitio estático)        (en GitHub,           (valida reglas:
                                                       sin teléfonos         caducidad, unidad,
                                                       no autorizados)       autorización)
```

- **Etapa de validación (ahora):** todo pasa por una persona (Gabriel o Mare). Las publicaciones llegan por WhatsApp, se revisan a mano y se cargan con un script, igual que el alta de negocios de Conecta Coclé (`scripts/alta-negocio.mjs`). El sitio sigue siendo estático, gratis y rápido.
- **Si funciona:** un número de WhatsApp Business de Conecta con respuestas rápidas, y una planilla privada como bandeja. Más adelante, si el volumen lo pide, un servicio pequeño que lea los mensajes `CONECTA-AGRO-1`. Eso tiene costo y no se hace sin la aprobación del CEO.
- **Lo que no se hace en esta etapa:** dominio nuevo, aplicación Android, sistema de pagos, cuentas con contraseña.

### Registro asistido

Cuatro preguntas, en este orden, que puede llenar la persona o quien la ayuda en el mercado o la feria:

1. ¿Vende o busca?
2. ¿Qué producto?
3. ¿Cuánto? (con la unidad que corresponde al producto: no se puede poner «quintales de leche»)
4. ¿Dónde? (distrito y corregimiento)

Lo demás es opcional: cómo entrega, precio y nombre para mostrar. El resultado es un mensaje de texto que termina pidiendo **AUTORIZO**. Sin esa respuesta no se publica nada.

## Accesibilidad (Fase 3)

Pensado para personas mayores, con teléfonos sencillos, sol fuerte y poco saldo:

- **Botones grandes:** mínimo 56 px de alto; los cuatro de la portada miden más de 100 px.
- **Lenguaje cotidiano:** «Quiero vender», «Quiero comprar», «Busco transporte», «Te ayudo a publicar». Nada de «publicación», «listado» ni «registro de usuario».
- **Letra de 18 px** de base y contraste alto (tinta sobre blanco, índigo de Conecta).
- **WhatsApp como salida:** cada tarjeta tiene un botón «Escribir por WhatsApp» con el mensaje ya escrito y una referencia (OF-001) para saber de qué anuncio se habla.
- **Bajo consumo de datos:** el prototipo pesa unos 51 KB en total, sin imágenes, sin fuentes externas y sin pedir nada a internet. La meta para la versión real es menos de 100 KB por página.
- **Sin instalar nada:** es una página web. Se puede guardar en la pantalla de inicio, pero no hace falta.
- **Funciona sin saber leer bien:** iconos grandes por tipo de producto y la opción de que alguien de Conecta ayude por audio de WhatsApp.
- **Sello de verificación** en palabras: «Visitado en persona», «Confirmado por WhatsApp» o «Sin verificar todavía».

## Integración con Conecta Coclé

- Mismo proyecto Astro, mismas reglas de datos (fuente, fecha, autorización), misma identidad visual («Pregunta y te conecto»).
- Rutas propuestas: `/conecta-cocle/agro/` (portada y buscador), `/agro/productores/`, `/agro/disponible/`, `/agro/se-busca/`, `/agro/publicar/`.
- Las publicaciones vencidas no se indexan ni entran al sitemap. Las fichas de productores solo se indexan con autorización y contenido suficiente, como ya hace la auditoría de fichas.
- El buscador general de Conecta Coclé puede mandar a Conecta Agro cuando la pregunta es agrícola («¿dónde compro maíz?»).

## Páginas en Conecta Coclé (borrador)

`src/pages/agro/[...vista].astro` genera cinco páginas **solo en la compilación de prueba** (`DATOS=prueba`): `/agro/`, `/agro/disponible/`, `/agro/se-busca/`, `/agro/productores/` y `/agro/publicar/`. En producción `getStaticPaths` devuelve una lista vacía, así que no existe ninguna ruta `/agro/` aunque la rama se fusione; las pruebas `e2e/agro-paginas.e2e.ts` lo comprueban (404 en producción) y `verificar-sin-ficticios` revisa que no se cuele nada ficticio. Las listas se pintan en el servidor (funcionan sin JavaScript) y el buscador solo filtra en el teléfono. Para publicar hará falta el sí del CEO, datos reales autorizados y quitar la condición de prueba.

## Qué hay en el prototipo

`agro/prototipo/conecta-agro-prototipo.html`: un solo archivo que se abre en el teléfono sin internet. Tiene la portada, el buscador con filtros por distrito y tipo de producto, las tres pestañas (Disponible, Se busca, Productores), el botón de WhatsApp (muestra el mensaje y avisa que el número es ficticio), el registro asistido y un simulador de días para ver la caducidad. Los datos son 10 productores, 14 ofertas y 8 solicitudes inventados, marcados como ficticios uno por uno.

Las reglas viven en `agro/lib/agro.mjs` y tienen 18 pruebas en `agro/pruebas/`.
