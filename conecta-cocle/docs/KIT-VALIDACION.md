# Kit de validación: los primeros 5 negocios reales

Para los días 4 a 6 del plan de 12 días: validar Conecta Coclé con 5 negocios reales y una necesidad concreta de Penonomé, y contar cuántas consultas terminan en contacto. No hace falta construir otro directorio: la 0.4 ya tiene lo necesario. Esto es lo que se hace en la calle.

> Ningún mensaje sale solo: Gabriel lo envía desde su teléfono, a quien él decida. Nada se publica sin su sí.

## 1. Una sola necesidad

Probar una necesidad a la vez deja comparar. Sugerencia: **«¿Dónde arreglan bicicletas o motos en Penonomé?»**

- Es algo que la gente busca con urgencia, cuando se le daña.
- Hay talleres pequeños, muchos sin web, que es justo el hueco de Conecta.
- Ya hay talleres de bici, moto y llanterías en los datos públicos de Penonomé: sirven de lista para empezar.

Otras opciones, si prefieres: copia de llaves, o maíz y productos agrícolas.

## 2. Los 5 negocios

- Del mismo tipo (talleres de bici o moto) y repartidos en dos o tres corregimientos.
- Que atiendan personas, no cadenas.
- Anota a todos en `plantillas/registro-validacion.csv`, también a los que digan que no: ese «no» también es un dato.

## 3. Mensaje para escribirles (lo envías tú)

> Hola, soy Gabriel, de Penonomé. Estoy armando Conecta Coclé, una página gratis donde la gente busca dónde arreglar su bici o su moto aquí en Penonomé. ¿Te gustaría que tu taller aparezca? No cobro nada y tú decides qué datos se publican. Si quieres, paso un momento y te explico.

En persona, con tus palabras:

1. Qué es: una página donde la gente busca «¿dónde arreglan bicicletas?» y le sale tu taller, con cómo llegar y tu horario.
2. Que es gratis y que no vendemos nada.
3. Que tú publicas solo lo que el dueño autorice, y que puede salir cuando quiera.

## 4. Lo que anotas en la visita

Usa `plantillas/alta-negocio.json`: nombre, corregimiento, punto de referencia, horario, qué arregla o vende (con precio si lo dice), formas de pago, y si quiere publicar WhatsApp, teléfono o ubicación.

### Autorización por escrito (Ley 81 de 2019)

Sin esto no se publica ningún dato de contacto. Puede ser un mensaje de WhatsApp del dueño que diga algo así:

> Yo, (nombre), encargado de (negocio), autorizo a Conecta Coclé a publicar: [ ] mi WhatsApp (número) [ ] mi ubicación [ ] fotos de mi local. Sé que puedo pedir que lo quiten cuando quiera.

Guarda ese mensaje o papel **fuera del repositorio** y ponle una referencia `AUT-2026-001`, `AUT-2026-002`… (ver `DATOS-Y-PERMISOS.md`). No es asesoría legal: conviene que un abogado lo revise antes de publicar el primer negocio.

## 5. Preguntas para saber si pagarían

Pregunta por lo que ya hacen, no por lo que «harían». Las respuestas sobre el futuro casi siempre son un «sí» amable.

1. ¿Cómo te encuentran hoy los clientes nuevos?
2. ¿Cuántos clientes nuevos te llegan en una semana normal?
3. ¿Pagas algo hoy para anunciarte (volantes, redes, radio)? ¿Cuánto?
4. La última vez que quisiste más clientes, ¿qué hiciste?
5. ¿Qué te serviría más: que te encuentren, mandar presupuestos por WhatsApp, llevar cuentas o fiados?

En los días 7 a 9, con los que respondieron bien: ofrecer algo concreto (por ejemplo, aparecer primero en su corregimiento o una página con su catálogo) a B/.5 al mes. Ese precio es una hipótesis para probar, no una tarifa.

## 6. Cómo contar consultas y contactos

- El botón de WhatsApp de cada ficha ya escribe: «Hola, vi (negocio) en Conecta Coclé y quisiera hacer una consulta». Así el dueño sabe cuáles mensajes vienen de Conecta.
- Pídele a cada negocio que te diga cada semana cuántos mensajes así le llegaron y cuántos terminaron en un trabajo o una venta. Anótalo en el registro.
- Si más adelante quieres contar visitas a las fichas sin depender del dueño, existen contadores gratis que no guardan datos personales. Eso sería un servicio nuevo: necesita tu sí.

## 7. Dar de alta un negocio (parte técnica)

1. Copia la plantilla a `altas/nombre-del-negocio.json`. La carpeta `altas/` está fuera de git porque lleva datos personales.
2. `node scripts/alta-negocio.mjs altas/nombre-del-negocio.json`: revisa todo con las reglas de producción y muestra cómo quedaría.
3. Si está bien: `node scripts/alta-negocio.mjs altas/nombre-del-negocio.json --escribir`.
4. `npm run build:todo && npm run verificar`.
5. Si el negocio ya aparecía como dato público de OpenStreetMap, pon su referencia en `fichaPublica` y esa ficha se reemplaza sola.

## 8. Lo que falta para que la gente lo use de verdad

Contar consultas reales exige que el sitio esté publicado. Hoy no lo está, y eso es decisión de Gabriel:

- **Repositorio propio:** crear el repositorio `conecta-cocle` (público, para que GitHub Pages sea gratis) y mover allí la carpeta.
- **Formularios y contacto:** el WhatsApp o correo de Conecta para los botones de reportar y reclamar.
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
