# CP-ECON-003 — Investigación y expansión editorial 2027

Corte de investigación: **4 de diciembre de 2026, UTC**. Autoriza la investigación el CEO de Blue Lab Studios. Estado: **propuestas para revisión; ningún artículo publicado**. Rama independiente: `docs/cp-econ-003-investigacion-2027`, desde `origin/main` 118f775. Esta entrega solo agrega documentación bajo `docs/cp-econ-003/`.

La mejor expansión inicial combina presupuestos escolares y universitarios con economía práctica de las ferias de enero. Son asuntos vinculados a decisiones concretas de gasto y permiten llevar al lector hacia las calculadoras existentes. Para macroeconomía y Penonomé conviene actualizar las páginas que ya existen: otra guía general sobre los mismos temas fragmentaría la información y podría competir con ellas.

El resultado es un [catálogo de 48 propuestas](CATALOGO.md): **40 encargos con enfoques nuevos y 8 ampliaciones**. Cada uno contiene intención, consulta objetivo, fuentes con estado de verificación, enlace interno, gráfica propuesta, prioridad y evaluación cualitativa de competencia/potencial. El [registro de 28 fuentes](FUENTES.md) distingue documentos leídos de referencias localizadas y de aperturas fallidas. [SEO.md](SEO.md) explica la evidencia y sus límites. El [calendario de 30 días](CALENDARIO.md) organiza investigación y revisión, no publicación automática.

## Qué ya existe y qué cambia en el plan

El repositorio se actualizó antes de planificar: contiene 20 artículos económicos, cinco categorías y el observatorio de Penonomé, además de guías y calculadoras. Se conserva un [inventario](inventario-existente.json) con el commit exacto y una copia del sitemap público, que devolvió 77 URLs. La presencia en sitemap no prueba indexación, funcionamiento ni rastreo individual de esas páginas. No se hizo una auditoría técnica general ni se ejecutaron compilaciones: la entrega es documental.

Se reutilizarán las páginas de perspectivas 2027, finanzas públicas, deuda, Canal, minería, costo de vida, megaproyectos y Penonomé. La investigación no valida automáticamente todas las cifras que esas páginas contienen. En particular, la declaración del FMI consultada habla de un rango de mediano plazo: se debe localizar la tabla que respalde cualquier tasa puntual atribuida a 2027.

## Prioridades de diciembre de 2026

Preparar ECON-025 (presupuesto escolar), ECON-027 (costo universitario), ECON-034 (primera quincena), ECON-020 (ingresos estacionales) y ECON-006 (visita familiar a ferias). Son contenidos de utilidad inmediata para planificar gastos; la estacionalidad es una hipótesis editorial sustentada en el calendario y la cobertura pública, no un volumen medido.

Actualizar ECON-041/042/044/046 con la edición correcta de cada fuente antes de ampliar la cobertura. El presupuesto tiene una ley promulgada localizada, por lo que una noticia sobre el proyecto no basta para describir las asignaciones finales. Los resultados del Canal requieren conservar su período fiscal y estado de auditoría. La actualización de Penonomé (ECON-047) debe usar el nuevo PIB de Coclé como contexto provincial, nunca como PIB del distrito.

## Prioridades de enero de 2027

La Chorrera y Coclé: ECON-002/003/005/008, según confirmación del calendario y condiciones del organizador. Educación: ECON-026/029/033, condicionados a tarifas verificadas, metodología de empleo y cuadros presupuestarios. David se investiga desde enero para anticipar la temporada de marzo, sin afirmar fechas concretas no cotejadas. Carnaval entra en preparación, evitando cifras de derrama tomadas como ingreso neto.

Para publicaciones posteriores al 3 de enero, extender el mismo ciclo de evidencia, revisión y autorización; no programar una salida por día. Objetivo de capacidad propuesto: 4–6 investigaciones sólidas más 2–4 actualizaciones revisadas por mes, ajustable según fuentes y equipo. Es una pauta de trabajo, no compromiso de publicaciones ni pronóstico de tráfico.

## Hallazgos que cambian decisiones editoriales

El MIDA publicó el anuncio del calendario 2027 el 26 de noviembre. La página oficial confirma la programación, pero el calendario está en imagen: falta cotejar sus fechas antes de usarlas. La presentación de David describe impacto económico desde la perspectiva del organizador; pedir método y período, y distinguirlo de una evaluación causal independiente.

La serie revisada del PIB provincial 2018–2025 ya tiene ficha oficial del INEC con archivos descargables. Antes de elaborar gráficos, sustituir series completas de la misma edición, en lugar de añadir 2025 a una serie antigua sin revisar revisiones y unidades.

El PDF de ACODECO para colegios 2027 está accesible, pero el texto extraído muestra «actualizado el 28-09-2027», posterior al corte de esta investigación. No se corrige esa fecha por intuición. Sus cifras quedan pendientes de aclarar edición/fecha y de revisar visualmente la portada. Además, su muestreo es no probabilístico: no permite afirmar un costo promedio nacional. Se puede preparar el método de presupuesto escolar con importes del lector mientras se resuelve la fuente.

El balance turístico reciente de ATP apareció en búsqueda, pero su apertura falló. No se transcriben cifras como verificadas integralmente. FMI, MEF, Banco Mundial y CEPAL ofrecen perspectivas de distintas fechas: todas deben identificarse por edición y condición de proyección. Los resultados de búsqueda y noticias complementan la investigación, sin reemplazar los documentos primarios.

## Estructura propuesta y reutilización

Mantener `/economia/`, `/economia/tema/<categoria>/` y `/economia/regiones/`. Incorporar, cuando haya contenido aprobado suficiente, agrupaciones «Economía local y ferias» y «Producción y emprendimiento» dentro del sistema existente. No crear directorios vacíos ni una URL por cada provincia sin investigación diferenciada.

Para educación se propone `/educacion/` como índice futuro y `/educacion/guias/<slug>/` para explicaciones. Se conserva `/educacion/promedio-de-notas/`. Los nuevos slugs del catálogo son reservas, no rutas creadas. Una única URL atenderá variantes semánticas equivalentes; el año va en la URL solo cuando el documento es intrínsecamente anual. Las URLs existentes se mantienen.

El repositorio ya ofrece `src/content/economia/*.html` con cabecera META, `src/lib/economia-parse.ts`, `EconArticle.astro`, `EconCard.astro`, `EconPhoto.astro`, `econ-charts.ts` y estilos Midnight. Reutilizar esa base, sin introducir otra plataforma editorial. Antes de ampliar a educación, comprobar validación de metadatos, estado de publicación, fechas, referencias y búsqueda. Cada guía enlaza una herramienta con intención operativa distinta; el enlace de retorno debe aportar contexto.

Mantener negro/azul medianoche, contraste legible, tablas desplazables en móvil y HTML útil sin JavaScript. Los gráficos deben incluir tabla y texto equivalente. Una o dos gráficas por investigación cuando los datos lo permitan; el catálogo especifica la primera. Una segunda solo si responde otra pregunta. No dibujar series con estadísticas aún no verificadas ni rellenar valores faltantes.

## Fotografías, gráficas y fuentes

No se incorporan fotos en esta fase de propuestas. `src/data/economia.ts` ya registra fotografías Commons y sus créditos, incluidas las de Penonomé; también contiene ilustraciones IA, que no deben elegirse para estos encargos de fotografía real. Revalidar cada licencia al seleccionar el archivo, guardar autor, URL original, licencia, fecha de consulta y modificaciones. Una foto visible en prensa o una web oficial no implica permiso de reutilización. No presentar una imagen histórica como evento 2027 ni retratos de estudiantes identificables sin derechos/consentimiento adecuados.

Cada serie futura conservará CSV de origen o extracción verificable, unidad, universo, período, edición y condición (observado/estimado/proyectado). Los gráficos propuestos no están generados porque no se han encargado artículos completos ni auditado las series numéricas. Evitar comparar año fiscal con calendario, precios nominales con reales o PIB provincial con ingreso familiar. Los ejemplos didácticos deben identificarse y recalcularse de forma independiente.

## Riesgos y oportunidades

La expansión temática tiene valor si mantiene el vínculo entre explicación y decisión económica. Un portal generalista con decenas de textos superficiales diluiría la utilidad del sitio. Hay competencia fuerte de fuentes oficiales y prensa; el diferencial propuesto es contexto local, métodos transparentes, actualización y herramientas ya disponibles.

Los principales riesgos son fuentes con fechas inconsistentes, expectativas económicas presentadas como hechos, cifras promocionales de ferias, promesas de empleabilidad, datos territoriales insuficientes y canibalización con los veinte artículos existentes. Los temas de minería y presupuesto requieren revisión especializada. Tarifas, calendarios y condiciones comerciales se vuelven a comprobar inmediatamente antes de publicar.

No se dispone de métricas actuales de Search Console ni demanda cuantificada. El potencial del catálogo es una valoración editorial y no una proyección de visitas. No se confirman páginas indexadas ni posiciones de competidores. La medición posterior debe contrastar resultados reales por consulta y página, con ventanas comparables y estacionalidad.

## Entrega y continuidad

El calendario reserva revisión factual, matemática, editorial, permisos y aprobación del CEO. Ninguna entrada del catálogo autoriza publicar. Se entrega [MEMORIA-DARK.json](MEMORIA-DARK.json) como paquete de transferencia; no se ha escrito en un sistema externo de Dark ni se afirma una sincronización automática.

La verificación documental comprueba 48 IDs únicos, 40 propuestas nuevas, ocho ampliaciones, referencias de fuentes válidas, 30 fechas consecutivas, enlaces internos existentes y ausencia de cambios fuera de esta carpeta. No se ejecutan pruebas Astro o navegador porque no cambió producto, configuración ni contenido público.
