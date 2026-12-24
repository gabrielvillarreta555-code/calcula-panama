# Informe para Dark · Publicación del calendario de pagos 2027 (PR #89 y #90)

Fecha: 24-12-2026 (madrugada, hora de Panamá 23-12 noche). Autorización: orden BLS-CP-SEO del CEO (22-12-2026) y su mensaje del 23-12-2026 a las 22:24 («primero PR 89 y después PR 90, únicamente cuando las pruebas correspondientes estén en verde»).

## Commits en `main`
| PR | Commit (squash) | Qué cambia |
|---|---|---|
| #89 | `9b4679e` | `/guias/calendario-de-quincenas-2027/`: tabla oficial enero–junio 2027 por grupo, jubilados, décimo aproximado 19-02-2027, grupos de instituciones, enlace al PDF del MEF. Meta descripción actualizada (intervención adicional al PR #74). Copia del PDF y evidencia en `docs/cp-pagos-2027/`. |
| #90 | `725a48f` | `/guias/calendario-2027-panama/`: párrafo `#pagos-gobierno-2027` con enero, jubilados y décimo aproximado; enlace al PDF; FAQ corregida. |
| #100 | `ff373c3` | Reclasificación de 7 páginas a la primera etapa de publicidad (sin efecto visible; publicidad apagada). |

## Las 10 condiciones de BLS-CP-SEO
1. **48 fechas cotejadas con el PDF:** tercera lectura sobre el PDF del CEO a 300 ppp; todas coinciden.
2. **Copia con URL, fecha y SHA-256:** `docs/cp-pagos-2027/MEF-calendario-pago-primer-semestre-2027.pdf`, SHA-256 `c4aa18f66524ba2e6e0f7717c8ac9b503bdfd2e9e5d67fb68932066e1c48ff41`, detalles en `docs/cp-pagos-2027/EVIDENCIA-PDF-MEF.md`. Los bytes los aportó el CEO; el contenido es el mismo que se vio en la URL oficial el 22-12.
3. **Décimo aproximado:** «fecha aproximada, 19 de febrero de 2027» en las dos páginas.
4. **Grupos:** iguales al PDF (verificado en producción).
5. **Pruebas de navegador:** verdes en el último commit de cada PR (test, Interfaz móvil, Navegadores Firefox y Safari, dependency-audit, blue-guard, Cloudflare Pages).
6. **Sin evadir controles:** ningún control desactivado ni omitido.
7. **Dependencias:** `dependency-audit` en verde porque el PR #79 ya estaba fusionado en `main` desde el 22-12-2026 (`622cda0`). *Corregido el 24-12: la versión anterior de este informe decía que no hizo falta el PR #79, lo cual era inexacto.*
8. **#89 primero:** fusionado a las 03:38 UTC.
9. **#90 actualizado con `main` y probado de nuevo:** base cambiada de la rama del #89 a `main`, `main` fusionado (conflictos resueltos tomando la versión de `main`), pruebas repetidas en verde, fusionado a las 03:52 UTC.
10. **Producción comprobada** (abajo).

## Correcciones pedidas por el CEO el 23-12
- Quitado todo texto que decía que el calendario no estaba publicado. Para el segundo semestre ahora dice: «Las fechas de julio a diciembre de 2027 irán en otro calendario, que el MEF suele publicar a mitad de año».
- Corregida la frase «tres grupos que cobran en días hábiles seguidos»: ahora dice que las fechas no siempre son días seguidos (fin de semana en medio, por ejemplo 12 y 15 de febrero) y que en junio los grupos 2 y 3 cobran la primera quincena el mismo día, el 14. Una prueba impide que vuelva la frase anterior.

## Comprobación en producción (24-12-2026)
- https://calculapanama.com/guias/calendario-de-quincenas-2027/ — las 48 fechas de la tabla coinciden con el PDF; grupos correctos; enlace al PDF oficial; décimo aproximado; no aparecen «aún no se ha publicado» ni «días hábiles seguidos».
- https://calculapanama.com/guias/calendario-2027-panama/ — párrafo de pagos del Gobierno con enlace al PDF oficial; FAQ sin «todavía no está publicado».
- Despliegues de GitHub Pages en verde para `9b4679e` y `725a48f`.
- Títulos, URL y canonical sin cambios. Publicidad apagada.

## Reversión
`git revert 725a48f` y después `git revert 9b4679e` en `main` (en ese orden), y push: GitHub Pages vuelve a publicar la versión anterior en unos minutos.

## Seguimiento SEO pendiente
- Export de Search Console por consulta y por página, 7 días frente a los 7 anteriores, para medir el efecto (revisiones del 26-12, 2-01 y 16-01).
- La consulta «bancos» sigue pendiente de investigar por separado.
