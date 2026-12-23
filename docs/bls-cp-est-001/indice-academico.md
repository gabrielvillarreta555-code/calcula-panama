# BLS-CP-EST-001 · Índice académico universitario

Página: `/educacion/indice-academico-universitario/` (borrador, sin publicar).
Pedido: Gabriel eligió «Estudiantes» el 22 de diciembre de 2026. Publicar queda sujeto a su aprobación.

## Qué hace
Calcula el índice del semestre y, si se escribe el índice actual con sus créditos, el acumulado. Muestra la letra equivalente y avisa si el índice queda por debajo de 1.00.

## Fuente oficial (verificada el 22 de diciembre de 2026)
- UTP, Libreta Estudiantil I semestre 2022, Estatuto Universitario:
  https://utp.ac.pa/sites/default/files/documentos/2022/pdf/libretaestudiantil_isemestre2022.pdf
  - Art. 209: A = 3, B = 2, C = 1, D y F = 0.
  - Art. 210: puntos = valor de la letra × créditos; índice = puntos ÷ créditos cursados.
  - Art. 211: 1.00–1.74 = C, 1.75–2.49 = B, 2.50–3.00 = A.
  - Art. 212: índice de carrera menor de 1.00 → matrícula condicional dos períodos; si sigue por debajo, separación de la carrera.
- Universidad de Panamá, reglamento de calificaciones de Nutrición y Dietética (Consejo Académico N2-25, 26 feb 2025), art. 11: A 91–100, B 81–90, C 71–80 (mínimo de promoción), D 61–70, F menos de 61.
  https://facmedicina.up.ac.pa/sites/facmedicina/files/2025-10/REGLAMENTO_Calificaciones_Promociones_y_Retiros_Nutricion%20y%20Dietetica_febr%202025.pdf

## Pendiente (marcado en la página)
- No se pudo confirmar en el Estatuto de la Universidad de Panamá el valor de cada letra para el índice. La página lo dice y pide comparar con el historial.
- La Libreta de la UTP es del I semestre de 2022: no se encontró una versión más nueva en utp.ac.pa.

## Fórmula y casos límite (tests/indice-academico.test.ts)
- Ejemplo de la página: A(4) + B(3) + C(3) = 21 puntos ÷ 10 créditos = 2.10 → B.
- Acumulado: (1.80 × 30 + 21) ÷ 40 = 1.875 → se muestra 1.88 → B.
- Bordes del art. 211: 2.50 A, 2.49 B, 1.75 B, 1.74 C, 1.00 C, 0.99 sin letra.
- 1.00 exacto no es condicional; 0.99 sí.
- Rechaza 0 o más de 20 asignaturas, créditos fuera de 0.5–20, letras inválidas, índice anterior mayor de 3.

## Integración
- Nueva entrada en `expansionTools` (catálogo pasa de 14 a 15) y caso `academic-index` en el script del cliente.
- Única página existente tocada: `promedio-de-notas` gana un enlace relacionado hacia el índice.
- Política de anuncios: `never` (AdSense sigue pausado).
- Pruebas: unidad (9), Chromium escritorio, Firefox, WebKit, iPhone y Android Pixel 7 con capturas en el artefacto `estudiantes-capturas` de CI.

## Reversión
Revertir el commit de fusión del PR. No cambia URLs, canonical ni títulos existentes.

## Autorización condicionada (23 dic 2026, BLS-CP-EST-001)
Gabriel autorizó publicar con condiciones. Cómo se cumplió cada una:
- **Escala identificada:** título, introducción y fórmula dicen «escala de la UTP, de 0 a 3».
- **No atribuir a otras universidades:** la introducción lo dice; la nota de la UP aclara que no se confirmó su valor por letra; los límites piden no usarla para otra universidad.
- **Vigencia de los artículos:** el Estatuto modificado (CGU 8-5-2025) cambió la numeración (calificaciones en el art. 177, repetición en el 178) y el lector no alcanzó su parte del índice. La escala y la fórmula las confirma el convenio UTP–Politecnico di Torino (art. 6; firma UTP 21-11-2024). Equivalencias y regla del 1.00: edición de 2022. La página lo dice en su nota de vigencia y cita los artículos «en la edición de 2022».
- **Redondeo:** nuevo `round2` sin error de coma flotante (1.745 → 1.75). Lo mostrado, la letra y el aviso de condición usan el mismo valor (0.995 se muestra 1.00 y no se marca condicional).
- **Créditos acumulados:** pruebas con 150 créditos previos y créditos con decimales.
- **Materias repetidas:** se explica en límites (escribir solo la calificación que cuenta la universidad); prueba que muestra el efecto de escribirla dos veces.
- **Valores inválidos:** rechaza créditos negativos, NaN, cero, más de 20, letras fuera de A–F e índice anterior negativo o mayor de 3.
- **Limitaciones:** seis límites en la página (escala, repetidas/retiradas/convalidadas, acumulado, redondeo, rangos, privacidad).
