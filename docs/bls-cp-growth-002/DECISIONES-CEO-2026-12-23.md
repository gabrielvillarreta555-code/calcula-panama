# BLS-CP-GROWTH-002 · Decisiones del CEO del 23 de diciembre de 2026 (22:10, hora de Panamá)

| # | Decisión del CEO | Qué se hizo | Dónde |
|---|---|---|---|
| 1a | Reclasificar las ocho páginas nuevas como aptas para publicidad, si cumplen AdSense y no exponen datos personales | 7 pasan a la primera etapa: 6 guías (pasaporte, récord policivo, becas IFARHU, agua IDAAN, permiso de construcción, admisión UP) y la calculadora de materiales (solo medidas). El **índice académico** pasa a la segunda etapa, igual que el promedio de notas, porque pide calificaciones e índice acumulado: no cumple la condición «no exponer datos personales» mientras la publicidad pueda leer sus campos. | PR #100 |
| 1b | Mantener la publicidad desactivada hasta la aprobación de Google | `active: false` sin cambios. El sitio compilado de la rama es idéntico al de `main` (`diff -r` sin diferencias). | PR #100 |
| 1c | No trasladar las 15 calculadoras; investigar si hace falta | Investigación hecha, sin cambios en el código. | `INVESTIGACION-AISLAMIENTO.md` |
| 2 | Recuperar el PDF oficial del MEF; la captura es solo complementaria | Desde esta sesión el sitio del MEF sigue respondiendo 403 y la copia que devuelve otra herramienta no trae los bytes originales ni texto (el PDF es una imagen). Hace falta que el CEO lo descargue en su teléfono desde la dirección oficial y lo adjunte. Los PR #89 y #90 siguen en borrador hasta entonces. | `docs/bls-cp-growth-001/AVANCES.md` |
| 3 | Prototipo de una sola calculadora insertable, sin publicidad, sin datos y con atribución | Hecho en `app.calculapanama.com/insertar/itbms/` (origen sin publicidad), con pruebas. No está enlazado ni desplegado en producción. Espera la evaluación de Dark. | `PROTOTIPO-INSERTABLE.md`, PR #99 |
| 4 | El CEO enviará la captura del motivo del rechazo de AdSense | Pendiente de recibirla. | — |
| 5 | PR #99 como registro de referencia | Este documento y los demás de esta carpeta. | PR #99 |
