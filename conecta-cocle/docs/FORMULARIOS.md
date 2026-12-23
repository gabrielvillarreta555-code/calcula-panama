# Formularios externos (gratis)

Conecta Coclé no tiene servidor, así que el registro de negocios y el reporte de errores usan formularios externos gratuitos. Recomendación: **Formularios de Google**, creados con la cuenta de Blue Labs. Son gratis, guardan las respuestas en una hoja de cálculo (que sirve como registro de autorizaciones) y permiten prellenar campos con el enlace.

Crear los formularios y decidir con qué cuenta es tarea del CEO; el sitio solo necesita los enlaces.

## 1. Formulario de registro

Campos sugeridos:

1. Nombre del negocio *(obligatorio)*
2. ¿Qué vende u ofrece? *(obligatorio)*
3. Categoría *(lista con las 12 categorías de `src/data/categorias.json`)*
4. Corregimiento *(lista con los 10 de `src/data/sectores.json`)*
5. Referencia de ubicación (barrio, calle o punto conocido)
6. Horario
7. Formas de pago
8. ¿Hace entregas? ¿Dónde?
9. Nombre de quien llena el formulario y su relación con el negocio *(obligatorio, no se publica)*
10. Un número para confirmar los datos *(obligatorio, no se publica salvo que se autorice abajo)*
11. **Autorizo a Conecta Coclé a publicar** (casillas, una por dato): ☐ WhatsApp ☐ Teléfono ☐ Ubicación en el mapa ☐ Fotos
12. **Declaración** *(obligatoria)*: «Represento a este negocio, los datos son ciertos y autorizo su publicación en Conecta Coclé según su política de privacidad. Puedo pedir cambios o la baja en cualquier momento.»

Activa «Recopilar direcciones de correo» solo si lo necesitas; si no, déjalo apagado para pedir menos datos.

## 2. Formulario de reporte

1. Referencia de la ficha o nombre del negocio *(obligatorio)*
2. ¿Qué dato está mal? *(Horario, Teléfono/WhatsApp, Ubicación, Productos, El negocio cerró, Otro)*
3. ¿Cuál es el dato correcto? (si lo sabes)
4. ¿Eres el dueño o trabajas en el negocio? (Sí / No)

### Prellenar la referencia

1. En el formulario: menú ⋮ → **Obtener enlace prellenado**.
2. Escribe `REF` en la pregunta 1 y `NOMBRE` si quieres, y copia el enlace.
3. Reemplaza `REF` por `{id}` y `NOMBRE` por `{nombre}`. Ejemplo:
   `https://docs.google.com/forms/d/e/XXXX/viewform?usp=pp_url&entry.111={id}&entry.222={nombre}`
4. Ese es el valor de `FORM_REPORTE_URL`. El botón de cada ficha llevará la referencia ya escrita.

## 3. Configurar el sitio

En el flujo de publicación (cuando exista), añade las variables al paso de compilación:

```yaml
env:
  FORM_REGISTRO_URL: https://docs.google.com/forms/d/e/XXXX/viewform
  FORM_REPORTE_URL: https://docs.google.com/forms/d/e/YYYY/viewform?usp=pp_url&entry.111={id}&entry.222={nombre}
  FORM_APORTE_URL: https://docs.google.com/forms/d/e/ZZZZ/viewform?usp=pp_url&entry.111={q}
  FORM_NO_ENCUENTRO_URL: https://docs.google.com/forms/d/e/WWWW/viewform?usp=pp_url&entry.111={q}
  WHATSAPP_CONTACTO: '5076XXXXXXX'   # opcional, número de Conecta Coclé
  CORREO_CONTACTO: contacto@ejemplo   # opcional, para solicitudes de privacidad
```

Sin estas variables el sitio funciona igual: los botones dicen «muy pronto» y la ficha manda a la página «Reportar un dato incorrecto».

La verificación de enlaces solo acepta formularios en `docs.google.com/forms` o `forms.gle`. Si eliges otro servicio, agrégalo en `scripts/verificar-enlaces.mjs`.

## 4. «¿Sabes dónde conseguirlo?» (aportes de la comunidad, 0.3)

Campos sugeridos:

1. Producto o servicio que encontraste *(obligatorio)*
2. Nombre del establecimiento, o cómo se reconoce *(obligatorio)*
3. Ubicación: mercado o edificio, planta, pasillo, número de local, referencias *(obligatorio al menos uno)*
4. Precio que viste y unidad (por libra, quintal, unidad…)
5. ¿Venden al por mayor? (Sí / No / No sé)
6. Fecha de la visita *(obligatorio)*
7. Información adicional
8. Fotos (opcional): «Solo fotos tomadas por ti, sin personas y con permiso del lugar»
9. Casilla obligatoria: «Lo que cuento es lo que vi. Entiendo que lo revisarán antes de publicarlo.»

Para prellenar el producto que la persona buscó, usa `{q}` en el enlace prellenado: `FORM_APORTE_URL=…viewform?usp=pp_url&entry.111={q}`.

## 5. «No encuentro lo que busco» (pedidos de investigación, 0.3)

1. ¿Qué necesitas conseguir? *(obligatorio)*
2. ¿Para qué o en qué cantidad? (opcional: «una hamaca», «20 quintales»…)
3. ¿Dónde lo buscaste ya? (opcional)
4. Contacto si quieres que te avisemos (opcional; aclarar que solo se usa para eso)

Variable: `FORM_NO_ENCUENTRO_URL=…viewform?usp=pp_url&entry.111={q}`.

Sin estas variables, los botones llevan a `/aportar/` y `/no-encuentro/`, que explican qué enviar y usan el WhatsApp de Conecta Coclé si está configurado.

## 6. Plantilla de visita (equipo)

No necesita formulario externo: es la página `/herramientas/plantilla-visita/` del propio sitio (sin indexar). Guarda lo escrito solo en el teléfono y genera una ficha en el formato de los datos. Si prefieres un Formulario de Google para las visitas, usa los mismos campos de esa página.

## 7. Reclamar una ficha pública (0.4)

Variable: `FORM_RECLAMAR_URL`. Admite `{id}`, `{nombre}` y `{url}` para prellenar el formulario (por ejemplo `…viewform?entry.111={id}&entry.222={nombre}`). Si no está, el botón usa el WhatsApp del proyecto; si tampoco, lleva a `/reclamar/`.

Campos sugeridos:

1. Referencia de la ficha (prellenado, `{id}`).
2. Nombre del negocio (prellenado, `{nombre}`).
3. Tu nombre y tu relación con el negocio (dueño, encargado).
4. Cómo comprobamos que lo atiendes (visita, foto del local con el letrero).
5. Qué vendes o qué servicios das, y en qué unidades (libra, quintal, por mayor).
6. Horario y ubicación exacta.
7. Datos de contacto que quieres publicar, cada uno con su casilla de autorización (Ley 81 de 2019).
8. Contacto para responderte (no se publica).
