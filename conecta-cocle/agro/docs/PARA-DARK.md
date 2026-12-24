# Conecta Agro: entrega para auditoría (Dark)

BLS-CC-AGRO-001 · 24 de diciembre de 2026 · preparado por Claude (diseño técnico) para Gabriel, CEO de Blue Lab Studios.

## Estado

- Borrador. Nada publicado, nada fusionado. Producción sin cambios.
- Rama `conecta-agro/prototipo` en el repositorio de Calcula Panamá, PR en borrador.
- Las entrevistas (Fase 5) **no se han hecho**: el kit está listo para Gabriel o Mare. Todo lo que dice «hipótesis» sigue sin validar.

## Qué auditar

### Cifras

| Dónde | Qué comprobar |
| --- | --- |
| `FICHAS-DISTRITOS.md` | Población 2023 por distrito: viene de una recopilación del Censo 2023 (City Population), no del cuadro del INEC. Cotejar. |
| `FICHAS-DISTRITOS.md` | Proyección 2024 por distrito: INEC, cuadro al 1 de julio de 2024. |
| `CADENA-Y-DINERO.md` | Precios finca y plaza 2025 (cuadro 1, nacional) y los de Penonomé (cuadro 7): el PDF por distrito se leyó con dificultad. |
| `CADENA-Y-DINERO.md` | Flete de La Prensa (25 mar 2026) «50 dólares por quintal»: descartado como probable error. Confirmar. |
| `CADENA-Y-DINERO.md` | Cebolla de Coclé 2023: 348 productores, 45.000 quintales a B/. 55 (IMA). Las cuatro organizaciones suman unos B/. 2,5 millones, el IMA dice «más de 2,4». |
| Informe base | Las cifras del censo agropecuario 2024 son «resultados preliminares». |

### Privacidad

- Reglas en `MODELO-DATOS.md` y en `lib/agro.mjs` (`validar`): teléfono solo con autorización registrada, sin ubicación exacta, todo lo del prototipo marcado como ficticio.
- Registros de entrevistas: solo en la carpeta privada del proyecto. El repositorio es público; tiene `.gitignore` para `registros-privados/` y las plantillas están vacías.
- Preguntas abiertas en `RIESGOS.md` (Ley 81 de 2019, categorías con normas sanitarias).

### Viabilidad

- Criterio de corte en el kit: si menos de 5 de 15 productores tienen un problema concreto de venta, se descarta la hipótesis de comercialización.
- Costos y opciones de ingreso en `SOSTENIBILIDAD.md`. Ninguna activa; la comisión por venta se desaconseja.
- La carga de trabajo manual es el riesgo operativo principal.

## Entregables de la orden

| Fase | Entregable | Archivo |
| --- | --- | --- |
| 1 | Investigación comercial (escritorio) | `CADENA-Y-DINERO.md` |
| 2 | Arquitectura de los 4 componentes | `ARQUITECTURA.md` |
| 2 | Modelo de datos y caducidad | `MODELO-DATOS.md`, `lib/agro.mjs` |
| 3 | Accesibilidad | `ARQUITECTURA.md` (sección Accesibilidad) y el prototipo |
| 4 | Fichas de los seis distritos | `FICHAS-DISTRITOS.md` |
| 4 | Kit de entrevistas (presencial y WhatsApp) | `kit/KIT-ENTREVISTAS.md`, `kit/plantillas/` |
| 5 | Validación | Pendiente: la hacen Gabriel o Mare |
| 6 | Prototipo visual funcional con datos ficticios | `prototipo/conecta-agro-prototipo.html` |
| 6 | Riesgos y sostenibilidad | `RIESGOS.md`, `SOSTENIBILIDAD.md` |

## Pruebas

- 18 pruebas de reglas (`node --test agro/pruebas/*.prueba.mjs`): caducidad, buscador, coincidencias, mensajes, validación de privacidad.
- Pruebas de navegador en `e2e/agro-prototipo.e2e.ts`: abre sin errores ni peticiones a internet, flujos de comprar, vender, transporte, directorio, caducidad simulada y registro asistido, accesibilidad (axe) y capturas en el artefacto de CI `conecta-cocle-calidad` (carpeta `capturas-agro`).

## Lo que no se hizo (por la orden)

Otro dominio, aplicación Android, sistema de pagos, cambios en producción.
