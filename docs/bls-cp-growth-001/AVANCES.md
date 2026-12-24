# BLS-CP-GROWTH-001 · Avances, bloqueos y evidencias

## 24 de diciembre de 2026 (prioridades del CEO, 02:46 UTC)

### 1. Calendario oficial de pagos 2027 (MEF)
- Evidencia del 22 dic: el PDF del MEF «CALENDARIO-DE-PAGO-PRIMER-SEMESTRE-2027.pdf» se leyó ampliado en el navegador remoto y se transcribió dos veces de forma independiente (48 fechas coincidentes) en `src/data/public-pay-calendar.ts` (PR 89). Se guardó una captura real del PDF con su SHA-256 en `calcula-panama/evidencias-pagos-2027/` (a94c9132…a374).
- No hay copia del PDF original: el navegador remoto no deja archivos en el entorno de trabajo y `www.mef.gob.pa` sigue rechazado por la red de la sesión (403, comprobado otra vez el 24 dic con un solo intento). No se buscaron copias, cachés ni espejos.
- La página del calendario de la Contraloría no respondió.
- **Bloqueo:** la condición 2 de BLS-CP-SEO (PDF original con SHA-256) sigue sin cumplirse.

### 2. PR 89 y 90
- Ambos actualizados con main el 24 dic (471 pruebas de unidad, check sin errores, verify:seo 94 URL). Siguen en borrador.
- Salidas sin inventar datos ni evadir controles: (a) Gabriel o Mare bajan el PDF desde el teléfono y lo adjuntan en el chat → SHA-256 del original y comparación con la transcripción; (b) el CEO acepta la captura del 22 dic como evidencia de la condición 2.

### 3. AdSense
Cuatro pasos del panel, solo del titular (instrucciones para teléfono entregadas en el chat): conectar el sitio (etiqueta meta ya publicada), mensaje de consentimiento europeo, leer el motivo del rechazo anterior, verificación de identidad o pagos; después «Solicitar revisión».

### 4. Export de Search Console desde el teléfono
Chrome › search.google.com/search-console › Rendimiento › fecha › Comparar últimos 28 días con el período anterior › EXPORTAR › Descargar Excel (un solo archivo con todas las pestañas; el CSV llega comprimido).

### 5. Tráfico de las páginas con anuncios previstos
Único dato por página disponible: captura de Search Console del 21 dic (24 h, pestaña Páginas, 504 impresiones, 10 primeras de 41 páginas).

| Etapa de anuncios | Impresiones | % de 504 |
|---|---:|---:|
| stage1 (pueden llevar anuncios, 29 páginas) | 254 | 50,4 % |
| stage2 (sin anuncios por datos personales, 15 páginas) | 78 | 15,5 % |
| never (Economía e institucionales) | 52 | 10,3 % |
| Fuera de las 10 primeras (sin detalle) | 120 | 23,8 % |

- De las «44 páginas» (29 + 15), solo las 29 de stage1 llevarían anuncios.
- La página más vista (calendario de quincenas, 134 impresiones) es stage1: arreglarla sube visitas e ingresos posibles.
- `/economia/sistema-bancario/` (52) está en «never» hasta que el CEO decida la etapa de Economía.
- Son impresiones de un solo día, no clics ni sesiones. Hace falta el export para medirlo bien.

### 6. Otras fuentes de ingreso (sin publicidad invasiva ni datos personales)
| Opción | Qué es | Privacidad | Esfuerzo | Nota |
|---|---|---|---|---|
| Apoyo voluntario | Enlace discreto «Apoya Calcula» a una plataforma de donaciones | No carga scripts en las páginas | Bajo | Confirmar antes que la plataforma pague en Panamá |
| Calculadoras para insertar | Versión de la calculadora para sitios de contadores o recursos humanos, con crédito | Sin datos del usuario | Medio | Primero gratis: además trae enlaces |
| Patrocinio de una guía | Un patrocinador por guía, marcado como tal | Sin rastreo | Bajo | Nunca en calculadoras con datos personales |
| Boletín semanal de economía | Resumen por correo | Correo solo con permiso | Medio | Más adelante |
Descartado: rankings de bancos con afiliados, ventanas emergentes, rastreadores de terceros.

### 7 y 8
- Sin cambios generales de títulos antes de la evaluación del PR 74 del 16 ene 2027.
- Sin herramientas nuevas que no respondan a una oportunidad concreta.

## 24 de diciembre de 2026 · Orden BLS-CP-GROWTH-002 (auditoría de Dark)
- Inventario exacto y conciliación 94/96: `docs/bls-cp-growth-002/INVENTARIO-MONETIZACION.md`.
- Propuesta de calculadoras insertables (sin implementar): `docs/bls-cp-growth-002/PROPUESTA-CALCULADORAS-INSERTABLES.md`.
- Motivo del rechazo anterior de AdSense: solo visible en el panel del CEO (Sitios › calculapanama.com). Pendiente su captura.
- PR 89 y 90: esperan el PDF del MEF o que el CEO acepte la captura del 22 dic.
- Informes semanales y rendimiento de páginas nuevas: esperan el export de Search Console.

## 24 de diciembre de 2026 (madrugada) · Decisiones del CEO del 23-12 a las 22:10
- Detalle en `docs/bls-cp-growth-002/DECISIONES-CEO-2026-12-23.md`.
- Reclasificación: PR #100 (7 páginas a la primera etapa; índice académico a la segunda). Sitio compilado idéntico al de `main`.
- PDF del MEF: `www.mef.gob.pa` sigue respondiendo 403 a esta sesión (curl). Otra herramienta devolvió una copia guardada del PDF, sin texto (es una imagen) y sin los bytes originales: confirma que el archivo existe en la dirección oficial, pero no sirve para la suma SHA-256. Bloqueo: hace falta el PDF que descargue el CEO.
- Prototipo insertable de ITBMS y su evaluación: `docs/bls-cp-growth-002/PROTOTIPO-INSERTABLE.md`.
- Investigación del aislamiento de las 15 calculadoras: `docs/bls-cp-growth-002/INVESTIGACION-AISLAMIENTO.md`.
