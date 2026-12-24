# Arquitectura de Conecta Coclé 0.1.0

## Resumen

Sitio **100 % estático** hecho con Astro 7. Se compila a HTML, CSS y un poco de JavaScript, y se puede servir desde GitHub Pages sin servidor, base de datos, cuentas ni pagos.

```
src/data/*.json ──► validación (src/lib/validacion.mjs) ──► Astro genera HTML ──► dist/ ──► GitHub Pages
                         │ si falla, la compilación se detiene
```

## Carpetas

| Carpeta | Qué hay |
|---|---|
| `src/data/` | Base de datos comercial en JSON: `negocios.json` (producción), `negocios-prueba.json` (12 ficticios), `categorias.json`, `sectores.json`. |
| `src/lib/` | Lógica pura: `validacion.mjs` (reglas de publicación), `busqueda.ts` (normalizar y puntuar), `fechas.ts` (6 meses, fechas en español, hoy en Panamá), `enlaces.ts` (WhatsApp, teléfono, Google Maps, formularios), `datos.ts` (carga según el modo). |
| `src/pages/` | Rutas: portada con buscador, `negocios/[slug]/`, `categorias/`, `categorias/[slug]/`, `sectores/`, `sectores/[slug]/`, `registrar/`, `reportar/`, `como-funciona/`, `privacidad/`, `terminos/`, `404`, `robots.txt`. |
| `src/components/` | Tarjeta de negocio, buscador y lista filtrada. |
| `src/scripts/` | JavaScript del navegador: `buscar.ts` (filtra las tarjetas ya renderizadas) y `vigencia.ts` (recalcula el aviso de 6 meses con la fecha del visitante). |
| `src/styles/global.css` | Identidad visual propia (verde monte, barro y arena), distinta de Calcula Panamá. |
| `scripts/` | `validar-datos.mjs`, `verificar-seo.mjs`, `verificar-enlaces.mjs`, `servidor.mjs` (imita GitHub Pages en subcarpeta). |
| `pruebas/` | Pruebas unitarias con `node --test` (buscador, fechas, enlaces, validación, contraste de colores). |
| `e2e/` | Pruebas de navegador con Playwright: navegación, buscador, fichas, móvil, accesibilidad (axe), rendimiento y capturas. |

## Modos de compilación

| Variable | Efecto |
|---|---|
| *(ninguna)* | **Producción**: usa `negocios.json`. Indexable, con sitemap. Hoy está vacío y muestra «Estamos sumando los primeros negocios». |
| `DATOS=prueba` | Usa `negocios-prueba.json`, muestra un aviso en cada página, pone `noindex, nofollow`, `robots.txt` bloquea todo y no genera sitemap. |
| `SITE_URL`, `BASE_PATH` | Dónde se publica. Por defecto `https://gabrielvillarreta555-code.github.io/` + `/conecta-cocle/`. Con dominio propio: `SITE_URL=https://dominio/` y `BASE_PATH=/`. |
| `FORM_REGISTRO_URL` | Enlace del formulario externo de registro. Sin él, el botón dice «muy pronto». |
| `FORM_REPORTE_URL` | Enlace del formulario de reporte. Admite `{id}`, `{nombre}` y `{url}` para prellenar. |
| `WHATSAPP_CONTACTO` | WhatsApp de Conecta Coclé (507 + celular) como alternativa para reportes y registros. |
| `CORREO_CONTACTO` | Correo para solicitudes de privacidad. Sin él, la política remite al formulario de reporte. |
| `OUT_DIR` | Carpeta de salida (`dist` por defecto). |

## Buscador

- Todas las tarjetas vienen en el HTML: **funciona sin JavaScript** (se ven todas y las fichas abren).
- Con JavaScript, `buscar.ts` lee un índice JSON incrustado (nombre, categoría, sector, productos, referencia) y oculta, muestra y ordena las tarjetas.
- La búsqueda no distingue mayúsculas, tildes ni eñes («canaveral» encuentra «Cañaveral»). Todas las palabras deben aparecer. El nombre pesa más que el producto, y el producto más que la categoría o el sector.
- Filtros de categoría y sector (corregimiento). La búsqueda se refleja en la dirección (`?q=…&categoria=…&sector=…`) para poder compartirla.
- No se envía nada a ningún servidor.

## Reglas de publicación (validación al compilar)

`src/lib/validacion.mjs` detiene la compilación si:

- un negocio publica WhatsApp, teléfono, ubicación o fotos **sin autorización registrada para ese dato** (ajuste 3, Ley 81 de 2019);
- un negocio de prueba (o con id `cc-prueba…`) llega a producción (ajuste 5);
- un número de prueba no está en el rango inexistente `507 0000…` (para que un botón de ejemplo nunca escriba a alguien real);
- aparece un campo no permitido (reseñas, calificaciones, nombre del dueño, etc.);
- la categoría o el sector no existen, el sector no es un corregimiento de Penonomé, hay ids o slugs repetidos, fechas inválidas o futuras, o un enlace de mapa que no es de Google Maps.

## Fichas desactualizadas (ajuste 4)

Una ficha con 6 meses o más desde su `actualizado` muestra «Más de 6 meses sin actualizar». Se calcula al compilar y otra vez en el navegador con la fecha de Panamá, porque un sitio estático puede quedarse meses sin recompilar.

## SEO

- `<title>`, descripción, `canonical` absoluta, `og:*`, idioma `es-PA`.
- `sitemap-index.xml` (solo producción, sin la 404) y `robots.txt` con su ubicación.
- JSON-LD: `WebSite` con `SearchAction` en la portada; en cada ficha el tipo de negocio según la categoría (`Bakery`, `HardwareStore`, …) con dirección en Coclé, coordenadas, mapa, formas de pago y `dateModified`, más `BreadcrumbList`. **Nunca** `aggregateRating` ni `review`.
- Categorías y sectores sin negocios no generan página (evita páginas vacías indexadas).

## Privacidad del visitante

Sin cookies, sin analítica, sin anuncios, sin fuentes ni scripts de terceros. Las únicas salidas son los enlaces que el visitante toca: WhatsApp, Google Maps, teléfono y los formularios externos.

## Pruebas y CI

`.github/workflows/conecta-cocle.yml` (en la raíz del repositorio) corre solo en pull requests que tocan `conecta-cocle/`, con permisos de solo lectura, y **no publica nada**. Sube como artefacto las capturas, resultados de Playwright, axe, rendimiento y Lighthouse.

## Mudanza al repositorio propio

1. Crear el repositorio `conecta-cocle` vacío.
2. Copiar el contenido de esta carpeta a su raíz y mover `.github/workflows/conecta-cocle.yml` quitando `working-directory` y el filtro `paths`.
3. Añadir un flujo de publicación en GitHub Pages que compile **sin** `DATOS=prueba`.
4. Quitar `conecta-cocle` del `exclude` de `tsconfig.json` de Calcula Panamá.
