# Cómo retomar Calcula Panamá en una nueva sesión

> **Desactualizado.** La guía vigente está en `docs/RETOMAR.md` de la rama `docs/respaldo-2026-12-02` (2 de diciembre de 2026). Este archivo se conserva como registro del 29 de noviembre.


Respaldo del 29 de noviembre de 2026.

## 1. Estado guardado en GitHub

| Referencia | Commit | Contenido | Estado |
|---|---|---|---|
| `main` | `00a879d` | Versión estable publicada en https://calculapanama.com (43 URLs, PR #53) | En producción |
| Rama `respaldo/estable-2026-11-29` | `00a879d` | Respaldo de esa versión. La etiqueta `respaldo-estable-2026-11-29` se creó en local, pero el proxy de la sesión rechazó subirla; créala en GitHub (Releases → Draft a new release → tag en `00a879d`) si quieres además una etiqueta | — |
| `feat/cp-seo-002-expansion-2027` | último commit de la rama | Calculadora de renta, impuesto de inmueble, pregunta de carnaval 2027, informe, capturas y estos documentos | **Sin publicar; pendiente de aprobación** |
| `feat/cp-seo-002-enero-2027` | `9b9e86c` | Rama anterior más la actualización de títulos y textos a 2027 | **Publicar del 1 al 5 de enero de 2027, con aprobación** |
| `docs/seo-crecimiento-dic-2026` | `415abb4` | Informe final de CP-SEO-001 | Solo documentación |
| `docs/cp-seo-003-cierre` | `eb4d10b` | Informe final de CP-SEO-003 | Solo documentación |

## 2. Documentos clave

- `docs/cp-seo-002/INFORME.md`: informe de la entrega, la matriz de 30 oportunidades, las vías para la documentación pendiente y las decisiones que necesito.
- `docs/cp-seo-002/FUENTES.md`: fuentes oficiales consultadas, qué se verificó en cada una y qué falta.
- `docs/cp-seo-002/capturas/`: resultados de las dos calculadoras nuevas en iPhone 13.
- `docs/cp-ads-004/README.md`: pasos de Cloudflare Pages (`app.calculapanama.com`) y de la activación de AdSense.

## 3. Pasos para retomar

```bash
git fetch origin
git checkout feat/cp-seo-002-expansion-2027
npm ci
npx vitest run                      # 361 pruebas
npx astro check                     # 0 errores
npm run build && npm run verify:seo # 45 URLs
CHROMIUM_PATH=/opt/pw-browsers/chromium npx playwright test --trace off   # 126 pruebas
CHROMIUM_PATH=/opt/pw-browsers/chromium npx playwright test --config playwright.isolation.config.ts --trace off  # 9 pruebas
```

**Al publicar:**
- Un PR por rama, con fusión *squash*. Usa `expectedHeadSha` con el SHA completo de 40 caracteres.
- Verifica la producción comparándola con un build local de `main` (`SITE_URL=https://calculapanama.com/`).
- Lanza el workflow `produccion.yml` con `check_app: "0"` mientras `app.calculapanama.com` no exista en el DNS.

## 4. Pendientes, por orden

1. **Aprobación del CEO** para publicar `feat/cp-seo-002-expansion-2027`: PR, CI en los tres motores, fusión y verificación de las 45 URLs.
2. **Del 1 al 5 de enero de 2027:** publicar `feat/cp-seo-002-enero-2027`, con aprobación. Si la expansión ya se fusionó con *squash*, crea una rama nueva desde `main` y lleva a ella solo el commit `9b9e86c` (cherry-pick).
3. **Antes del 15 de abril de 2027:** revisar la guía «Cómo administrar el décimo», escrita para la partida de diciembre.
4. **Cloudflare Pages y el CNAME `app`** (acción manual del CEO); después, el workflow con `check_app: "1"`.
5. **AdSense:**
   1. Verificar el sitio por `ads.txt`.
   2. Publicar el mensaje de consentimiento (CMP).
   3. Con autorización: `quincenaMoved: true` y luego `ad-policy.json` → `"active": true`.
   4. Pedir la revisión.
6. **Documentación:**
   - Resolución ANA 049 (courier). Host añadido al entorno; la descarga necesita permiso.
   - Ley 468 de 2025 (Gaceta 30264-A). Consultar Infojurídica para obtener el archivo del espejo de la Procuraduría, o pedir el PDF.
   - DE 43 de 2026 (calendario escolar).
7. **Siguiente ciclo propuesto:**
   1. Calendario escolar y presupuesto de regreso a clases.
   2. Costo de un empleado (antes de abril de 2027).
   3. Licencia de maternidad.
   4. Courier.
   5. Interés compuesto.

## 5. Reglas permanentes

- Publicidad desactivada hasta la autorización expresa.
- No publicar tasas ni datos legales sin una fuente oficial verificada.
- El modo de interés preferencial sigue desactivado (`PREFERENTIAL_MODE_PUBLIC = false`).
- No eludir protecciones contra bots (Incapsula en `gacetaoficial.gob.pa` y `mitradel.gob.pa`).
- No rediseñar.
- Conservar `blue-security.yml` y `blue-private-tests.yml`.
- Informes en español.
- **Toda publicación necesita una aprobación explícita del CEO;** «sigue» no es una aprobación.
- Las páginas del décimo, estables hasta el pago del 15 de diciembre, salvo correcciones.
