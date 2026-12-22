# CP-PAGOS-2027: calendario oficial del primer semestre de 2027 en la guía de quincenas

Blue Lab Studios · 22 de diciembre de 2026 · Borrador, sin publicar.

## Por qué
La guía `/guias/calendario-de-quincenas-2027/` es la que capta la búsqueda «calendario de pago(s) 2027». Seguía diciendo «Al 1 de diciembre de 2026, el MEF aún no ha publicado el calendario de pagos del sector público para 2027», pero el calendario del primer semestre de 2027 ya está publicado. Según el informe de Mare (sin verificar en este registro), esa consulta bajó a 61 impresiones y 0 clics en la última semana.

## Fuente
- MEF y Contraloría General, «Calendario de registro y pago de salarios, primer semestre del 2027», PDF escaneado en la sección de calendarios de pago del MEF: https://www.mef.gob.pa/wp-content/uploads/2026/12/CALENDARIO-DE-PAGO-PRIMER-SEMESTRE-2027.pdf
- Firmado por Lcdo. Vladimir Sáenz (Director General de Tesorería, MEF) y Lcdo. Héctor R. Sandoval B. (Director Nacional de Métodos y Sistemas de Contabilidad, Contraloría).
- Consulta y transcripción: 22 de diciembre de 2026, leyendo el documento ampliado. Solo se transcriben «Fecha de pago» y «XIII mes aprox.».

## Qué cambia
- `src/data/public-pay-calendar.ts`: nuevo `PUBLIC_PAY_2027_H1` (enero a junio, jubilados y grupos 1 a 3) y `PUBLIC_PAY_SOURCE_2027_H1`. Décimo del sector público: fecha aproximada del 19 de febrero de 2027.
- La guía muestra la tabla de 2027 como principal (`#tabla-pagos-gobierno`), las fechas de enero y el décimo, y deja la tabla del segundo semestre de 2026 en un desplegable (`#tabla-pagos-gobierno-2026`).
- Preguntas frecuentes: «¿Ya salió…?» responde que sí (primer semestre) y se añade la del décimo de 2027.
- Meta descripción actualizada. **Sin cambios** de URL, canonical, título ni sitemap.

## Datos que conviene vigilar
- En junio, los grupos 2 y 3 cobran la primera quincena el mismo día (14). Así figura en el documento.
- El calendario del segundo semestre de 2027 aún no está publicado.
- La guía `/guias/calendario-2027-panama/` todavía dice en «Pendientes» que los pagos del Gobierno no están publicados. No se toca en este PR.

## Pruebas
- `tests/public-pay-calendar.test.ts`: fechas válidas, en su mes, en día hábil sin feriado, orden de grupos y valores de enero y del décimo.
- `e2e/herramientas-cotidianas.e2e.ts`: ajustado al nuevo texto y a los enlaces de 2027 y 2026.
- Local: 442 pruebas unitarias, build de 94 páginas y verificación SEO correctas. Las pruebas de navegador corren en GitHub.

## Reversión
Revertir el commit de este PR devuelve la guía a su estado anterior.
