# CP-ECON-004 — Primer lote para revisión

Fecha de corte: 4 de diciembre de 2026. Rama `feat/cp-econ-004-lote-1`, base `main` 118f775. **No fusionar ni desplegar: pendiente de autorización expresa del CEO.**

Se inicia la producción del catálogo CP-ECON-003 con tres artículos completos. El resto de los 48 encargos conserva estado pendiente en `PROGRESO-48.json`: no se presenta como producido. El calendario de CP-ECON-003 es un orden de trabajo; esta autorización permite iniciar el primer lote antes del 5 de diciembre. No se creó una automatización ni se fijaron publicaciones futuras.

## Artículos preparados

| Encargo | Ruta preparada en la rama | Contenido y valor |
|---|---|---|
| ECON-025 | `/economia/presupuesto-escolar/` | Gastos iniciales y recurrentes, fechas de pago, ejemplo de B/.1,030 y enlaces a ahorro, Mi Quincena y Modo Pasillo. |
| ECON-027 | `/economia/costo-carrera-universitaria/` | Cargos, materiales, movilidad, duración, ayudas y financiación; ejemplo hipotético de ocho y nueve períodos. Sin tarifas universitarias inventadas. |
| ECON-003 | `/economia/ferias-cocle-productores/` | Agricultores, comercio, transporte, hoteles, restaurantes y artesanos; gasto adicional frente a desplazado, empleo temporal y contexto de Penonomé. Incluye simulador de equilibrio. |

Los dos slugs educativos que CP-ECON-003 reservaba bajo `/educacion/guias/` se preparan dentro de `/economia/`, usando su arquitectura real y categoría Trabajo y hogares. No existía una página pública para esos slugs, por lo que no se cambia ni redirige una URL publicada. No se crea un índice educativo vacío. La decisión se documenta para revisar una futura agrupación cuando haya más contenido.

El artículo ferial cubre mecanismos compartidos de la temporada de enero sin duplicar calendarios ni afirmar fechas concretas no cotejadas. Incluye contexto provincial y un párrafo sobre riesgos macro de 2027; no reemplaza las ampliaciones pendientes de Penonomé y perspectivas nacionales. Los encargos ECON-002, 004 y 006 permanecen pendientes, aunque el lote aporta contexto relacionado.

## Fuentes, datos y fotografías

Se descargó y leyó `Educación 2025` del INEC: cuadro 1 (matrícula por nivel) y cuadro 4 (matrícula universitaria por dependencia). El PDF original se conserva en `fuentes/educacion-2025.pdf`. Se releyó la fila Penonomé del cuadro 1 del Censo 2023, ya archivado en `docs/cp-reg-001/fuentes/inec-censo2023-cuadro1-viviendas-caracteristicas.pdf`. La cifra agropecuaria no se presenta como empleo creado por una feria.

Se consultaron directamente el anuncio MIDA del calendario 2027, el portal de matrícula de la Universidad de Panamá y la declaración del FMI de octubre de 2026. La información universitaria consultada corresponde a matrícula 2026, no acredita aranceles 2027. Las fuentes y limitaciones aparecen al final de cada artículo. La inconsistencia de ACODECO no está resuelta y **ninguna de sus cifras escolares se usa**.

Hay seis gráficos: tres estadísticos históricos y tres ejemplos didácticos con supuestos explícitos. Todos llevan pie de fuente y tabla de valores disponible sin JavaScript. No se confunden ejemplos con encuestas de precios o previsiones de impacto económico.

Se reutilizan tres fotografías reales de Commons, sin generar imágenes ni descargar nuevas:

| Archivo existente | Autor | Licencia reconsultada | Uso |
|---|---|---|---|
| Avenida Central ciudad de Panamá 2018.jpg | Mónica J. Mora | CC BY-SA 4.0 | Contexto comercial del presupuesto escolar; se identifica como fotografía de 2018. |
| Parte Interior de la Estación del Metro de Panamá de Villa Zaita.jpg | AnyGang | CC0 | Transporte cotidiano del estudiante; no se presenta como campus. |
| Penonomé 25.jpg | Luna Delgado 333 | CC BY-SA 4.0 | Contexto del comercio local; no representa una feria 2027. |

Las respuestas de la API Commons están en `fuentes/licencia-0.json` a `licencia-2.json`, con URL original, autor y licencia. Las imágenes existentes no se modificaron; se conservan sus créditos y formatos. `SHA256SUMS` identifica los documentos de esta entrega.

## Arquitectura, interacción y SEO

Se reutilizan META, `EconArticle`, `EconPhoto`, gráficos y estilos Midnight. Se añade `reviewed` opcional por artículo para que `Article.dateModified` refleje la revisión real del lote sin cambiar la fecha de los artículos anteriores.

El único motor nuevo es `fairBudget`: un producto con costos fijos, precio, costo variable y unidades. Trabaja en centésimos, redondea unidades de equilibrio hacia arriba y declara que margen no positivo no permite recuperar costos mediante ventas adicionales. Rechaza negativos, no finitos, unidades fraccionarias y valores fuera de los límites declarados. No altera fórmulas existentes ni guarda/envía importes. No se encontró función equivalente en el repositorio; se evita duplicar ahorro, préstamos y presupuesto familiar.

Los artículos tienen título SEO y descripción propios, H1 único, canonical, datos Article/BreadcrumbList, fecha de revisión, fotografías con alt y enlaces internos. La colección existente los incorpora en Economía, categoría y buscador; el sitemap de la compilación incluye sus rutas. Esto ocurre solo en la rama, **no en producción**. Las nuevas rutas tienen publicidad `never`; el interruptor global permanece desactivado.

Se revisó el listado de PR abiertos: #35, #34, #19 y #6. El contenido Responde de #34 usa otra colección; se comprueba solapamiento antes de avanzar otros lotes. No se crean textos provinciales intercambiables ni otra guía de perspectivas generales.

## Verificación y autorización

Resultados detallados en `VERIFICACION.md`. Las capturas reales se guardan en `capturas/`. El paquete `MEMORIA-DARK.json` registra avance, pendientes y condiciones para continuar; no se escribió a un sistema externo de Dark.

El CEO debe revisar estos tres artículos y autorizar su publicación. Hasta entonces se mantienen en la rama y PR, sin fusión ni despliegue. Preparar después La Chorrera y visitas familiares con información confirmada; para las ampliaciones regional y macro, recuperar la serie provincial revisada y las tablas originales de proyecciones por edición.
