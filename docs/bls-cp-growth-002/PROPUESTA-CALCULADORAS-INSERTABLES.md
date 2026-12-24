# BLS-CP-GROWTH-002 · Propuesta: calculadoras que otras webs panameñas puedan insertar

Estado: **propuesta, sin implementar.** Necesita autorización del CEO.

## Qué sería
Una página con un código para copiar y pegar. **Actualización 24-12-2026:** el prototipo se construyó en `app.calculapanama.com/insertar/itbms/`, el origen sin publicidad; ver `PROTOTIPO-INSERTABLE.md`. El código muestra una calculadora de Calcula Panamá dentro de un marco (iframe) en la web de otra persona: un contador, una escuela, un medio local o una empresa.

## Cómo
- Cada calculadora insertable tiene una versión ligera en una ruta propia (por ejemplo `/insertar/itbms/`), sin menú ni pie, que solo esa ruta permite mostrar dentro de otras webs (`frame-ancestors *` solo ahí). El resto del sitio sigue sin poder insertarse.
- El código para pegar incluye, fuera del marco, una línea visible: «Calculadora de Calcula Panamá», con el nombre de la marca como texto del enlace.
- Empezar con 3 calculadoras sin datos personales y con búsquedas reales: ITBMS, días hábiles y feriados, y salario mínimo.

## Seguridad
- La versión insertable no tiene formularios de envío, cuentas ni acciones peligrosas, así que el riesgo de que la usen para engañar con clics es bajo.
- No intercambia mensajes con la página que la inserta: la otra web no puede leer lo que escribe el usuario, porque el navegador separa los dos orígenes.
- Misma política de seguridad estricta (CSP) que el sitio: sin scripts de terceros.

## Privacidad
- Todo se calcula en el navegador del usuario; nada se guarda ni se envía.
- Sin cookies, sin analítica y sin anuncios dentro del marco. Las reglas de AdSense no permiten anuncios en páginas que enmarcan contenido ajeno sin permiso, y no dicen nada claro sobre anuncios propios dentro de otras webs: por eso las insertables van sin anuncios.

## Atribución y SEO
- Lo que más aporta es la exposición: más gente conoce la marca y visita el sitio.
- Un enlace dentro del marco no cuenta como enlace de la web anfitriona. El enlace visible fuera del marco sí puede contar, pero el anfitrión puede quitarlo.
- Las políticas de spam de Google consideran spam los enlaces «con muchas palabras clave, ocultos o de baja calidad incrustados en widgets distribuidos en varios sitios». Por eso el enlace usa solo la marca, es visible y no se obliga a dejarlo.
- Los enlaces que lleguen se pueden ver en Search Console › Enlaces.

## Beneficio esperado y medición
- No hay datos para prometer visitas. Se mediría con: enlaces externos nuevos (Search Console › Enlaces), clics desde las webs anfitrionas y cuántas webs lo usan (se puede preguntar al contactarlas).
- Piloto: ofrecerlo a 3–5 webs panameñas que ya hablen de estos temas, con permiso.

## Fuentes
- Google Search Central, políticas de spam (enlaces en widgets): https://developers.google.com/search/docs/essentials/spam-policies
- Políticas del programa de AdSense (contenido enmarcado): https://support.google.com/adsense/answer/48182
