# Cómo retomar Calcula Panamá en una nueva sesión

Actualizado el 2 de diciembre de 2026. Sustituye a `docs/cp-seo-002/RETOMAR.md`, del 29 de noviembre.

## 1. Estado en GitHub

| Referencia | Commit | Contenido | Estado |
|---|---|---|---|
| `main` | `b7473a4` | Versión estable en producción: sitio principal (GitHub Pages) y app (Cloudflare Pages) | Publicada |
| `respaldo/estable-2026-12-02` | `b7473a4` | Respaldo de esa versión | — |
| `respaldo/estable-2026-11-29` | `00a879d` | Respaldo anterior (PR #53) | Se conserva |
| `feat/cp-seo-002-expansion-2027` | `c233611` | Calculadoras de declaración de renta e impuesto de inmueble, pregunta de carnaval 2027, informe, fuentes y capturas | **Sin publicar.** Hoy **choca con `main`** en `e2e/herramientas-cotidianas.e2e.ts` y `src/components/editorial/EdColophon.astro` |
| `feat/cp-seo-002-enero-2027` | `9b9e86c` | La rama anterior más el paso de títulos y textos a 2027 | **Sin publicar.** Choca con `main` en los dos archivos anteriores, más `src/data/expansion-tools.ts` y `src/pages/calculadoras/decimo-tercer-mes.astro` |
| `docs/seo-crecimiento-dic-2026` | `415abb4` | Informe final de CP-SEO-001 | Solo documentación |
| `docs/cp-seo-003-cierre` | `eb4d10b` | Informe final de CP-SEO-003 | Solo documentación |
| `docs/respaldo-2026-12-02` | — | Este documento | Solo documentación |

Las etiquetas Git no se pueden subir desde estas sesiones: el proxy corta el envío. Los respaldos se hacen como ramas `respaldo/…`. Para tener además una etiqueta, créala en GitHub en **Releases → Draft a new release**, sobre el commit del respaldo.

## 2. Qué se publicó entre el 29 de noviembre y el 2 de diciembre

| PR | Contenido |
|---|---|
| #54 | CP-SEO-004: posicionamiento 2027 |
| #55 | CP-SEO-005: calendario oficial de pagos del Gobierno, og:image y enlaces internos |
| #56 | CP-ECON-002: sección Economía (15 investigaciones, gráficos y simuladores) |
| #57 | CP-ED-001: cinco guías de deuda con tarjetas y préstamos de auto |
| #58 | CP-ED-DIC-001: deuda con tarjetas y Ley 64 |
| #59 | CP-ED-DIC-002: factura eléctrica, subsidio de combustible y pagos a jubilados |
| #60 | Nueva imagen principal de la portada |
| #61 | CP-REG-001: Observatorio Económico de Penonomé |
| #62 | CP-ADS-004: respaldo en lugar de borrado, endurecimiento de la app y pruebas de producción |
| #63 | CP-ADS-005: Mi Quincena pasa a `app.calculapanama.com` (`quincenaMoved: true`), **publicidad desactivada** |
| #64 | La app envía `Cache-Control: public, max-age=0, must-revalidate, no-transform` (ver §3) |

Los informes de cada entrega están en `docs/` (`cp-seo-004/`, `cp-seo-005/`, `cp-reg-001/`, `cp-ads-004/` y otros).

## 3. Infraestructura y aislamiento (verificado el 2 de diciembre de 2026)

- **Sitio principal:**
  - `calculapanama.com` lo sirve GitHub Pages; en Cloudflare, los registros A y `www` están en «DNS only».
  - 77 URLs en el sitemap.
  - Ningún script de seguimiento, publicidad ni recurso externo.
- **App:** `app.calculapanama.com` lo sirve el proyecto `calcula-panama-app` de Cloudflare Pages (CNAME `app`, proxied). Mi Quincena vive ahí.
- **Baliza de Cloudflare Web Analytics:**
  - Cloudflare insertaba en la app la baliza (`static.cloudflareinsights.com/beacon.min.js`), con un token que empieza por `f84e16`. No estaba en el código.
  - La CSP la bloqueaba y no se enviaba ningún dato, pero hacía fallar en Chromium las pruebas «sin terceros».
  - **El panel no permite desactivarla.**
  - **Solución (PR #64):** `no-transform` en `app/public/_headers`, el método documentado por Cloudflare. `verify:app` y la validación de producción exigen esa cabecera. **No la quites:** la baliza volvería a aparecer.
- **Validación de producción:**
  - Workflow `produccion.yml` con **`check_app: "1"`**, ahora que la app existe.
  - Última ejecución: `46977820290`, sobre `b7473a4`: **19 pasaron y 0 fallaron.** Las 9 omitidas son las comprobaciones de infraestructura, que por diseño solo corren en Chromium.
  - Cubre Chromium, Firefox, WebKit y WebKit iPhone.
- **Pruebas locales en `main` + #64:** vitest 403/403, `verify:app` correcto, aislamiento 10/10.

## 4. Pasos técnicos para retomar

```bash
git fetch origin
git checkout main && git pull
npm ci                                  # main usa una versión de Playwright más nueva que la del entorno
npx vitest run
npm run build && npm run verify:seo
npm run build:app && npm run verify:app
CHROMIUM_PATH=/opt/pw-browsers/chromium npx playwright test --trace off
CHROMIUM_PATH=/opt/pw-browsers/chromium npx playwright test --config playwright.isolation.config.ts --trace off
```

**Pruebas de producción en local:** `playwright.production.config.ts` no acepta `CHROMIUM_PATH`. Usa una configuración temporal **fuera del repositorio** con `launchOptions: { executablePath: '/opt/pw-browsers/chromium' }`, y ejecuta con `NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt PROD_CHECK_APP=1`. Firefox y WebKit solo están disponibles en GitHub Actions.

**Al publicar:**
- Un PR por rama, con fusión *squash* y el SHA del PR (`gh api … /merge -f sha=…`).
- Comprueba las verificaciones con `gh api repos/…/commits/{sha}/check-runs`; hay 6, incluida «Cloudflare Pages».
- Después, verifica la producción y lanza `produccion.yml`.

**Herramientas:** el servidor MCP de GitHub ya no está disponible. Usa `gh api` (REST); `gh pr` y `gh repo` no funcionan.

## 5. Pendientes, por orden

1. **CP-SEO-002, expansión:** integrar `main` en la rama y resolver los dos conflictos. La portada se renumeró y el colofón cambió; hay que mantener los enlaces nuevos de renta e inmueble. Comprobar que no duplica contenido de CP-SEO-004 o CP-SEO-005. Repetir las pruebas y presentarla para aprobación.
2. **CP-SEO-002, enero (1 al 5 de enero de 2027):** rehacerla sobre `main` actualizado, aplicando de nuevo el commit `9b9e86c` con cherry-pick y resolviendo los conflictos del décimo y de `expansion-tools.ts`. Requiere aprobación.
3. **Antes del 15 de abril de 2027:** revisar la guía «Cómo administrar el décimo», escrita para la partida de diciembre.
4. **AdSense** (con autorización expresa):
   1. Verificar el sitio por `ads.txt`.
   2. Publicar el mensaje de consentimiento (CMP).
   3. `ad-policy.json` → `"active": true`.
   4. Pedir la revisión.
5. **Documentación oficial pendiente:**
   - Resolución ANA 049 (courier): `tramites.ana.gob.pa`, host ya permitido; la descarga necesita permiso.
   - Ley 468 de 2025 (Gaceta 30264-A): Infojurídica, también permitida.
   - DE 43 de 2026 (calendario escolar).
6. **Siguiente ciclo propuesto** (ver `docs/cp-seo-002/INFORME.md` en su rama):
   1. Calendario escolar y presupuesto de regreso a clases.
   2. Costo de un empleado (antes de abril de 2027).
   3. Licencia de maternidad.
   4. Courier.
   5. Interés compuesto.

## 6. Reglas permanentes

- **Publicidad desactivada** hasta la autorización expresa.
- **Toda publicación necesita una aprobación explícita del CEO;** «sigue» no es una aprobación.
- No publicar datos legales, financieros ni estadísticos sin una fuente oficial verificada.
- El modo de interés preferencial sigue desactivado (`PREFERENTIAL_MODE_PUBLIC = false`).
- No eludir protecciones contra bots (Incapsula en `gacetaoficial.gob.pa` y `mitradel.gob.pa`).
- No rediseñar.
- No modificar Vélix (velixblue.com).
- Conservar `blue-security.yml` y `blue-private-tests.yml`.
- La app nunca carga scripts de terceros: la CSP y `no-transform` se mantienen.
- No eliminar ramas ni archivos sin indicación.
- Informes en español.
- Nunca compartir el correo del usuario con servicios externos.
