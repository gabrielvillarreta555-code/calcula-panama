# Informe técnico · Conecta Coclé 0.3 (BLS-CC-003)

**Fecha:** 19 de diciembre de 2026 · **Responsable:** Claude · **Investigación:** Mare · **Auditoría:** Dark · **Estado:** borrador para auditoría, **sin fusionar y sin publicar**.

## Resultado

El buscador por necesidades está hecho y pasa todas las pruebas. Responde las nueve preguntas de ejemplo de BLS-CC-003 con los datos de prueba. Producción sigue **sin datos comerciales**: nada se publica hasta que se compruebe en la calle con la plantilla de visita.

- Rama `conecta-cocle/0.3.0`, pull request #75 en borrador, apilado sobre #72 (0.1) para que Dark vea solo el cambio de la 0.3.
- El repositorio propio `conecta-cocle` todavía no existe, así que el proyecto sigue en la carpeta `conecta-cocle/` del repositorio de Calcula Panamá. No se tocó nada de Calcula.
- Producción: 12 páginas (las 9 de la 0.1, «¿Sabes dónde conseguirlo?», «No encuentro lo que busco» y la plantilla de visita, sin indexar). Prueba: 65 páginas.

## Cumplimiento de la especificación

| Sección | Estado |
|---|---|
| 1. Encontrar por necesidad, aunque el negocio no esté en internet | Hecho: referencias editoriales de establecimientos sin web, redes ni Google Maps |
| 2. Motor por necesidades, sin IA de pago | Hecho: preguntas completas, palabras clave, sinónimos, categorías, coincidencias parciales, plurales y errores comunes (fonética del español y distancia de edición); entiende «al por mayor», unidades («por quintal», «por medida»), sectores y «en el mercado» |
| 3. Ubicaciones detalladas | Hecho: edificio o mercado, planta, pasillo, local, sector, referencias, cómo llegar y coordenadas. La validación exige fuente para cada ubicación y que la planta exista |
| 4. Productos y servicios | Hecho: catálogo de 28 con sinónimos; cada oferta guarda venta, unidad, precio, mínimo, disponibilidad («confirmada» frente a «habitual»), fecha y fuente |
| 5. Negocios sin presencia digital | Hecho: fichas de referencia que dicen que no están afiliados y no publican teléfonos ni datos de personas |
| 6. Evidencia y confianza | Hecho: seis estados, fecha y fuentes visibles; «posiblemente desactualizado» se calcula a los 6 meses, también en el navegador |
| 7. Colaboración comunitaria | Hecho: «¿Sabes dónde conseguirlo?» y «No encuentro lo que busco», con enlace a formulario externo configurable y la búsqueda prellenada. **Falta que el CEO cree los dos formularios** (campos en FORMULARIOS.md) |
| 8. Presentación de resultados | Hecho: dónde, cómo llegar, precio, mayor o detal, horario, disponibilidad, fecha, alternativas y comparación. Sin información, lo dice y ofrece aportar o pedir investigación |
| 9. Investigación inicial | Plan, categorías, metas y plantilla para el teléfono listos (PLAN-INVESTIGACION.md). **No hay datos reales todavía**: Mare y Gabriel no son alcanzables desde aquí y nada se inventa |
| 10. Privacidad y protección legal | Hecho: política y términos actualizados, inventario de fuentes con condiciones (FUENTES.md). Conviene revisión legal |
| 11. Posicionamiento en Google | Hecho: `/penonome/donde-comprar/…`, `/penonome/servicios/…`, `/penonome/mayoristas/`, `/penonome/mercados/…`. Solo existen con información y solo se indexan con 2 o más establecimientos comprobados y vigentes |
| 12. Restricciones técnicas | Estático, GitHub Pages, sin pagos, sin cuentas, sin servicios de pago, sin Android, Calcula sin tocar. **Repositorio independiente: pendiente** |
| 13. Pruebas obligatorias | Hecho (ver abajo) |
| 14. Entregables | Código, motor, modelo (MODELO-DATOS.md), plantilla, formularios, informe, pruebas, inventario de fuentes y PR. Capturas: en el artefacto de GitHub |

## Pruebas (GitHub Actions, pull request #75, commit f5df2a2)

| Prueba | Resultado |
|---|---|
| Unitarias (motor, modelo comercial, buscador 0.1, fechas, enlaces, validación, contraste) | 64 de 64 |
| Las 9 preguntas del documento | todas responden con el producto correcto, en el motor y en el navegador |
| Sinónimos y errores («chinchorro», «refri», «amaca», «jamaca», «nebera», «yave», «mais», «semento», «repuetos») | correctos |
| Sin resultados, datos incompletos, pendientes y desactualizados | lo dice claramente, sin inventar |
| Navegador (Playwright, escritorio y móvil) | 261 pasadas, 3 omitidas a propósito, 0 fallidas |
| Accesibilidad (axe, WCAG 2.2 AA) | 0 problemas en 27 páginas, escritorio y móvil |
| SEO | producción 12 páginas, 10 indexables, sitemap exacto · prueba 65 páginas, ninguna indexable |
| Enlaces | producción 197 internos · prueba 1251 internos y 38 externos, 0 rotos |
| Sin ficticios en producción | 24 archivos revisados contra 107 huellas de datos de prueba: ninguna |
| Rendimiento (navegador local) | portada 67 KB en total (15 KB de JavaScript), 4 peticiones, LCP < 0,1 s, CLS 0, sin terceros |
| Lighthouse 12 | 100 en todo en 11 de 12 mediciones. La búsqueda con resultados en computadora sacó **86 en rendimiento**, probablemente porque los resultados se dibujan después de cargar la página y empujan el contenido. Mejora posible: dibujarlos antes de la primera pintura |

El arreglo de Firefox de Calcula Panamá va aparte, en el PR #73: la prueba pasó a la primera en Firefox. Como el fallo era intermitente, una sola pasada no lo garantiza del todo.

## Avisos

- La «Auditoría de dependencias» de Calcula Panamá sigue en rojo por avisos moderados que ya tenía la raíz (explicado en #72 y #73).
- La lista de corregimientos viene de AMUPA (2019).
- El Mercado Público de Penonomé existe según prensa local (2016 y 2017), pero no hay datos públicos de sus plantas ni puestos: es la primera visita sugerida.

## Lo que falta para publicar (decisiones del CEO)

1. Hacer las primeras visitas con la plantilla y aprobar qué se publica.
2. Crear los formularios «¿Sabes dónde conseguirlo?» y «No encuentro lo que busco» (y los de la 0.1).
3. Crear el repositorio `conecta-cocle` y decidir el dominio.
4. Auditoría de Dark sobre #75.
5. Autorizar la fusión y la publicación.
