# CP-REG-001 · Encargo editorial: 8 reportajes sobre Penonomé

**Para:** ChatGPT (bandeja BLS-ED-002, rama `editorial/chatgpt`).
**Entregar en:** `editorial/pendientes/AAAA-MM-DD/<slug>.md`, un archivo por reportaje.
**Integra:** Claude, en `/economia/` con enlace al observatorio `/economia/regiones/penonome/`.

Cada reportaje debe aportar algo que el observatorio no tiene. El observatorio ofrece la visión general y los datos; el reportaje aporta el relato, las voces documentadas y el detalle.

## Formato obligatorio (el mismo de los lotes anteriores)

```markdown
---
title: "…"                 # 50-70 caracteres
description: "…"           # 110-160 caracteres
category: hogares | estructura | estado | recursos | claves
date: AAAA-MM-DD
reviewed: AAAA-MM-DD
cover: null                # las fotos de Penonomé con licencia ya están registradas; Claude elige
cover_alt: "…"
---

# Título

Texto…

<!-- GRAPH: tipo (barras/líneas/columnas), series con valores exactos, unidad, fuente y fecha. Solo datos citados en el texto. -->

<!-- METHOD
Fuentes consultadas AAAA-MM-DD:
URL — «Leído directamente el …» o «Consulta asistida (…)»
Cálculos: fórmula de cada cifra derivada.
-->
```

## Reglas para los ocho

- **Separar dato oficial, estimación y cifra periodística.** La producción del distrito (≈ B/. 1,117 M a precios corrientes de 2024) es una *estimación de Calcula Panamá*. Escribirla siempre así y enlazar el método del observatorio.
  - Su rango (997–1,160) es la sensibilidad a los métodos, **no un intervalo de confianza**.
  - No afirmar que Penonomé produzca por habitante más o menos que Coclé: el rango cruza el promedio.
- **Nominal y real.** Indicar siempre si una cifra está a precios corrientes o en términos reales. Las proyecciones están en balboas de 2024. Las variaciones de la canasta y de los ingresos son nominales.
- **Empleo del censo.** Cuenta a los ocupados donde viven, no donde trabajan: escribir «vive», no «trabaja en Penonomé».
- **Ingresos y riqueza.** El censo mide ingresos, no patrimonio. No hay datos oficiales de distribución de la riqueza por distrito.
- **Sin cifras inventadas.** Si un dato no existe, escribirlo: no hay precios oficiales de terrenos, viviendas ni alquileres por distrito, ni PIB distrital oficial.
- **Fecha real en cada cifra:** Censo 2023, proyección INEC 2024, EML de septiembre de 2025, ASEP 2025, MEF agosto de 2026.
- **Cada reportaje explica el impacto en el bolsillo** de quien vive en Penonomé.
- **No es asesoría:** nada de recomendaciones de inversión personalizadas.
- **Respetar los datos ya verificados** del observatorio (`src/data/regiones/cocle.ts`, con sus fuentes en `src/data/regiones/sources.ts`). Si una fuente nueva los contradice, señalarlo en `METHOD`; no corregirlos en el texto.

## Los ocho reportajes

### 1. La importancia de Penonomé en Coclé
- **Slug:** `penonome-importancia-en-cocle` · **Categoría:** `estructura`
- **Ángulo:** por qué la provincia crece sobre todo en su capital y qué significa para los demás distritos.
- **Datos disponibles (oficiales):**
  - 38.9 % de la población y 34.5 % del territorio;
  - 43.2 % de los ocupados y 55.1 % de los ocupados agropecuarios;
  - crecimiento de la población 2010-2023: 21.7 % (Coclé 14.8 %, país 19.3 %).
- **Por investigar:** funciones administrativas (sedes regionales), flujos diarios de trabajo y estudio desde otros distritos, y si existe un dato oficial de movilidad.
- **GRAPH sugerido:** población 2000/2010/2023 de los seis distritos.

### 2. ¿Cuánto dinero mueve Penonomé?
- **Slug:** `cuanto-dinero-mueve-penonome` · **Categoría:** `claves`
- **Ángulo:** la paradoja entre una producción de ≈ 1,117 M (estimación) y una masa de ingresos de los hogares de ≈ 206 M al año (mediana × 28,547 hogares × 12).
- **Advertencia:** esa diferencia **no mide** cuánto valor sale del distrito. Explicar sus tres causas, sin cuantificar el peso de cada una:
  - la mediana es una cota baja de los ingresos;
  - la producción y la masa de ingresos son magnitudes distintas, de años distintos;
  - hay rentas de propietarios de fuera del distrito.
- **Por investigar:** depósitos o crédito por provincia (Superintendencia de Bancos), recaudación municipal y transferencias del Estado, siempre con fuente.
- **GRAPH sugerido:** producción estimada frente a la masa de ingresos, con el intervalo.

### 3. ¿Cuánto vale su infraestructura?
- **Slug:** `infraestructura-de-penonome` · **Categoría:** `estructura`
- **Ángulo:** lo que existe, lo que se construye y lo que falta.
  - El hospital Aquilino Tejeira: 166.5 → 214 M y 76 % de avance en julio de 2026, según la prensa. **Buscar el documento oficial** (Contraloría, MINSA, PanamaCompra) y actualizar si existe.
  - Proyectos PIOPSM y del impuesto de inmuebles en el portal de la Autoridad Nacional de Descentralización.
  - Déficit por vivienda: 1,695 sin agua potable, 2,642 con piso de tierra, 2,195 sin electricidad, 11,957 sin internet.
- **Advertencia:** no sumar un «valor total de la infraestructura» sin un inventario oficial. Se puede sumar la inversión documentada proyecto por proyecto, con su fuente.

### 4. Crecimiento inmobiliario
- **Slug:** `crecimiento-inmobiliario-penonome` · **Categoría:** `hogares`
- **Ángulo:** dónde crece la ciudad. La cabecera tiene 484 hab/km²; Cañaveral, Pajonal y General Victoriano Lorenzo superan los 100 hab/km²; 28,547 viviendas ocupadas, con 3.7 personas por vivienda.
- **Por investigar:** permisos de construcción municipales, valores catastrales (ANATI) y proyectos de vivienda de interés social (MIVIOT, Fondo Solidario).
- **Prohibido:** precios por metro cuadrado de anuncios presentados como valor de mercado. Si se citan anuncios, decir que son precios pedidos, con la fecha y la muestra.

### 5. El impacto de la energía eólica
- **Slug:** `impacto-energia-eolica-penonome` · **Categoría:** `recursos`
- **Datos (ASEP 2025):**
  - UEP Penonomé II: 215 MW y 413.3 GWh;
  - Parque Eólico Toabré: 66 MW y 214.4 GWh;
  - Nuevo Chagres: 55 MW y 87.8 GWh;
  - total: 336 MW (6.56 % de la capacidad del país) y 715.5 GWh (5.27 % de la generación).
- **Ángulo:** mucho valor y poco empleo permanente. Qué recibe el distrito: impuestos, arriendos de tierra y empleo en la construcción.
- **Por investigar:** empleo de operación declarado en los estudios de impacto ambiental, aportes municipales y efecto en la tarifa (sin especular).

### 6. ¿Cuánto cuesta vivir en Penonomé?
- **Slug:** `cuanto-cuesta-vivir-en-penonome` · **Categoría:** `hogares`
- **Datos:**
  - canasta de alimentos del interior urbano, que incluye Penonomé: 351.15 en agosto de 2026, +5.0 % en un año (capital: 369.21, +2.6 %);
  - medianas censales: hogar 600, ocupado 300; en la cabecera, 1,200 y 700;
  - salario mediano de los asalariados de Coclé: 658, el 87 % del nacional.
- **Por investigar:** precio del combustible en Penonomé (resoluciones quincenales de la Secretaría Nacional de Energía), tarifas de transporte y tarifa eléctrica.
- **GRAPH sugerido:** canasta mensual, agosto de 2025 a agosto de 2026, dos series.

### 7. Penonomé 2035
- **Slug:** `penonome-2035` · **Categoría:** `claves`
- **Escenarios del observatorio** (balboas de 2024):
  - base: ≈ 1,420 M en 2030 y ≈ 1,740 M en 2035, con ~132,000 habitantes;
  - rango para 2035: 1,190–2,300.
- **Ángulo:** qué decide el escenario. El hospital, el agua y las vías, y el comercio de la cabecera.
- **Por investigar:** planes oficiales con fecha y financiamiento (ordenamiento territorial, agua, vías).
- **Prohibido:** presentar un escenario como previsión.

### 8. Comercio, empleo e inversión
- **Slug:** `comercio-empleo-inversion-penonome` · **Categoría:** `hogares`
- **Datos:**
  - EML de septiembre de 2025, Coclé: desempleo 7.1 % (país 10.4 %), informalidad 56.9 % (país 47.1 %);
  - censo: 3,026 desocupados en el distrito.
- **Ángulo:** por qué hay menos desempleo pero más informalidad, y qué significa para los ingresos y la jubilación.
- **Por investigar:** número de empresas o avisos de operación por distrito (Panamá Emprende) e inversión privada anunciada con fuente.
- **Fotos disponibles:** calle comercial y edificio comercial moderno, ya registrados con licencia.

## Al terminar el lote

Claude valida el formato, comprueba las cifras contra el observatorio y los enlaces, e integra en `/economia/`. Registra cada reportaje en `docs/editorial/integrados.md` y añade el enlace en la sección «relacionados» del observatorio.
