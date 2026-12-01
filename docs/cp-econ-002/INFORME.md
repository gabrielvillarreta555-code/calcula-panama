# CP-ECON-002 — Integración de la revista económica

Fecha: 1 de diciembre de 2026 · Rama: `claude/cp-econ-002` (desde `main` 507627b) · Estado: **sin fusionar ni desplegar**.

## 1. Resumen

La sección `/economia/` queda integrada en Calcula Panamá con la identidad Midnight Edition. Incluye:

- la portada con 12 indicadores nacionales;
- 5 categorías;
- las 15 investigaciones completas, con 32 gráficos y 12 simuladores;
- una página de fotografías y método;
- el enlace a Economía en el menú principal, el índice, el colofón, el buscador y la portada del sitio.

Las 45 páginas que ya existían se conservan. El sitio pasa de 45 a 67 páginas; el sitemap, de 43 a 65 URL.

## 2. Rutas nuevas (22)

| Ruta | Contenido |
|---|---|
| `/economia/` | Portada: indicadores, categorías y 15 tarjetas |
| `/economia/<slug>/` (15) | `cobre-panama`, `canal-de-panama`, `inversion-extranjera`, `deuda-publica`, `costo-de-vida`, `sectores-productivos`, `megaproyectos`, `crecimiento-y-salarios`, `perspectivas-2027`, `como-circula-el-dinero`, `sistema-bancario`, `comercio-internacional`, `desempleo`, `finanzas-publicas`, `dolarizacion` |
| `/economia/tema/<categoría>/` (5) | `recursos-y-comercio-exterior`, `estado-y-finanzas-publicas`, `trabajo-y-hogares`, `estructura-de-la-economia`, `claves-para-entender` |
| `/economia/fotografias-y-metodo/` | Autores, licencias y método editorial |

## 3. Archivos

**Nuevos**
- `src/content/economia/01…15-*.html`: texto de cada investigación, con su cabecera META y su metodología.
- `src/data/economia.ts`: categorías, indicadores y créditos fotográficos.
- `src/lib/economia.ts` y `src/lib/economia-parse.ts`: carga y análisis de los artículos.
- `src/lib/search-match.ts`: búsqueda local sin datos (ver §7).
- `src/scripts/econ-charts.ts`: gráficos de barras, barras apiladas, pares, líneas y columnas, en HTML y SVG, sin librerías.
- `src/styles/economia.css`: estilos de la sección sobre los mismos tokens de Midnight Edition.
- `src/components/economia/`:
  - `EconArticle.astro`, plantilla del artículo;
  - `EconCategoryPage.astro`, página de categoría;
  - `EconCard.astro`, tarjeta de investigación;
  - `EconPhoto.astro`, foto con su crédito.
- `src/pages/economia/`: 22 páginas; cada artículo y cada categoría es un archivo de 3 líneas.
- `public/economia/fotos/`: 60 archivos (15 fotos en AVIF y WebP, a 800 y 1200 px), 3.5 MB en total.
- `tests/economia.test.ts` (26 pruebas) y `e2e/economia.e2e.ts` (20 pruebas).

**Modificados**
- `src/layouts/Layout.astro` y `src/layouts/EditorialPage.astro`: props opcionales `image` (og:image propia) y `ogType`. Sin ellas, todo queda igual que antes.
- `src/components/editorial/EdMasthead.astro`, `EdColophon.astro` y `src/components/fx/FxHeader.astro`: enlace a Economía.
- `src/lib/search-index.ts`: las 16 entradas de Economía en el buscador; las funciones puras pasan a `search-match.ts`.
- `src/pages/index.astro`: una tarjeta «Nueva sección · Economía» en la Revista.
- `src/data/ad-policy.json`: las 22 rutas con nivel `never`. La publicidad sigue pausada y el nivel lo decide el CEO.
- `e2e/navegacion-completa.e2e.ts`: las rutas de Economía se alcanzan a través de `/economia/`.
- `README.md`: sección sobre cómo mantener Economía.

## 4. Control de calidad de los datos

**Verificación independiente.** `tests/economia.test.ts` recalcula desde los datos de origen (INEC, MEF, FMI, SBP, ACP y Acodeco) unas 60 cifras derivadas y comprueba que el texto publicado muestre el mismo valor redondeado. Algunos ejemplos:
- la contribución de la minería al PIB de 2024 (−1.97 puntos);
- el peso del Canal en los ingresos del Gobierno Central (27.9 %);
- la deuda sobre el PIB (65.6 %);
- el deflactor del IPC 2019-2025 (1.0515);
- el peso de la canasta básica en el salario mínimo (58.2 %);
- el interés anual de la tarjeta (363.56);
- las sumas de ingresos y gastos públicos, que cuadran con los totales del MEF.

**Correcciones hechas en esta fase**

1. **Recuento de la entrega anterior.** Informé 32 gráficos y 12 simuladores, pero eran 31 y 10. Añadí un gráfico (destinos de exportación, INEC) y dos simuladores útiles: fondo de emergencia para 2027 y efecto de los nuevos buscadores de empleo sobre la tasa de desempleo. Ahora son 32 y 12, y la prueba lo comprueba.
2. **Series incompatibles.** En Cobre Panamá, el gráfico del déficit mezclaba el FMI (2022-2024, sin la ACP) con el MEF (2025). Ahora solo usa la serie del FMI, y el dato del MEF se explica en el pie.
3. **Comparación de escalas.** En Megaproyectos, el gráfico comparaba costos plurianuales con la inversión pública de un solo año. Se eliminó esa barra.
4. **Períodos.** En Desempleo, «77,231 más que un año antes» comparaba agosto de 2026 con septiembre de 2025. Ahora lo dice así. En Costo de vida se añadió una nota de que la canasta, el salario mínimo y la mediana salarial tienen fechas distintas.
5. **SEO.** Cuatro títulos pasaban de 60 caracteres y se acortaron. Cada investigación tiene ahora una descripción propia de 110 a 160 caracteres.
6. **Fuentes.** Todos los pies de gráfico citan su fuente, y la prueba lo exige.

**Licencias fotográficas.** Volví a consultar las 15 en la API de Wikimedia Commons el 1 de diciembre de 2026:
- 4 son CC0;
- 1 es CC BY 4.0;
- 10 son CC BY-SA 3.0 o 4.0.

Ninguna tiene restricciones adicionales. El autor y la licencia aparecen en cada pie de foto y en `/economia/fotografias-y-metodo/`. Cobre Panamá se presenta temporalmente con una portada tipográfica, sin foto.

## 5. Pruebas ejecutadas

| Comando | Resultado |
|---|---|
| `npm test` | 20 archivos, **375 pruebas** (349 anteriores + 26 nuevas) |
| `npm run check` | 0 errores, 0 avisos |
| `npm run build` (dominio propio) | 67 páginas |
| `npm run verify:seo` | Correcto: 65 URL; canonical, robots.txt, CSP estricta y ads.txt correctos |
| `npm run check:app`, `build:app`, `verify:app` | Correcto: la app sin publicidad no cambia (4 páginas) |
| `npm run test:e2e` (Chromium) | **145/145** (125 anteriores + 20 nuevas) |
| `npm run test:isolation` | 9/9 |
| Firefox y WebKit (`playwright.browsers.config.ts`) | En CI (ejecución manual sobre la rama): la primera pasada falló solo «navegación completa» en WebKit iPhone por tiempo (el límite fijo de 3 min no alcanzaba para 65 rutas). El límite ahora escala con el número de rutas |

**Qué comprueban las pruebas e2e nuevas**
- **Portada:** 12 indicadores, 15 tarjetas, 5 categorías y ninguna petición externa.
- **Cada artículo:**
  - un solo H1, el título y la descripción correctos, canonical y `og:type=article`;
  - los JSON-LD Article y BreadcrumbList;
  - todos sus gráficos dibujados sin error;
  - la foto cargada o la portada tipográfica en Cobre Panamá;
  - los enlaces a las calculadoras y la navegación anterior y siguiente;
  - sin desborde horizontal a 390 px y sin errores de JavaScript.
- **Simuladores:** los 12 dan el valor inicial correcto y 5 de ellos responden a los controles; con una entrada inválida muestran un aviso.
- **Navegación del sitio:** categorías, créditos, menú de las herramientas, cabecera editorial, buscador y sitemap.
- **Accesibilidad:** las imágenes tienen texto alternativo, los gráficos SVG tienen `aria-label` y todos los controles tienen etiqueta.
- **Rendimiento:** ningún script del sitio contiene el texto de las investigaciones, y el JavaScript por página no pasa de 60 KB.

## 6. Rendimiento

| Recurso | Tamaño |
|---|---|
| HTML de un artículo (gzip) | 7-11 KB |
| `econ-charts` (gzip) | 2 KB, solo en los artículos |
| `economia.css` (gzip) | 2 KB, solo en Economía |
| Foto principal | AVIF de 800 px: 17-52 KB; WebP de 1200 px: 58-147 KB. Prioridad alta en la principal, carga diferida en las tarjetas |
| Buscador | +1.5 KB de HTML por página (16 entradas más) |

- Las imágenes declaran ancho y alto, así que no desplazan el contenido al cargar.
- Los gráficos se redibujan con `ResizeObserver` y no usan animaciones.

**Regresión detectada y corregida.** El buscador del sitio importaba `search-index.ts`, que ahora carga los artículos. Por eso el JavaScript de la cabecera editorial pasó de 3 KB a 151 KB en todas las páginas. Separé las funciones puras en `search-match.ts`: el script volvió a su tamaño original y una prueba e2e impide que vuelva a ocurrir.

## 7. Vista previa

Hay una vista previa privada con el sitio completo compilado desde esta rama. Para que funcione fuera del dominio, se generó desde `dist/` con rutas relativas y la carpeta `_astro` renombrada a `astro`. Ese cambio afecta solo a la vista previa: el repositorio no se toca. Los resultados que valen son los de las pruebas de la §5.

## 8. Riesgos y pendientes

1. **Foto de Cobre Panamá.** Falta una fotografía autorizada de la mina; se puede pedir a la ACP, al MICI o a una agencia.
2. **Estudio del CONEP.** El PDF completo pesa más de 10 MB y no pude leerlo. Sus cifras se citan a través del MEF y de la prensa.
3. **Cifras de 2026 vía prensa.** El desempleo de agosto, la inflación de septiembre, la deuda de septiembre, los resultados preliminares del Canal y el presupuesto de 2027 vienen de prensa que cita al INEC, al MEF o a la ACP. Conviene contrastarlos con el boletín oficial antes de publicar.
4. **Caducidad.** Los indicadores y varios datos quedarán desactualizados. El proceso para actualizarlos está en el README, y la prueba unitaria obliga a revisar las cifras derivadas.
5. **Publicidad.** Las 22 rutas tienen nivel `never` hasta que el CEO lo decida. Los simuladores aceptan montos del usuario: no son datos personales, pero conviene evaluarlo con la política vigente.
6. **Scripts en línea.** Los simuladores dependen de que la CSP estricta mantenga `'unsafe-inline'`, como ya hace hoy. Si algún día se endurece, habría que moverlos a módulos.
7. **Firefox y WebKit.** Los cubre la CI del PR, no la ejecución local.
8. **Revisión editorial humana.** Pendiente antes de publicar, incluida la neutralidad en Cobre Panamá y en Perspectivas.
9. **Fecha de actualización.** El sitemap sigue sin `lastmod`; los artículos declaran `dateModified` en su JSON-LD.

No se ha fusionado ni desplegado nada. La publicación requiere la autorización expresa del CEO.
