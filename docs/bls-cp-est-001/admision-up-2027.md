# BLS-CP-EST-001 · Admisión a la Universidad de Panamá 2027

Página: `/guias/admision-universidad-de-panama-2027/` (borrador, sin publicar).
Pedido: Gabriel eligió «Estudiantes» el 22 de diciembre de 2026. Publicar queda sujeto a su aprobación.

## Qué responde primero
Los resultados de preselección salen del 11 al 15 de enero de 2027; la inscripción 2027 ya cerró; el proceso 2028 no tiene fechas.

## Fuentes (verificadas el 22 de diciembre de 2026)
Oficiales (Universidad de Panamá):
- Instructivo de la PCA y Boletín Informativo, Dirección General de Admisión (julio de 2026): PCA de 100 preguntas (60 verbales, 40 numéricas), pruebas y requisitos por facultad.
  https://diradmision.up.ac.pa/sites/diradmision/files/2026-06/INSTRUCTIVO2027_1.docx_.pdf
- Proceso de admisión 2027, Facultad de Odontología: inscripción 30 jun–30 sep 2026 en siu.up.ac.pa, documentos, PCA 24 oct, PCG 21 nov, resultados de preselección 11–15 ene 2027.
  https://facodontologia.up.ac.pa/sites/facodontologia/files/2026-06/PROCESO%20DE%20ADMISI%C3%93N%20-%20MURAL%202027.pdf
- Formas de pago: autorización por correo, banca en línea o UPPAGO.
  https://diradmision.up.ac.pa/formas-de-pago

Prensa (marcada como tal en la página):
- La Prensa, 17 may 2026: costo B/.30, calendario general, resultados 11–15 ene 2027, SIREXUP.
- Telemetro, 22 oct 2026: PCA movida en algunas facultades y sedes hasta el 30 oct.
- Telemetro, 16 dic 2026: matrícula 25–29 ene y clases desde el 1 feb 2027, según la Secretaría General.

## Pendiente (marcado en la página)
- Costo de B/.30: solo prensa.
- Matrícula e inicio de clases 2027: solo prensa.
- Fechas del proceso 2028: no anunciadas.
- Resultados finales de facultades con pruebas propias.

## Descartado
- Costos y proceso de la UTP: no encontramos fuente oficial con montos.
- Fórmula de selección (pesos de PCA, PCG y promedio): el instructivo no la da, así que la página no la inventa.

## Integración
- Entrada en `GUIDES` después de becas del IFARHU (no mueve los índices 0 a 4).
- Única página existente tocada: becas del IFARHU gana un enlace relacionado hacia esta guía.
- Política de anuncios: `never` (AdSense sigue pausado).
- Pruebas: unidad (5), Chromium escritorio y móvil 360 px, Firefox, WebKit, iPhone y Android Pixel 7 con capturas en el artefacto `estudiantes-capturas` de CI.

## Reversión
Revertir el commit de fusión del PR. No cambia URLs, canonical ni títulos existentes.

## Autorización condicionada (23 dic 2026, BLS-CP-EST-001)
- **Oficial, prensa y pendiente:** cada fila del calendario lleva su origen («Oficial (UP)», «Oficial (UP) y prensa», «Solo prensa», «Pendiente»); la PCA y la PCG separan la fecha oficial de Odontología de las de prensa; nueva fila «Selección final de cada facultad: pendiente». Prueba de unidad que exige un origen válido en las 7 filas.
- **Costo no definitivo:** «Costo: sin confirmar. La prensa informó B/.30…» en lo principal y en la pregunta frecuente; prueba que impide presentarlo como cierto.
- **Procesos especiales por facultad:** sección «Procesos especiales de algunas facultades» con Arquitectura, Psicología, Economía/Administración Pública, Enfermería, Odontología (prueba psicomotora en enero), Bellas Artes/Educación Física/Inglés y curso propedéutico, todo del instructivo oficial.
- **Actualizar con los resultados de enero de 2027:** pendiente marcado en la página; se propone una tarea programada para revisar la página entre el 11 y el 16 de enero de 2027.
- **Sin fechas inventadas de 2028:** la página solo dice que no hay fechas y da 2026 como referencia; prueba que lo vigila.

## Corrección del 23 de diciembre de 2026 (fechas de matrícula y clases)
Aviso recibido por Gabriel: la guía confundía el primer semestre con el primer ciclo.
Verificado contra el calendario académico 2027 oficial (Consejo Académico, reunión N.º 10-26, 22 oct 2026, págs. 2–3):
https://secretariageneral.up.ac.pa/sites/secretariageneral/files/2026-12/C_Acad_N%C2%B010-26.pdf
- Primer semestre (pág. 2): matrícula de primer ingreso 1–6 mar; regulares 8–20 mar; pago 2 mar–3 abr; clases 22 mar 2027.
- Primer ciclo (pág. 3): matrícula 25–29 ene; pago 26 ene–27 feb; clases 1 feb 2027. Sin matrícula de primer ingreso propia.
- El calendario no dice qué carreras usan ciclo o semestre.

| Lugar | Antes (publicado) | Después |
|---|---|---|
| Lo principal | «matrícula del 25 al 29 de enero y clases desde el 1 de febrero de 2027, según la prensa» | «matrícula de primer ingreso del 1 al 6 de marzo y clases desde el 22 de marzo de 2027, según el calendario oficial de la UP» |
| Tabla | «Matrícula del primer semestre: 25 al 29 de enero de 2027 (Solo prensa)» | «Matrícula de primer ingreso (primer semestre): 1 al 6 de marzo de 2027 (Oficial UP)» |
| Tabla | «Inicio de clases: lunes 1 de febrero de 2027 (Solo prensa)» | «Inicio de clases del primer semestre: lunes 22 de marzo de 2027 (Oficial UP)» |
| Bajo la tabla | — | Párrafo que separa el primer ciclo (25–29 ene, clases 1 feb) y pide confirmarlo con la facultad |
| Fuentes | Telemetro, 16 dic 2026 (secundaria) | Calendario académico 2027 de la UP (oficial) |
| Pendientes | «matrícula e inicio de clases: solo prensa» | «qué carreras usan el primer ciclo en vez del semestre» |
| Sin cambio | Resultados de preselección: 11–15 ene 2027 (Oficial UP) | igual |

Origen del error: la nota de Telemetro del 16 dic citaba las fechas del primer ciclo como calendario general.
Pruebas: 3 de unidad nuevas (466 en total), e2e de navegadores comprueba «1 al 6 de marzo de 2027». URL, título y canonical sin cambios.
