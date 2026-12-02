# CP-REG-001 · Observatorio Económico de Penonomé

**Fecha:** 2 de diciembre de 2026 · **Rama:** `claude/cp-reg-001` · **URL:** `/economia/regiones/penonome/` (más el índice `/economia/regiones/`)

## 1. Qué se entrega

- **Observatorio permanente de Penonomé** con identidad Midnight Edition:
  - 9 secciones interpretativas: peso en Coclé, producción, estructura, energía, bolsillo, urbano, infraestructura, proyecciones y método.
  - 14 gráficos generados desde los datos.
  - 2 simuladores: el peso de la canasta en tu ingreso y escenarios propios a 2030/2035.
  - Tabla de escenarios, oportunidades, límites declarados, enlaces a las calculadoras existentes, método con fórmulas y 13 fuentes con su forma de consulta.
- **Índice `/economia/regiones/`** y bloque «Regiones» en `/economia/`. Las regiones aparecen en el buscador local y en «Fotografías y método».
- **Arquitectura reutilizable:**

  | Pieza | Archivo |
  |---|---|
  | Datos oficiales | `src/data/regiones/cocle.ts` |
  | Fuentes | `src/data/regiones/sources.ts` |
  | Configuración editorial por región | `src/data/regiones/penonome.ts` |
  | Modelo puro | `src/lib/regiones.ts` |
  | Plantilla | `src/components/economia/RegionObservatory.astro` |
  | Simuladores | `src/scripts/region-sims.ts` |

- **4 fotografías reales de Penonomé** de Wikimedia Commons, con licencia comprobada en la API de Commons el 2/12/2026:
  - catedral y plaza (CC BY-SA 4.0, Jaime Massot Hernández);
  - calle comercial y crecimiento urbano (CC BY-SA 4.0, Luna Delgado 333);
  - Museo de Penonomé (CC BY 3.0, Ayaita).

  Se registró una quinta foto (`penonome-centro`), que queda disponible para los reportajes. Ninguna imagen es IA.
- **Pruebas:** `tests/regiones.test.ts`, 18 casos.
  - Comprueban que los 6 distritos suman exactamente los totales del censo y que los 16 corregimientos suman el distrito.
  - Validan el modelo y las tasas de los escenarios.
  - **Recalculan cada cifra del texto desde los datos.** Esta prueba detectó un error real («3.6 personas por vivienda» → 3.7), ya corregido.
  - Verifican la publicación: página, política sin publicidad, fotos y SEO.
- **Encargo editorial** de 8 reportajes para la bandeja de ChatGPT: [`ENCARGO-EDITORIAL.md`](ENCARGO-EDITORIAL.md).

No se tocó Mi Quincena ni la publicidad: sigue pausada y las páginas nuevas tienen nivel `never`.

## 2. Resultados principales

| Indicador | Penonomé | Coclé | Panamá | Tipo |
|---|---|---|---|---|
| Población, Censo 2023 | 104,326 (38.9 %) | 268,264 | — | Oficial |
| Crecimiento de la población, 2010-2023 | 21.7 % | 14.8 % | 19.3 % | Oficial |
| Ocupados, censo | 44,720 (43.2 %) | 103,514 | — | Oficial |
| Ocupados en el agro | 28.9 % | 22.7 % | — | Oficial |
| Mediana del ingreso del hogar / del ocupado | 600 / 300 | 570 / 400 | — | Oficial (censo) |
| **Producción 2024** | **≈ B/. 1,117 M (997–1,160)**, 43.2 % de Coclé | 2,584.8 M | 86,524 M | **Estimación** |
| Producción por habitante | ≈ 10,021 (rango 8,945–10,406) | 9,407 | 19,187 | Estimación |
| Capacidad eólica / generación 2025 | 336 MW (6.56 %) / 715.5 GWh (5.27 %) | — | 13,570 GWh | Oficial (ASEP) |
| Canasta de alimentos, interior urbano, agosto de 2026 | 351.15 (+5.0 % anual) | — | 369.21 (+2.6 %) | Oficial (MEF) |
| Producción en 2030 / 2035, escenario base | ≈ 1,420 / 1,740 M; rango para 2035: 1,190–2,300 | — | — | Proyección |

**Interpretación central** (desarrollada en la página): Penonomé concentra población, empleo y toda la generación eólica de Coclé. En el punto central, su producción por habitante es cercana al promedio provincial. El rango de métodos (8,945–10,406) no permite afirmar que sea mayor ni menor.

La masa de ingresos de sus hogares calculada con la mediana (≈ 206 M al año) equivale a una quinta parte de la producción estimada. **No es una medida de cuánto valor sale del distrito**, por tres razones:

- es una cota baja de los ingresos;
- compara magnitudes distintas (la producción incluye impuestos, depreciación y excedente de empresas) y años distintos (2024 frente a 2023);
- solo una parte de la diferencia corresponde a rentas de propietarios de fuera, como las centrales eólicas.

Con los datos públicos no se puede separar el peso de cada causa. El censo mide ingresos, no patrimonio: la distribución de la riqueza no se puede medir con fuentes oficiales por distrito. Las oportunidades con más respaldo en los datos son tres:

- servicios básicos: el distrito tiene el 58 % de las viviendas de Coclé sin agua potable;
- la economía alrededor del nuevo hospital;
- agroindustria y formalización.

## 3. Modelo (estimación, no cifra oficial)

1. El INEC publica el PIB de Coclé por actividad (en volumen 2018). Su composición se lleva al PIB a precios corrientes de 2024.
2. Cada actividad se reparte según la parte de Penonomé en el indicador que mejor la representa:
   - empleo agropecuario para el agro;
   - empleo no agropecuario para las demás actividades.
3. La electricidad se trata aparte, entre la parte no agropecuaria y el 100 %, porque las tres centrales eólicas están en el distrito. El punto medio es el central.
4. **Rango entre métodos:** mínimo y máximo de seis métodos: población 2023, población 2024, masa de ingresos de los hogares y modelo sectorial en sus versiones baja, central y alta. **No es un intervalo de confianza estadístico:** mide la sensibilidad a los supuestos, y el valor real podría quedar fuera. El supuesto de la electricidad mueve la cifra unos ±43 M.

   Fuentes de incertidumbre no cuantificadas:
   - el censo cuenta a los ocupados donde residen, no donde trabajan;
   - la composición sectorial está en volumen y se escala a precios corrientes;
   - las partes del censo de 2023 se aplican a 2024;
   - el PIB provincial de 2024 es una estimación del INEC.
5. **Escenarios:** tasas reales derivadas de series oficiales, con fórmula y prueba. Se aplican a la producción de 2024 a precios corrientes, así que las proyecciones están **en balboas de 2024**. Ejemplo de la diferencia entre nominal y real: en 2024 Coclé creció 7.3 % a precios corrientes y 6.45 % en volumen. En el escenario base, la producción por habitante crece un 2.5 % real al año. El rango para 2035 (1,190–2,300) combina la incertidumbre inicial y la de los escenarios; no es un intervalo de probabilidad.

   | Escenario | Producción | Población |
   |---|---|---|
   | Conservador | 1.59 % (Coclé 2018-24) | 1.07 % |
   | Base | 4.10 % (Coclé 2022-24) | 1.52 % |
   | Dinámico | 6.45 % (Coclé 2024) | 1.70 % |

**Propiedad comprobada en las pruebas:** si se aplica la misma regla a los seis distritos, sin energía concentrada, su suma reconstruye exactamente el PIB de Coclé.

## 3 bis. Revisión previa a la publicación (2 de diciembre de 2026, a petición del CEO)

Se revisaron tres aspectos y se corrigió el texto publicado. Las pruebas comprueban las nuevas cifras y que no vuelvan las frases retiradas.

**Distribución de la riqueza**
- «Allí trabaja el 43.2 % de los ocupados» pasa a «allí vive»: el censo cuenta por lugar de residencia.
- La comparación entre la masa de ingresos y la producción deja de presentarse como el valor que «sale» del distrito. Se explican sus tres sesgos.
- Se añade que el censo no mide patrimonio y se señala la distancia entre la cabecera y el resto del distrito.
- La frase sobre los accionistas de las eólicas («no viven en el distrito») no estaba verificada. Se sustituye por una descripción de qué remunera el valor generado.

**Incertidumbre del modelo**
- Se retira «métodos independientes… todos caen entre 997 y 1,160», que era circular: el rango se define con esos mismos métodos.
- Se aclara que el rango no es un intervalo de confianza y se enumeran las fuentes de incertidumbre no cuantificadas.
- Se retira «produce más por habitante que Coclé»: el rango cruza el promedio provincial.

**Crecimiento nominal y real**
- Se rotula a precios corrientes la producción de 2024, y en balboas de 2024 las proyecciones.
- La tabla y el simulador hablan de «crecimiento real».
- Se añade el ejemplo de 2024 (7.3 % nominal frente a 6.45 % real) y se indica que la variación de la canasta es nominal.

## 4. Limitaciones (también se muestran al lector)

- No hay PIB oficial por distrito.
- No hay precios oficiales y abiertos de terrenos, viviendas ni alquileres. Por eso **no se publica un valor inmobiliario ni el valor de la infraestructura en balboas**: sería inventarlo. Se publica el déficit de servicios medido por vivienda.
- **Presupuesto municipal 2026:** la Gaceta Oficial devolvió un desafío anti-bots, que no se eludió, y el sitio del municipio no respondió. No se publica.
- El costo (166.5 → 214 M) y el avance (76 %) del hospital Aquilino Tejeira vienen de la prensa y se presentan como tales.
- Desempleo, informalidad y salarios recientes existen solo a escala provincial (EML, septiembre de 2025).
- Ley 296 de 2022 creó seis corregimientos. No se comparan corregimientos entre censos, solo totales distritales.
- **Verificación no ejecutada:**
  - Ejecutado: Chromium en local (móvil iPhone 13 y escritorio 1366 px; capturas WebP en `capturas/`).
  - En CI se ejecutan Firefox y WebKit.
  - No se ejecutaron dispositivos reales ni Lighthouse.

## 5. Estudio de viabilidad de herramientas ciudadanas

Criterio: una herramienta solo se publica si tiene una fuente oficial o verificable, actualizada con regularidad y legalmente reutilizable.

| Herramienta | Fuente disponible | Sostenibilidad | Dictamen |
|---|---|---|---|
| Monitor de combustible | Resoluciones quincenales de la Secretaría Nacional de Energía en la Gaceta Oficial, con precios por ciudad, incluida Penonomé | Media: la Gaceta bloquea la descarga automática y el host de la Secretaría no respondió desde este entorno. Exige carga manual cada 15 días con cita | **Viable en fase 2** con actualización manual quincenal. Ya existe `/vehiculos/combustible-por-viaje/` para reutilizar |
| Rastreador de obras públicas | Portal de la Autoridad Nacional de Descentralización: proyectos PIOPSM e impuesto de inmuebles por distrito y año, con monto (147 filas en 2025, ≈ B/. 1.07 M). Para grandes obras, PanamaCompra (no verificado en esta entrega) | Media-alta: datos por proyecto. Falta confirmar si el listado está completo y sus condiciones de reutilización | **Viable en fase 2** como listado citado, sin sumar totales hasta comprobar que está completo |
| Observatorio de empleo | Encuesta de Mercado Laboral del INEC (provincial, semestral) y censo (distrital, decenal) | Alta, pero solo a escala provincial | **Viable como indicador provincial** ya integrado. No hay datos distritales recientes |
| Comparador de precios de supermercados | MEF: canasta mensual por región (agregada). No se verificó una fuente oficial con precios por establecimiento en Penonomé | Baja para precios por tienda | **No viable hoy.** Se publicó la canasta regional con simulador |
| Estimador de valor de terrenos | Sin fuente oficial abierta de transacciones ni avalúos por distrito | Ninguna | **No viable.** Publicarlo sería inventar valores |
| Calculadora de alquiler | Sin datos de alquileres por distrito | — | **No viable como estimador.** El simulador con datos del usuario ya existe: `/vivienda/alquilar-o-comprar/` |
| Directorio empresarial | No se verificó una fuente abierta con licencia de reutilización. Mantenerlo y proteger la privacidad de personas naturales tiene un coste alto | Baja | **No viable sin acuerdo** con la cámara de comercio o el municipio |

## 6. Monetización (evaluación, sin activar nada)

- Las páginas regionales tienen nivel `never` en `ad-policy.json`, igual que todo Economía. La publicidad sigue pausada en todo el sitio.
- **Opciones futuras, para decisión del CEO**, todas sin datos personales y sin rastreo:
  1. Patrocinio institucional declarado (universidad, cámara de comercio o fundación) de un observatorio regional, sin influencia editorial.
  2. Informe regional descargable o a medida para municipios y empresas.
  3. Publicidad contextual solo en las calculadoras enlazadas, nunca en el análisis.
- **Riesgo:** un observatorio financiado por actores locales puede perder credibilidad. Cualquier opción requiere una política de independencia publicada.

## 7. Expansión a otras regiones

**En pausa por decisión del CEO (2 de diciembre de 2026):** no se inicia la expansión a otros distritos. Esta sección queda como propuesta.

**Añadir un distrito de Coclé** (los datos censales de los seis ya están en `cocle.ts`):

1. Crear `src/data/regiones/<clave>.ts` con textos, fotos con licencia comprobada y escenarios. Añadirlo a `REGIONS`.
2. Crear `src/pages/economia/regiones/<clave>.astro` (3 líneas) y la entrada en `ad-policy.json`.
3. Añadir sus pruebas de texto, siguiendo el modelo de Penonomé.

**Refinamiento obligatorio antes de publicar otro distrito de Coclé.** El modelo actual reparte la electricidad por empleo cuando `energyConcentrated` es `false`. Pero las tres centrales eólicas están en Penonomé. Hay que asignar la energía por ubicación de las centrales (ASEP), para que la suma provincial siga cuadrando.

Estimaciones preliminares, **no publicables** hasta ese ajuste:

| Distrito | Población 2023 | Producción central (M) | Intervalo (M) |
|---|---|---|---|
| Aguadulce | 49,005 | ≈ 519 | 471–733; amplio por los ingresos altos de los hogares |
| Antón | 59,194 | ≈ 555 | 486–570 |
| La Pintada | 29,698 | ≈ 228 | 144–286 |
| Natá | 19,741 | ≈ 167 | 167–191 |
| Olá | 6,300 | ≈ 43 | 35–61 |

**Otras provincias:** un archivo de datos por provincia, equivalente a `cocle.ts`, con el Cuadro 4 del censo de la provincia, su PIB por actividad y su proyección distrital. La plantilla y el modelo no cambian.

**Prioridad propuesta:**

1. Aguadulce, segundo polo de Coclé (azúcar y puerto).
2. Antón, con el turismo de playa y El Valle.
3. Natá, La Pintada y Olá, como un observatorio conjunto.
4. Las cabeceras de otras provincias: Santiago, Chitré, Las Tablas y David.

**Siguientes entregas sugeridas:**

1. Los 8 reportajes del encargo editorial.
2. El monitor de combustible y el rastreador de obras (fase 2).
3. Volver a intentar el presupuesto municipal por la vía oficial cuando la Gaceta permita la consulta.
4. La actualización anual del observatorio cuando el INEC publique el PIB provincial de 2025.

## 8. Validación ejecutada

| Comprobación | Resultado |
|---|---|
| `npm test` | 22 archivos, 402 pruebas, todas aprobadas |
| `npm run check` | 0 errores, 0 avisos |
| `npm run build` (dominio de producción) | 79 páginas |
| `npm run verify:seo` | 77 URL en el sitemap, coherentes |
| `check:app`, `build:app`, `verify:app` | Correctos; la app no cambia |
| Chromium, móvil y escritorio | Sin desplazamiento horizontal, sin errores de consola; 14/14 gráficos renderizados; simuladores funcionando (450 → 78 %; 3 % → B/. 1,546 M en 2035) |

## 9. Patrimonio de investigación

La metodología, los datos originales y las fuentes son **patrimonio de investigación de Blue Lab Studios** y se conservan en el repositorio, versionados con git:

| Material | Ubicación |
|---|---|
| Documentos oficiales originales (12 PDF, con SHA-256 y URL de origen) | [`fuentes/`](fuentes/) y [`fuentes/MANIFIESTO.md`](fuentes/MANIFIESTO.md); `fuentes/SHA256SUMS` se comprueba en las pruebas |
| Datos transcritos | `src/data/regiones/cocle.ts` |
| Registro de fuentes, con la forma de consulta | `src/data/regiones/sources.ts` |
| Modelo reproducible | `src/lib/regiones.ts` |
| Pruebas que lo verifican | `tests/regiones.test.ts` |
| Método completo | este informe y la sección «Metodología» de la página |

Las fuentes periodísticas y los portales dinámicos se conservan por URL; no se copian.
