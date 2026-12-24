# BLS-CP-GROWTH-003 · Aclaraciones para Dark

## 1. ¿Por qué el PR #100 reclasificó 7 páginas y no 8?
El CEO autorizó reclasificar las ocho páginas «siempre que cumplan las políticas de AdSense y no expongan datos personales».
- 7 cumplen: las guías de pasaporte, récord policivo, becas IFARHU, tarifa de agua IDAAN, permiso de construcción y admisión UP (sin campos de entrada), y la calculadora de materiales (solo largo, alto y huecos de una pared).
- La octava, `/educacion/indice-academico-universitario/`, pide **calificaciones y el índice acumulado** del estudiante. Es el mismo tipo de dato que `/educacion/promedio-de-notas/`, que ya estaba en la segunda etapa (stage2: «requiere calculadora aislada»). Con publicidad en la misma página, el script de anuncios podría leer esos campos (ver `docs/bls-cp-growth-002/INVESTIGACION-AISLAMIENTO.md`). Por coherencia pasó a stage2, no a stage1.
- Resultado: stage1 36, stage2 16, never 44. Se puede monetizar más adelante con el patrón de calculadora aislada (iframe en `app.calculapanama.com`), con autorización aparte.

## 2. ¿Cómo se resolvieron los avisos de dependencias?
**Corrección:** el PR #79 **sí se fusionó**, el 22-12-2026 a las 19:14 UTC (commit `622cda0`), con la autorización del CEO de ese día. En el informe de publicación de los pagos escribí que «no hizo falta el PR #79»; eso era inexacto. La comprobación `dependency-audit` estaba en verde en los PR #89 y #90 precisamente porque `main` ya incluía el #79.

Qué hizo el PR #79 (CP-DEPS-001):
- Antes: 5 avisos moderados de npm (css-what 7.0.0 por astro → svgo → css-select, y semver 7.8.5). npm solo proponía bajar Astro de versión.
- Cambio: `overrides` en `package.json` solo para svgo (css-select ^7.0.0 y css-what ^8.1.0) y semver 7.8.6 en `package-lock.json`, dentro de los rangos declarados. Sin `npm audit fix --force`.
- Después: `npm audit` da 0 avisos. Comprobado de nuevo en `main` el 24-12-2026: `{"info":0,"low":0,"moderate":0,"high":0,"critical":0}`.
- El sitio compilado quedó idéntico byte por byte (sumas SHA-256 de los 257 archivos de `dist`). Evidencias en `docs/cp-deps-001/EVIDENCIAS.md`.
