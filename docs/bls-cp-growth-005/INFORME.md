# Calcula Panamá: informe de la orden BLS-CP-GROWTH-005

Fecha: 24 de diciembre de 2026. Preparado por Claude para Dark (auditor) y el CEO.

**Estado general:** nada de esta orden está publicado. Todo está en borradores de GitHub con las pruebas en verde. La publicidad sigue apagada, no se instaló ningún servicio nuevo y ningún título del experimento del PR 74 cambió.

## 1. Resumen por punto

| Punto de la orden | Dónde está | Estado |
|---|---|---|
| 1. Reclasificar 22 páginas de Economía | PR 104 | Listo, pruebas en verde, sin activar |
| 2. Guías de cédula y licencia | PR 80 y PR 83 | Bloqueadas: no se pudo leer la fuente oficial |
| 3. Guía cursos del INADEH | PR 106 | Lista, pruebas en verde |
| 3. Guía aviso de operación | PR 107 | Lista, pruebas en verde |
| 3. Guía portabilidad numérica | PR 108 | Lista, pruebas en verde |
| 4. BLS-CP-EMBED-001 (insertables) | PR 105 | Lista, pruebas en verde, sin desplegar |
| 5. Analítica respetuosa | PR 99, ANALITICA-Y-METAS.md | Investigado, nada instalado |
| 6. Metas de tráfico e ingreso | PR 99, ANALITICA-Y-METAS.md | Definidas |
| 7. Vigilancia de fuentes oficiales | Rutina diaria del canal | Activa, unas 7 a. m., 8 fuentes |

## 2. Detalle

### 2.1 Economía (PR 104)
- Revisé cada una de las 22 páginas por privacidad, originalidad, vigencia, utilidad y política de anuncios. El detalle página por página está en `docs/bls-cp-growth-005/REVISION-ECONOMIA.md`.
- 15 páginas (grupo A) y 7 (grupo B) pasan a primera etapa; 8 (grupo C) a segunda etapa; 7 (grupo D) se quedan sin anuncios.
- Las 7 que se quedan sin anuncios: 3 páginas de tema que solo agrupan enlaces, el índice de regiones, el subsidio de combustible de diciembre y los pagos a jubilados de diciembre (información con fecha que vence) y la página de fotografías y método.
- Resultado si se activa: 58 páginas en primera etapa, 24 en segunda, 14 nunca (hoy: 36 / 16 / 44).
- El sitio construido es idéntico al de hoy: solo cambia el archivo de política, que sigue con `active: false`. No hay anuncios automáticos globales.

### 2.2 Cédula y licencia (PR 80 y PR 83)
- La página del Tribunal Electoral pidió una verificación humana y la ventana se cerró antes de hacerla. La página de la ATTT no se deja leer.
- Los costos que tienen las guías (por ejemplo, duplicado de cédula B/.35) vienen solo de la prensa.
- Las dos ramas están atrasadas respecto a la rama principal; se actualizan cuando el CEO decida.
- Opciones planteadas al CEO: reintentar la verificación con su permiso, esperar la fuente oficial o publicar diciendo arriba que los costos vienen de la prensa.

### 2.3 Guías nuevas (PR 106, 107 y 108)
Cada guía tiene fecha de verificación, lista de fuentes marcadas como oficiales o secundarias, y una lista visible de lo que no se pudo confirmar. Ninguna duplica contenido existente.

- **Cursos gratis del INADEH (PR 106):** paso a paso en el portal oficial de preinscripción, quién puede inscribirse, períodos de 2026, certificado y bolsa de empleo. Requisitos de edad y documentos según Telemetro (octubre de 2025), marcados como prensa. Pendiente: fechas de 2027.
- **Aviso de operación (PR 107):** quién lo necesita, pasos en Panamá Emprende, tasa de inicio de B/.15 (persona natural) y B/.55 (sociedad) según la Ley 5 de 2007, impuesto anual del 2 % del capital (mínimo B/.100, máximo B/.60,000; exentos con capital menor de B/.10,000) según KPMG 2026 y La Prensa 2025. Pendiente: confirmar que la tasa de inicio sigue igual (el portal Panamá Emprende no respondió).
- **Portabilidad numérica (PR 108):** requisitos, plazos (1 día hábil en celular, 4 en fijo) y una tabla de qué hacer si falla: rechazo, línea que no funciona tras el cambio, línea que sigue sin activarse, portabilidad cancelada (se vuelve a la compañía anterior) y número cambiado sin pedirlo. Incluye cómo reclamar: primero a la compañía (30 días para responder) y luego a la ASEP. Fuentes: ASEP (presentación 2021, Resolución AN 4805-Telco de 2011, procedimiento de reclamaciones). Pendiente: saldo prepago al portar, recuperar un número perdido por suspensión y el teléfono de reclamos de la ASEP.
- Etapa de anuncios: INADEH en primera etapa; aviso de operación y portabilidad quedan sin anuncios hasta la decisión del CEO (propuesta: primera etapa, no tienen campos de datos personales).

### 2.4 Calculadoras insertables (PR 105)
- Infraestructura reutilizable: una lista central de calculadoras insertables; empieza con el ITBMS. Añadir otra es una entrada más en la lista.
- Se sirve desde el subdominio de la app, en `/insertar/itbms/`, con una página de documentación en `/insertar/` que trae el código para copiar y una demostración que funciona.
- Cumple las condiciones: gratis, sin anuncios, sin cookies ni seguimiento, no guarda ni recibe datos (el cálculo se hace en el navegador), funciona en teléfono, usa un iframe aislado y deja visible un enlace natural «Calcula Panamá» sin palabras clave forzadas.
- Solo esas rutas aceptan ser insertadas en otras webs; el resto de la app sigue bloqueado.
- Arreglé un desborde en teléfono de la página de documentación; ahora pasan todas las pruebas.
- No se despliega sin la revisión de Dark y el sí del CEO.

### 2.5 Analítica (sin instalar nada)
- **A. Search Console:** gratis, ya disponible, sin código nuevo. Separa Calcula Panamá, Conecta Coclé y Conecta Agro con filtros por ruta (`/conecta-cocle/` y su subruta de agro).
- **B. Cloudflare Web Analytics:** gratis, sin cookies. Solo en páginas sin campos personales; exige cambiar la política de seguridad (CSP) y actualizar la política de privacidad.
- **C. GoatCounter o Umami en la nube:** posibles; hay que revisar sus términos.
- **D. Analítica propia en servidor:** descartada porque tiene costo.
- Recomendación: empezar solo con Search Console. Decidir Cloudflare Web Analytics después, si hace falta medir visitas de páginas concretas.

### 2.6 Metas
- Metas operativas de clics orgánicos al mes: 1.000, 3.000, 5.000 y 10.000. Son objetivos de trabajo, no predicciones.
- Punto de partida: unos 51 clics por semana al 16 de diciembre (informe de Mare), cerca de 220 al mes.
- Primera meta de dinero: B/.20 al mes. Depende de que AdSense apruebe el sitio y de que el CEO autorice activar anuncios.

## 3. Recomendaciones, en orden
1. **Publicar las guías nuevas (PR 106, 107 y 108).** Riesgo bajo, pruebas en verde, fuentes oficiales y pendientes visibles. Tras publicar, enviarlas a Search Console.
2. **Cédula y licencia: reintentar la verificación del Tribunal Electoral con permiso del CEO.** Son de los trámites más buscados; vale la pena tener la fuente oficial antes de publicar.
3. **Dejar el PR 104 listo pero sin fusionar** hasta tener el motivo del rechazo de AdSense. Reclasificar no sirve mientras los anuncios sigan apagados.
4. **Auditar el PR 105 y desplegarlo.** Después, ofrecerlo a 3 a 5 sitios panameños de contabilidad o emprendimiento, siempre con el sí del CEO antes de escribirles.
5. **Medir con Search Console cada semana**, con filtros separados para Calcula, Conecta Coclé y Conecta Agro.
6. **Orden de fusión:** primero el PR 104 y luego el PR 106 (este cambia el conteo de primera etapa de 58 a 59). Los PR 107 y 108 no chocan con ninguno.
7. **No tocar títulos** del experimento del PR 74 hasta su evaluación del 16 de enero.

## 4. Qué falta
- Del CEO: decisión sobre cédula y licencia; autorización para publicar los PR 106, 107 y 108; decisión sobre los PR 104 y 105.
- Del CEO: la captura del motivo del rechazo de AdSense.
- Del CEO o Mare: export de Search Console (consulta «bancos» y separación Calcula / Conecta).
- Fuente oficial: confirmar la tasa de inicio del aviso de operación cuando Panamá Emprende responda.
- Registro: el PR 99 sigue como borrador de referencia; su prototipo viejo de insertable queda reemplazado por el PR 105.

## 5. Enlaces
- PR 104: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/104
- PR 105: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/105
- PR 106: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/106
- PR 107: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/107
- PR 108: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/108
- PR 80: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/80
- PR 83: https://github.com/gabrielvillarreta555-code/calcula-panama/pull/83
- PR 99 (registro): https://github.com/gabrielvillarreta555-code/calcula-panama/pull/99
