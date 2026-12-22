# CP-DEPS-001 — publicación (22 de diciembre de 2026)

Autorización del CEO: 22-12-2026, 18:57 UTC, con condiciones. Esta rama se actualizó con main en `c8d79d3` (incluye las 6 páginas publicadas hoy) antes de repetir todas las comprobaciones.

## Condiciones y resultado

| Condición | Resultado |
|---|---|
| Rama al día con main | Fusión de main `c8d79d3` en la rama, sin conflictos. |
| Resolver los 5 avisos moderados | `npm audit`: 5 moderados antes (astro, css-select, css-what, semver, svgo), 0 después. Ver `datos/publicacion-*-audit.txt`. |
| Sin `npm audit fix --force` | No se usó. El «arreglo» que propone npm para 4 de los avisos es bajar Astro a 5.15.9 (cambio mayor hacia atrás); se descartó. El cambio es un `overrides` de svgo (css-select ^7.0.0, css-what ^8.1.0) y semver 7.8.6 en el lockfile. |
| Sin desactivar controles ni ocultar avisos | La auditoría de CI (`dependency-audit`) sigue igual y falla si hay cualquier aviso. No se tocaron workflows, CSP ni guardias. |
| Pruebas unitarias, de integración y de navegador | Local: 439 pruebas, `astro check` sin errores, `verify:seo` (92 URL) y `check:app` / `build:app` / `verify:app` correctos. CI del PR: Pruebas, Navegadores (Firefox, WebKit, WebKit iPhone), Interfaz móvil (incluye Android emulado y aislamiento de Mi Quincena) y auditoría. |
| Calculadoras con resultados correctos | Las pruebas de todas las calculadoras pasan, y el sitio compilado es idéntico byte a byte (abajo). |
| Diseño, URLs, sitemap y metadatos sin cambios | `dist` de main y de esta rama: 263 archivos con la misma lista SHA-256 (hash de la lista `7696d1da…2667f00b` en ambos). |
| Aislamiento y privacidad de Mi Quincena | `verify:app`: 5 páginas, CSP estricta, noindex y sin recursos de terceros; las pruebas de aislamiento corren en «Interfaz móvil». |
| AdSense pausado | `src/data/ad-policy.json`: `active: false`. |
| Reversión | Ver abajo. |

## Dependencias que cambian

- css-select 5.x → 7.0.0 (solo bajo svgo, por `overrides`)
- css-what 6.x → 8.1.0 (solo bajo svgo, por `overrides`)
- domhandler 6, domutils 4, nth-check 3, boolbase 2 (arrastradas por css-select 7)
- semver → 7.8.6

svgo se usa solo al compilar; la prueba de `inlineStyles` con selectores da la misma salida antes y después.

## Reversión

El cambio solo toca `package.json` y `package-lock.json` (y esta carpeta de evidencias). Para volver atrás: `git revert <commit de la fusión>` en main y publicar; el despliegue de GitHub Pages vuelve a la compilación anterior, que es idéntica byte a byte. Commit de main antes de la fusión: `c8d79d3`.

## Comprobación local completa

```
## npm test
 Test Files  31 passed (31)
      Tests  439 passed (439)
## npm run check
- 0 errors
- 0 warnings
- 5 hints

## verify:seo
Verificación SEO correcta: 92 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
## app
- 5 hints

18:59:18 [build] Complete!
Verificación de la app correcta: 5 páginas en dist-app, CSP estricta, noindex y sin recursos de terceros.
## AdSense
active: false
svgo inlineStyles: salida idéntica antes y después
```
