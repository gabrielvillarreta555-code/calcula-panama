# Plan de investigación comercial inicial · Conecta Coclé 0.3 (BLS-CC-003, sección 9)

**Para:** Gabriel y Mare · **Territorio:** distrito de Penonomé · **Fecha:** 19 de diciembre de 2026

## Objetivo

Reunir información comercial **comprobada** de lo que es difícil de encontrar en internet: qué se consigue dentro de los mercados, puestos, galeras, talleres y comercios sin página web ni redes. Al final, cada dato tiene que poder responder «¿dónde consigo esto en Penonomé?», con su fuente y fecha.

Nada de lo que se reúna se publica solo. Cada visita se revisa y se agrega a los archivos de `src/data/comercio/produccion/` con su fuente. La compilación rechaza cualquier dato sin fuente.

## Cómo se registra una visita

1. Abre en el teléfono la **plantilla de visita**: `/herramientas/plantilla-visita/` del sitio (también funciona sin conexión una vez abierta; lo escrito se queda solo en el teléfono).
2. Llénala en el lugar o justo al salir. Si no sabes un dato, déjalo vacío.
3. Toca **Copiar ficha** o **Descargar archivo** y guárdala (por ejemplo, en una carpeta «visitas» de tu Drive).
4. Quien revisa (Gabriel o Claude, con el sí de Gabriel) pasa la ficha a los archivos de datos y la compilación la valida.

## Reglas en el lugar

- Explica, si preguntan: «Es un directorio gratuito de Penonomé para que la gente sepa dónde conseguir las cosas. Si no quiere salir, no lo ponemos».
- Si el encargado pide no aparecer, marca **«pidió que no lo publiquemos»**. Esa ficha no se publica.
- No anotes nombres, teléfonos ni datos de personas. Usa el nombre del negocio o una descripción («puesto de hamacas de la planta alta»).
- Fotos: solo del producto, del letrero o de la entrada, sin personas y con permiso.
- Anota precios **tal como los ves** (letrero o lo que te dicen), con la unidad: por libra, quintal, saco, unidad, pie tablar…
- Distingue **«existencia confirmada»** (lo viste hoy) de **«lo venden habitualmente»** (te dicen que lo suelen tener).
- No anotes opiniones («es caro», «atienden mal»). Solo hechos.

## Ubicación detallada (sección 3)

Por cada establecimiento, lo que aplique: edificio o mercado, planta o piso, pasillo, número de local o puesto, referencias físicas («frente a la escalera»), cómo llegar, y coordenadas (botón «Usar mi ubicación actual»; dentro de edificios puede fallar, revísalas). Si no sabes algo, vacío: **no se completa por deducción**.

## Categorías y qué preguntar en cada una

| # | Categoría | Dónde empezar | Qué anotar en cada lugar |
|---|---|---|---|
| 1 | Hamacas y artesanías | Mercado Público de Penonomé; tiendas de artesanía de la cabecera | Tipos de hamaca (tela, hilo, tejida), precio por unidad, ¿venden al por mayor?, mínimo para precio de mayoreo, sombreros, chácaras |
| 2 | Cerrajería y duplicado de llaves | Cabecera: alrededores del mercado, ferreterías | ¿Copian llaves de casa, candado, carro? Precio por llave sencilla, horario |
| 3 | Maíz, semillas y productos agrícolas | Agropecuarias, galeras de granos | Maíz por libra, saco y quintal (precio y tipo), semilla de maíz híbrido (marca o presentación, precio por paquete o bolsa), abonos, alimento para animales |
| 4 | Materiales de construcción | Ferreterías, aserraderos, bloqueras | Madera por medida (¿cortan a la medida?, precio por pie tablar), cemento por saco, bloques, zinc; ¿entregan? |
| 5 | Distribuidores mayoristas | Galeras y distribuidoras de víveres, desechables | Qué venden al por mayor, unidad (caja, paca, quintal), compra mínima, horario de despacho |
| 6 | Repuestos y talleres | Motorepuestos, talleres de motos y autos | ¿Tienen repuestos de moto? marcas comunes, llantas, servicio de taller |
| 7 | Electrodomésticos y reparaciones | Talleres de refrigeración, lavadoras, aires | ¿Reparan neveras a domicilio? diagnóstico con costo o sin costo |
| 8 | Transporte y acarreos | Puntos de pickups y camiones de carga | ¿Hacen acarreos de materiales o mudanzas? hasta dónde, precio por viaje |
| 9 | Tecnología | Reparación de celulares y computadoras | Cambio de pantalla, baterías, accesorios |
| 10 | Mercados municipales | Mercado Público de Penonomé y otros que se identifiquen | Plantas, pasillos y qué se vende en cada zona; horario del mercado; cómo llegar |

**Prioridad sugerida:** empezar por el Mercado Público de Penonomé (categorías 1, 2 y 10 en una sola visita), luego agropecuarias y galeras (3 y 5), y luego materiales (4).

## Meta de la primera ronda

- Al menos **2 establecimientos comprobados** para cada una de las 9 preguntas de ejemplo de BLS-CC-003. Con 2, la página por necesidad se puede indexar en Google (sección 11).
- Un mapa del Mercado Público por plantas y pasillos.
- Cada visita con fecha. Lo comprobado vence a los 6 meses: ahí se vuelve a visitar.

## Qué hace cada quien

- **Mare:** organizar la lista de lugares a visitar por categoría, revisar en fuentes públicas qué ya se sabe (ver `FUENTES.md`) para no repetir, y llevar el control de visitas y vencimientos.
- **Gabriel:** visitas presenciales con la plantilla del teléfono y decisión final de qué se publica.
- **Claude:** pasar las fichas aprobadas a los datos, validar, compilar y abrir un PR por cada lote, sin fusionar sin permiso.
- **Dark:** auditar cada PR (datos, privacidad, que nada sea inventado).

## Pedidos de la comunidad

El formulario «No encuentro lo que busco» dice qué se busca y no tenemos. Revisarlo cada semana y sumar esas necesidades a la lista de visitas.
