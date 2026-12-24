# BLS-CP-GROWTH-002 · Prototipo de calculadora insertable (ITBMS)

Autorizado por el CEO el 23-12-2026: una sola calculadora, sin publicidad, sin almacenamiento de datos y con atribución visible. **No desplegar masivamente hasta la evaluación de Dark.**

## Qué es
- Página: `https://app.calculapanama.com/insertar/itbms/` (código en `app/pages/insertar/itbms/index.astro`).
- Vive en el origen de la app, que nunca lleva publicidad, analítica ni scripts de terceros, y que ya separa Mi Quincena del sitio principal.
- Usa la misma lógica que `calculapanama.com/impuestos/itbms/` (`src/scripts/expansion-tools.ts`): no hay una segunda fórmula que mantener.
- Atribución dentro del marco: «Calculadora de **Calcula Panamá**», con enlace a la calculadora del sitio en una pestaña nueva.
- Solo `/insertar/*` admite mostrarse en otras webs, y solo si son HTTPS (`frame-ancestors https:` en `app/public/_headers`). El resto de la app sigue con `frame-ancestors 'none'`.

## Código que se daría a otra web
```html
<iframe src="https://app.calculapanama.com/insertar/itbms/" title="Calculadora de ITBMS de Calcula Panamá" width="100%" height="620" loading="lazy" style="border:0;max-width:520px" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"></iframe>
<p><a href="https://calculapanama.com/impuestos/itbms/">Calcula Panamá</a></p>
```
`allow-same-origin` hace falta para que el marco cargue su propio JavaScript; no le da acceso a la web anfitriona, porque los dos orígenes son distintos.

## Evaluación
**Integración**
- Un bloque de HTML para pegar, sin librerías. Funciona en WordPress, Wix, Blogger o HTML a mano si permiten iframes.
- Altura fija de 620 px: cabe el formulario y el resultado en un teléfono de 390 px. Si el resultado crece, el marco hace scroll. No se usa `postMessage` para ajustar la altura, a propósito, para no abrir un canal de mensajes con webs ajenas.

**Rendimiento** (compilación del 24-12-2026)
- HTML 3.8 KB (1.5 KB comprimido), JavaScript 43.6 KB (15.8 KB comprimido), CSS 68 KB (13.1 KB comprimido): unos 31 KB comprimidos en total, con `loading="lazy"`.
- Mejora posible: el JavaScript incluye la lógica de todas las calculadoras; separar la de ITBMS lo bajaría mucho. No se hizo en el prototipo para no tocar la calculadora del sitio.

**Seguridad**
- La web anfitriona no puede leer el contenido del marco ni lo que escribe la persona (origen distinto; prueba `e2e/isolation/insertar.e2e.ts`).
- El marco no envía ni recibe mensajes, no tiene formularios con envío y no hace conexiones (`connect-src 'none'`).
- Riesgo de engaño con clics (clickjacking): bajo, porque la calculadora no tiene acciones con consecuencias.
- Hallazgo aparte: el sitio principal (`calculapanama.com`, GitHub Pages) no puede enviar cabeceras, así que **cualquier página del sitio ya se puede meter en un iframe ajeno**. Hoy no tiene acciones peligrosas, pero conviene tenerlo en cuenta.

**Privacidad**
- Sin cookies, sin analítica, sin anuncios. La prueba confirma que tras calcular el marco no guardó nada (`localStorage`, `sessionStorage` y cookies vacíos).

**SEO y distribución**
- La página es `noindex` (toda la app lo es): no compite con `/impuestos/itbms/`.
- El valor está en el enlace visible fuera del marco y en la exposición de la marca. El texto del enlace es solo la marca, sin palabras clave, como piden las políticas de spam de Google sobre enlaces en widgets.
- Medición: la app no tiene analítica y envía `Referrer-Policy: no-referrer`, así que no veremos qué webs la usan. Se mediría con Search Console › Enlaces (enlaces nuevos a `/impuestos/itbms/`) y preguntando a las webs que se contacten.
- Candidatos para ofrecerlo: webs de contadores, tiendas en línea pequeñas y blogs de emprendimiento panameños. Ninguno contactado.

## Pendiente
- Evaluación de Dark.
- Ver el prototipo en la vista previa de Cloudflare del PR #99 (no la puedo abrir desde esta sesión).
- Después, con autorización: desplegar en `app.calculapanama.com` y crear una página pública «Inserta nuestras calculadoras».
