# Kit de validación: los primeros 5 negocios reales

Para los días 4 a 6 del plan de 12 días: validar Conecta Coclé con 5 negocios reales y una necesidad concreta de Penonomé, y contar cuántas consultas terminan en contacto. No hace falta construir otro directorio: la 0.4 ya tiene lo necesario. Esto es lo que se hace en la calle.

> Ningún mensaje sale solo: Gabriel lo envía desde su teléfono, a quien él decida. Nada se publica sin su sí.

## 1. Una sola necesidad: «¿quién tiene este material?»

Gabriel eligió **ferreterías** (22 dic 2026). La necesidad que se prueba es la incertidumbre de siempre: quien construye o repara no sabe qué ferretería tiene el material, a qué precio ni si hay existencias, y la ferretería no sabe cómo llegarle a esa persona.

Materiales para empezar (ya están en el buscador): cemento, varilla, bloques, zinc, tubería PVC y plomería, cable y material eléctrico, pintura, clavos y alambre, herramientas, arena y piedra. La portada tiene atajos para los más buscados.

La segunda categoría serán **veterinarias y tiendas de mascotas**: alguien que llega a Penonomé con su perro no sabe dónde está cada veterinaria ni qué servicios da, porque sus páginas son difíciles. Ya están en el buscador («veterinaria», «vacunas», «baño de perro»); faltan los lugares del mapa (ver `DATOS-PUBLICOS.md`).

## 2. Los 5 negocios

- La lista está en `plantillas/candidatos-ferreterias-y-construccion.csv`: 39 ferreterías, centros de materiales, pinturas y aserraderos del distrito de Penonomé, tomadas de OpenStreetMap, con cómo llegar y su ficha en Conecta. Son datos públicos sin verificar: confírmalos en la visita. No trae teléfonos ni nombres de personas.
- Elige 5 que se puedan comparar: ferreterías de barrio, no cadenas grandes, en dos o tres zonas.
- Anota a todos en `plantillas/registro-validacion.csv`, también a los que digan que no: ese «no» también es un dato.

## 3. Mensaje para escribirles (lo envías tú)

> Buenas, soy Gabriel, de Penonomé. Estoy armando Conecta Coclé, una página gratis donde la gente busca quién tiene un material, por ejemplo cemento o varilla, aquí en Penonomé. ¿Le gustaría que su ferretería aparezca con lo que vende? No cobro nada y usted decide qué datos se publican. Si quiere, paso un momento y le explico.

En persona, con tus palabras:

1. Qué es: una página donde la gente busca «¿quién tiene varilla de 3/8?» y le sale su ferretería, con cómo llegar, horario y, si quiere, el precio.
2. Que es gratis y que no vendemos nada.
3. Que se publica solo lo que el dueño autorice, y que puede salir cuando quiera.
4. Que su ferretería ya aparece como dato público del mapa: puede reclamar la ficha y corregirla.

## 4. Lo que anotas en la visita

Usa `plantillas/alta-negocio.json`: nombre, corregimiento, punto de referencia, horario, los materiales que vende (con unidad y precio si lo dice: «cemento, saco, $9.50»), si vende al por mayor, formas de pago, si hace entregas, y si quiere publicar WhatsApp, teléfono o ubicación.

### Autorización por escrito (Ley 81 de 2019)

Sin esto no se publica ningún dato de contacto. Puede ser un mensaje de WhatsApp del dueño que diga algo así:

> Yo, (nombre), encargado de (negocio), autorizo a Conecta Coclé a publicar: [ ] mi WhatsApp (número) [ ] mi ubicación [ ] fotos de mi local. Sé que puedo pedir que lo quiten cuando quiera.

Guarda ese mensaje o papel **fuera del repositorio** y ponle una referencia `AUT-2026-001`, `AUT-2026-002`… (ver `DATOS-Y-PERMISOS.md`). No es asesoría legal: conviene que un abogado lo revise antes de publicar el primer negocio.

## 5. Preguntas para saber si pagarían

Pregunta por lo que ya hacen, no por lo que «harían». Las respuestas sobre el futuro casi siempre son un «sí» amable.

1. ¿Cuántas personas llaman o escriben en una semana para preguntar si tiene un material?
2. ¿Qué materiales le piden más? ¿Y cuáles le piden y no tiene?
3. ¿Cómo lo encuentran hoy los clientes nuevos?
4. ¿Paga algo hoy para anunciarse (volantes, redes, radio)? ¿Cuánto?
5. ¿Qué le serviría más: que lo encuentren, mandar cotizaciones por WhatsApp, avisar de ofertas o llevar fiados?

En los días 7 a 9, con los que respondieron bien: ofrecer algo concreto (por ejemplo, aparecer primero en su corregimiento o una página con su catálogo) a B/.5 al mes. Ese precio es una hipótesis para probar, no una tarifa.

## 6. Cómo contar consultas y contactos

- El botón de WhatsApp de cada ficha ya escribe: «Hola, vi (negocio) en Conecta Coclé y quisiera hacer una consulta». Así el dueño sabe cuáles mensajes vienen de Conecta.
- Pídele a cada negocio que te diga cada semana cuántos mensajes así le llegaron y cuántos terminaron en un trabajo o una venta. Anótalo en el registro.
- Si más adelante quieres contar visitas a las fichas sin depender del dueño, existen contadores gratis que no guardan datos personales. Eso sería un servicio nuevo: necesita tu sí.

## 7. Dar de alta un negocio (parte técnica)

**Si el negocio usó el formulario «Sube tu negocio»:** guarda el mensaje que te llegó en `altas/nombre.txt`, confirma los datos con el dueño (llamada o visita) y corre `node scripts/alta-negocio.mjs altas/nombre.txt --autorizacion AUT-2026-001 --medio "Llamada al dueño"`. Sin esos dos datos el script no lo da de alta. Luego sigue en el paso 3 con `--escribir`.

**Si lo anotas tú en la visita:**

1. Copia la plantilla a `altas/nombre-del-negocio.json`. La carpeta `altas/` está fuera de git porque lleva datos personales.
2. `node scripts/alta-negocio.mjs altas/nombre-del-negocio.json`: revisa todo con las reglas de producción y muestra cómo quedaría.
3. Si está bien: `node scripts/alta-negocio.mjs altas/nombre-del-negocio.json --escribir`.
4. `npm run build:todo && npm run verificar`.
5. Si el negocio ya aparecía como dato público de OpenStreetMap, pon su referencia en `fichaPublica` y esa ficha se reemplaza sola.

## 8. Lo que falta para que la gente lo use de verdad

Contar consultas reales exige que el sitio esté publicado. Hoy no lo está, y eso es decisión de Gabriel:

- **Volver a bajar el mapa:** cuando se quiera actualizar, se repite la descarga de overpass-turbo y `npm run importar:osm -- --archivo export.json`.
- **Dónde publicarlo:** Gabriel prefiere seguir en el repositorio de Calcula Panamá. Los pasos para publicarlo en calculapanama.com/conecta-cocle/ están en `PUBLICAR-EN-CALCULA.md`.
- **A dónde llegan las solicitudes:** el formulario «Sube tu negocio» ya está hecho, pero necesita el WhatsApp o el correo de Conecta para el botón de enviar.
- **Tu sí para publicar.**

Mientras tanto, se pueden juntar las 5 autorizaciones y las respuestas de la sección 5, que ya dicen mucho.

## 9. Cómo decidir el día 12

| Señal | Qué significa |
|---|---|
| 3 o más de 5 aceptan aparecer | Hay interés en estar |
| Llegan consultas que dicen «Conecta Coclé» | La gente lo usa |
| Alguna consulta termina en trabajo o venta | Le da valor al negocio |
| Alguien paga o se compromete a pagar | Hay negocio |

Si casi nadie acepta, o nadie recibe consultas, eso también es una respuesta: se cambia la necesidad o la idea antes de seguir construyendo.

## 10. Lo que no se hace

- Prometer ventas o clientes.
- Cobrar antes de que el negocio vea resultados.
- Publicar un número o una foto sin autorización escrita.
- Inventar negocios, opiniones o reseñas.
- Escribirle a alguien en nombre de Gabriel sin que él lo envíe.
