# BLS-CP-GROWTH-002 · ¿Hace falta aislar las 15 calculadoras con datos personales?

Pregunta del CEO (23-12-2026): los cálculos son locales; ¿realmente hace falta moverlas a otro subdominio para poner anuncios?

## Lo que se comprobó en el código (`main`, 24-12-2026)
- Ninguna de las 15 calculadoras envía datos: no usan `fetch`, formularios con envío, `localStorage`, `sessionStorage` ni parámetros en la URL. La única que guarda datos es Mi Quincena, que ya está en `app.calculapanama.com`.
- La CSP estricta de esas páginas incluye `connect-src 'none'`: hoy el navegador bloquea cualquier conexión desde la página.
- Con la publicidad activa, una página usa `ADS_CSP` (`object-src 'none'; base-uri 'self'; form-action 'none'`), sin límite de scripts ni de conexiones, porque AdSense carga código de dominios de Google que cambian.

## Por qué «cálculo local» no basta
Un script de anuncios que se ejecuta en la misma página tiene los mismos permisos que el código del sitio: puede leer el valor de cualquier campo mientras la persona escribe su salario o su deuda, y puede enviarlo, porque `ADS_CSP` no limita las conexiones. No hay pruebas de que Google lo haga, pero el sitio dejaría de poder **garantizarlo**. La prueba `e2e/isolation/aislamiento.e2e.ts` ya lo demuestra con un script espía que sustituye a AdSense: en una página con anuncios lee los campos (`found.inputs`).

## Tres compromisos que hoy dependen de esto
1. La política de privacidad publicada dice: «Las herramientas donde escribes datos personales, como salarios, préstamos, presupuestos o notas, no cargan publicidad ni scripts de terceros».
2. La regla del CEO de no comprometer la privacidad (BLS-CP-GROWTH-001).
3. Las políticas de AdSense prohíben pasar a Google información que permita identificar a una persona. Un salario solo no identifica, pero el riesgo de reputación es alto para un sitio de finanzas personales.

## Opciones
| Opción | Ingresos | Privacidad | Trabajo |
|---|---|---|---|
| A. Dejar las 15 sin anuncios (como hoy) | 0 de esas páginas | Intacta | Ninguno |
| B. Anuncios en la misma página que la calculadora | Sí | Rompe la promesa de la política de privacidad; habría que cambiarla | Bajo |
| C. Calculadora en `app.calculapanama.com` dentro de un iframe; texto y anuncios en la página de siempre | Sí | Intacta: el navegador separa los dos orígenes | Medio; **reutiliza el prototipo insertable**, que ya es exactamente ese patrón |

## Recomendación
- No hacer B.
- Mantener A hasta que AdSense apruebe el sitio y haya datos de ingresos de las 36 páginas de la primera etapa.
- Si el prototipo insertable funciona bien (evaluación de Dark), C cuesta poco más: el mismo código sirve para las 2–3 calculadoras con más impresiones (préstamos, salario neto, décimo). Se pediría autorización aparte.
