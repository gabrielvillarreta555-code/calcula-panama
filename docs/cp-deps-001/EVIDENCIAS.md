# CP-DEPS-001: resolución de los 5 avisos moderados de npm

Fecha: 22 de diciembre de 2026. Rama: `claude/dependencias-avisos`. Para revisión de Dark.

## Qué fallaba

La comprobación `dependency-audit` (`npm audit --json | node scripts/audit-summary.mjs`) fallaba en `main` y en los PR 73, 74, 77 y 78 con 5 avisos moderados:

- `css-what` 7.0.0 (GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff; corregido en 8.1.0), que llega por `astro` → `svgo` 4.1.0 → `css-select` 6.0.0.
- `css-select`, `svgo` y `astro` aparecen solo porque dependen de `css-what`.
- `semver` 7.8.5 (GHSA-rfgr-cjwv-66j6; corregido en 7.8.6), por `sharp` y `@astrojs/check`.

npm proponía bajar Astro a 5.15.9 (cambio de versión mayor hacia atrás). No se hizo.

## Qué se cambió

- `package.json`: bloque `overrides` solo para `svgo`: `css-select` ^7.0.0 (que usa `css-what` ^8.0.0) y `css-what` ^8.1.0. La última versión de `svgo` (4.1.0) todavía pide `css-select` ^6 y `css-what` ^7.
- `package-lock.json`: `css-select` 7.0.0, `css-what` 8.1.0 y sus dependencias nuevas (`domhandler` 6, `domutils` 4, `nth-check` 3, `boolbase` 2), y `semver` 7.8.6 con `npm update semver`, dentro de los rangos que ya declaraban los paquetes.
- Astro sigue en 7.4.12. No se cambió código del sitio.

Cuando `svgo` publique una versión que acepte `css-select` 7, el bloque `overrides` se puede quitar.

## Evidencias

| Comprobación | Antes | Después |
|---|---|---|
| `npm audit` (resumen) | `{"info":0,"low":0,"moderate":5,"high":0,"critical":0,"total":5}` | `{"info":0,"low":0,"moderate":0,"high":0,"critical":0,"total":0}` |
| Pruebas unitarias (`npm test`) | 416 pasan | 416 pasan |
| Tipos (`npm run check`) | 0 errores | 0 errores |
| `npm run verify:seo` | correcto, 86 URL | correcto, 86 URL |
| App sin publicidad (`check:app`, `build:app`, `verify:app`) | correcta en la CI del PR 78 | correcta |
| Sitio compilado (`dist`, 257 archivos) | huella de la lista SHA-256: `d24e37d2695969ccaafad1326cfbd7d0faea368a0a3344a2593884a2a0753c64` | huella: `d24e37d2695969ccaafad1326cfbd7d0faea368a0a3344a2593884a2a0753c64` |
| `svgo` con selectores CSS (`inlineStyles` sobre `.a > rect:first-child, #b[fill="red"]`) | mismo SVG | mismo SVG |

- **El sitio compilado es idéntico byte por byte:** las listas de SHA-256 de los 257 archivos de `dist` antes y después coinciden, así que lo que ven los usuarios no cambia.
- **`svgo` sigue funcionando igual con `css-select` 7:** el mismo SVG de prueba, con selectores de hijo, primer hijo, id y atributo, produce exactamente la misma salida.
- La comprobación de GitHub `dependency-audit` de este PR es la prueba independiente.

## Reversión

Revertir el commit de este PR devuelve `package.json` y `package-lock.json` al estado anterior; el sitio compilado no cambia en ninguno de los dos sentidos.
- Datos crudos en `docs/cp-deps-001/datos/`: resúmenes de `npm audit`, listas SHA-256 de `dist`, salida de `svgo` y el script de la prueba (`node docs/cp-deps-001/datos/svgo-check.mjs "$PWD"`).
