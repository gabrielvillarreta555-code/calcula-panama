# CP-REG-001 · Archivo de fuentes originales

Patrimonio de investigación de **Blue Lab Studios** para Calcula Panamá. Copia íntegra de los documentos oficiales de los que salen las cifras del Observatorio Económico de Penonomé, descargados el 2 de diciembre de 2026 desde la URL indicada. Sirve para reproducir el modelo aunque el organismo cambie o retire el archivo.

- Los documentos son publicaciones de sus organismos (INEC, ASEP, MiAmbiente, MEF) y conservan su autoría; se archivan sin modificar, como respaldo de la investigación, y no se publican en el sitio.
- La integridad se comprueba con `sha256sum -c` a partir de la columna SHA-256 (o con `tests/regiones.test.ts`, que verifica que estén todos).
- Las fuentes periodísticas (La Prensa, Telemetro) y el portal de la Autoridad Nacional de Descentralización no se copian: se citan por URL en `src/data/regiones/sources.ts`.
- Los datos transcritos de estos documentos están en `src/data/regiones/cocle.ts`; el modelo, en `src/lib/regiones.ts`; el método y las limitaciones, en `../INFORME.md`.

| Archivo | Fuente (`sources.ts`) | URL original | Bytes | SHA-256 |
|---|---|---|---|---|
| `inec-censo2023-cuadro10-superficie-poblacion.pdf` | `censo-poblacion` | https://www.inec.gob.pa/archivos/P0705547520231109105354CUADRO%2010.pdf | 756,942 | `19ec8dd0e3a99167f06700ab9a17ea9dd33ee848215e50a2393a975e1f8525c2` |
| `inec-censo2023-cuadro1-viviendas-caracteristicas.pdf` | `censo-viviendas` | https://www.inec.gob.pa/archivos/P0705547520240202111515Cuadro%201.pdf | 1,808,669 | `9422e1b65560e781a1dd480f5ae7df26ffb5a279630519233a739cef4833c4ee` |
| `inec-censo2023-cuadro4-cocle-indicadores.pdf` | `censo-indicadores-cocle` | https://www.inec.gob.pa/archivos/P0705547520240202083233Cocl%C3%A9.pdf | 652,092 | `ce118d93fbd6dac4e658c52ccee1fe6530a2b1f5c99d5e1bbe1ad057b128a7f4` |
| `inec-proyeccion-poblacion-distritos-2024.pdf` | `proyeccion-2024` | https://www.inec.gob.pa/archivos/P0705547520260319141416b-Estimaci%C3%B3n%20proyecci%C3%B3n%20Distrito%202024.pdf | 49,190 | `4ab1d7d4f1d24c19d4e0e587515a116a8c1f73f0ab904383d4e2d4bda816fa24` |
| `inec-pib-provincial-2018-2024.pdf` | `pib-provincial` | https://www.inec.gob.pa/archivos/P0705547520251118151612PRODUCTO%20INTERNO%20BRUTO%20PROVINCIAL%20A%20PRECIOS%20CORRIENTES%20Y%20EN%20MEDIDAS%20DE%20VOLUMEN%20ENCADENADAS%20CON%20A%C3%91O%20DE%20REFERENCIA%202018%20A%C3%91OS%202018-24.pdf | 3,165,444 | `9caf6a7163ab4e92e01bef281e43df7952af11dffecb38f0dabcd2b60741799b` |
| `inec-eml-sep2025-cuadro3-actividad.pdf` | `eml-2025` | https://www.inec.gob.pa/archivos/P0705547520260304100758Cuadro%203.pdf | 496,660 | `66a37ebd64d6419cefa8f26e947463dd9fca3d9ce96a43a16ef74243763bda72` |
| `inec-eml-sep2025-cuadro7-informalidad.pdf` | `eml-2025` | https://www.inec.gob.pa/archivos/P0705547520260304101159Cuadro%207.pdf | 1,421,544 | `09f9a686c569848202e91530d400de948f11337e025878de9203ccb126a499e0` |
| `inec-eml-sep2025-cuadro26-salarios.pdf` | `eml-2025` | https://www.inec.gob.pa/archivos/P0760723620260304104233Cuadro%2026.pdf | 703,153 | `1631050275528358fb91b5fb3c4b1d7d15815443fed68a4c821633813b05cb7b` |
| `asep-estadisticas-2025-oferta.pdf` | `asep-oferta-2025` | https://asep.gob.pa/wp-content/uploads/electricidad/estadisticas/2025/segundo_semestre/oferta.pdf | 720,743 | `ab2120b859951501dec0c22818067ce6cd29725b6b8fb0bb5fd37d6a6b36f054` |
| `miambiente-esia-58612-eolico-penonome.pdf` | `esia-penonome` | https://documentoesia.miambiente.gob.pa/58612.pdf | 781,199 | `6bf5fa68f92e5190284242b60b5d2ea253894f810cf6665c1fbca4fdb77f2c58` |
| `miambiente-esia-90424-toabre.pdf` | `esia-toabre` | https://documentoesia.miambiente.gob.pa/90424.pdf | 330,152 | `772ce1b2f5b3d8d04af28e61c63476c344bf86a2094623432eeec0af22fee824` |
| `mef-canasta-basica-agosto-2026.pdf` | `mef-canasta` | https://www.mef.gob.pa/wp-content/uploads/2026/11/MEF-DAES-Canasta-Basica-Familiar-de-Alimentos-AGOSTO-2026.pdf | 1,229,396 | `3c5c75fb5614c72a794c2b2e7693ce23806cf85512dd51a97f1f8c1a015fc995` |
