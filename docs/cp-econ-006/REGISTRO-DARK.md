# CP-ECON-006 · Registro incremental para Dark

## 2026-12-05, 17:02 hora de Panamá · inicio

Responsable: Codex. Autorización del CEO: desarrollar cinco investigaciones en rama independiente y PR en borrador; sin fusionar ni publicar. Rama: `feat/cp-econ-006-expansion` desde `main` 09739648. Se mantiene separado el seguimiento CP-ECON-005 del 7 al 10 de diciembre.

Auditoría: existen `/economia/sectores-productivos/`, `/economia/perspectivas-2027/`, `/economia/megaproyectos/`, `/economia/el-canal-de-panama/` (verificar slug real), el observatorio de Penonomé y contenido ferial. Por ello se ampliarán sectores y perspectivas, se añadirán rutas específicas para PIB provincial, logística y producción de Coclé. Se consultó CP-ECON-003 en la rama `docs/cp-econ-003-investigacion-2027`, cuya ficha F06 identifica la serie provincial 2018–2025 y advierte contra inventar PIB distrital.

Fuentes originales preservadas como PDFs en `fuentes/` (copia de descarga original previa, reutilizada de CP-ECON-004 lote 2): INEC PIB provincial, https://www.inec.gob.pa/publicaciones/Default3.aspx?ID_CATEGORIA=4&ID_PUBLICACION=1448&ID_SUBCATEGORIA=76 ; MIDA costo normativo de arroz 2026–27, https://mida.gob.pa/wp-content/uploads/2026/05/Costo-de-produccion-normativo-de-arroz-2026-2027.pdf ; FMI WEO octubre 2026, https://www.imf.org/-/media/files/publications/weo/2026/october/english/text.pdf . También se consultó AMP, https://www.amp.gob.pa/noticias/notas-de-prensa/movimiento-portuario-de-contenedores-crece-3-6-en-2025/ . Fecha de consulta 5-12-2026.

Cifras verificadas en INEC, Cuadro 1 y 20, millones de balboas: Coclé 2025 volumen encadenado 2,389.7 y nominal 2,577.7; Panamá 54,105.7 y 57,691.2, respectivamente; total nacional 84,773.6 y 90,698.8. Las tres comarcas mencionadas están agregadas a Bocas/Chiriquí/Veraguas, Colón y Darién según nota (1), (2), (3); no se estimará PIB separado. El PIB por habitante exige un denominador poblacional oficial compatible: no se dividirá por un censo de año distinto sin advertencia. MIDA presenta costos normativos, no resultados observados de productores. FMI 2027 es pronóstico, no hecho.

Pendiente: implementación, fotografías licenciadas, pruebas, commit y PR. Cada fase se añadirá a este historial con fecha, archivos, decisión y resultado.
