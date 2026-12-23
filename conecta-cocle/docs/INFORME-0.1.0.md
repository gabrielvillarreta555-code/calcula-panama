# Informe técnico · Conecta Coclé 0.1.0 (BLS-CC-001)

**Fecha:** 19 de diciembre de 2026 · **Responsable:** Blue Labs · **Estado:** listo para revisión, **sin fusionar y sin publicar**.

## Resultado

La versión 0.1.0 está construida y pasa todas las pruebas. Vive en la rama `conecta-cocle/0.1.0` del repositorio de Calcula Panamá, carpeta `conecta-cocle/`, con el pull request #72 en borrador. Calcula Panamá no cambia: su publicación sigue compilando solo su propia raíz y solo al fusionar en `main`.

- **Producción** (lo que saldría al publicar): 9 páginas, sin negocios todavía. La portada dice «Estamos sumando los primeros negocios de Penonomé» y lleva al registro.
- **Prueba** (`DATOS=prueba`): 39 páginas con 12 negocios ficticios de 6 corregimientos y 12 categorías, aviso amarillo en cada página, `noindex` y `robots.txt` que bloquea todo.

## Cumplimiento de la especificación

| Requisito | Estado |
|---|---|
| Repositorio independiente «conecta-cocle» | **Parcial.** El repositorio no existía y desde aquí no puedo crearlo. Por indicación del CEO («usa Calcula») el proyecto está en una carpeta independiente de Calcula Panamá, lista para mudarse (pasos en ARQUITECTURA.md). |
| Astro estático compatible con GitHub Pages | Hecho. Astro 7.5, salida estática, `base` configurable, 404.html. |
| Diseño para teléfono y computadora | Hecho. Probado en 1366 px y Pixel 7 (412 px): sin desbordes, botones de 44 px o más. |
| Identidad visual independiente | Hecho. Verde monte, barro y arena, logo de dos anillos enlazados. |
| Base de datos JSON | Hecho. Validada al compilar. |
| Buscador por nombre, categoría, producto y sector | Hecho. Sin tildes ni mayúsculas, filtros, enlace compartible, funciona sin JavaScript. |
| Fichas individuales | Hecho. |
| Formulario externo de registro | Hecho como enlace configurable (`FORM_REGISTRO_URL`). Falta que el CEO cree el formulario (FORMULARIOS.md). |
| WhatsApp | Hecho, con saludo que menciona Conecta Coclé. |
| Google Maps | Hecho (coordenadas o enlace del negocio, sin clave de API). |
| Fecha de actualización | Hecho, en cada tarjeta y ficha, y en `dateModified`. |
| Reporte de información incorrecta | Hecho (ajuste 1): formulario externo con la referencia prellenada, o WhatsApp de Conecta Coclé, o página de instrucciones. |
| Sitemap, robots, canonical, metadatos, datos estructurados | Hecho y verificado automáticamente. |
| Privacidad y términos | Hecho (Ley 81 de 2019 y Decreto Ejecutivo 285 de 2021). Conviene revisión de un abogado. |

## Ajustes aprobados

1. **Reporte de errores sin sistema propio:** formulario externo gratis o WhatsApp.
2. **Sector = corregimiento de Penonomé:** los 10 del listado de AMUPA (2019); el barrio va en «referencia».
3. **Autorización escrita:** la compilación se detiene si se publica WhatsApp, teléfono, ubicación o fotos sin autorización para ese dato.
4. **Fichas viejas:** aviso a los 6 meses, recalculado en el navegador con la fecha de Panamá.
5. **Datos de prueba solo en desarrollo:** la compilación de producción rechaza cualquier negocio de prueba, y los números de prueba (507 0000…) no existen.

## Restricciones

Sin pagos, sin cuentas, sin reseñas (la validación rechaza esos campos y el JSON-LD nunca lleva calificaciones), sin servicios de pago, sin negocios ficticios en producción, sin datos personales sin autorización, y cada ficha aclara que «datos confirmados» no es garantía de calidad.

## Pruebas (GitHub Actions, pull request #72)

| Prueba | Resultado |
|---|---|
| Unitarias (buscador, fechas, enlaces, validación, contraste de colores) | 36 de 36 |
| Validación de datos | producción 0 negocios válidos · prueba 12 válidos |
| Tipos (astro check) | 0 errores, 0 avisos |
| SEO | producción: 9 páginas, 8 indexables, sitemap exacto · prueba: 39 páginas, ninguna indexable |
| Enlaces | producción 126 internos · prueba 663 internos y 21 externos (solo WhatsApp y Google Maps), 0 rotos |
| Navegador (Playwright, escritorio y móvil) | 147 pasadas, 3 omitidas a propósito (pruebas solo de escritorio o solo de móvil), 0 fallidas |
| Accesibilidad (axe, WCAG 2.2 AA + buenas prácticas) | 0 problemas en 16 páginas, en escritorio y móvil; teclado y «saltar al contenido» funcionan |
| Rendimiento (navegador) | portada 27,5 KB en total (2,6 KB de JavaScript), 4 peticiones, LCP < 0,1 s en local, CLS 0, sin terceros |
| Lighthouse 12 (escritorio y móvil) | 100 / 100 / 100 / 100 en rendimiento, accesibilidad, buenas prácticas y SEO en las 8 mediciones* |

\* En SEO se omite la auditoría «is-crawlable», porque la versión de prueba está bloqueada a propósito para buscadores.

Las mediciones de rendimiento son en un servidor local; en GitHub Pages real dependerán de la red.

También pasaron en el mismo pull request las pruebas propias de Calcula Panamá («Pruebas») y Blue Security Lab, lo que confirma que la carpeta nueva no la afecta.

## Capturas

Playwright toma 34 capturas reales (17 en escritorio y 17 en móvil: portada, búsqueda, filtro, fichas normal, vieja y sin contacto, categorías, sectores, registro, reporte, cómo funciona, privacidad, términos, producción vacía y búsqueda sin resultados). Se guardan en el artefacto `conecta-cocle-calidad` de cada ejecución del flujo «Conecta Coclé · calidad», junto con los informes de Playwright, axe y Lighthouse.

## Avisos

- **Auditoría de dependencias de integración** falla en este pull request, igual que en otras ramas recientes: `npm audit` de Calcula Panamá encuentra 5 avisos moderados ya existentes (svgo/css-what dentro de Astro y semver). No los introduce este cambio. Conecta Coclé usa el mismo Astro y tiene 4 de esos avisos moderados; afectan herramientas de compilación, no al sitio publicado, que es HTML estático.
- La lista de corregimientos viene de AMUPA (2019). Si se crearon corregimientos nuevos en Penonomé, hay que agregarlos.
- Política de privacidad y términos: redactados con base en la Ley 81 de 2019; recomendable revisión legal antes del primer negocio real.

## Lo que falta para publicar (decisiones del CEO)

1. Crear el repositorio `conecta-cocle` (o decidir quedarse en Calcula Panamá con un flujo de publicación aparte).
2. Crear los dos formularios gratuitos y pasar sus enlaces (FORMULARIOS.md).
3. Definir el canal de contacto (WhatsApp y/o correo de Conecta Coclé).
4. Registrar los primeros negocios reales con su autorización.
5. Autorizar la fusión y la publicación.
