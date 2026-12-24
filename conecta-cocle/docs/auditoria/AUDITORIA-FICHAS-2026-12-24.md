# Auditoría de las fichas públicas de Conecta Coclé (2026-12-24)

Orden de Gabriel del 24 de diciembre de 2026. Generado con `npm run auditar:fichas` a partir de `src/data/comercio/produccion/publico.json` (fuente osm-2026-12-22). La evidencia completa, ficha por ficha, está en `fichas-2026-12-24.json`.

## Resumen

| | Fichas |
|---|---:|
| Revisadas | 362 |
| Se indexan en Google | 279 |
| Visibles pero sin indexar | 83 |

| Problema | Fichas | ¿Se indexa? |
|---|---:|---|
| Duplicados (mismo nombre a menos de 250 m) | 2 | no |
| Mismo nombre en sitios distintos (¿sucursales?) | 15 | sí (solo aviso) |
| Posiblemente cerrados (lo dice el nombre) | 0 | no |
| Nombre que no dice qué es | 2 | no |
| Contenido insuficiente | 80 | no |
| Ubicación dudosa (la dirección nombra otro corregimiento) | 0 | no |

Una ficha puede tener más de un problema. Ninguna se borró: las que no se indexan siguen en el buscador y en el mapa con su aviso «dato público sin verificar», con `noindex` y fuera del sitemap.

## Cómo se decide

- **Duplicado:** mismo nombre (sin tildes ni signos) a menos de 250 m de otra ficha. Se indexa la que tiene más datos (horario, dirección, web).
- **Posible cerrado:** el nombre dice «cerrado», «antiguo», «ex…». Cerrado de verdad solo se confirma visitando o con el dueño.
- **Nombre poco claro:** 3 letras o menos, sin horario ni web.
- **Contenido insuficiente:** solo nombre, tipo y punto, en un tipo de negocio que por sí solo no responde a una necesidad (ropa, belleza, calzado…). Una farmacia, panadería, abarrotería o llantera sí dice algo útil aunque tenga pocos datos.
- **Ubicación dudosa:** la dirección escrita en OpenStreetMap nombra un corregimiento distinto del que corresponde al punto.

## Lo que una computadora no puede saber

Si un negocio cerró de verdad o si su punto está mal solo se sabe yendo o preguntando. Esas revisiones quedan para las visitas y para los reportes de los dueños (botón «Reportar un dato incorrecto» y «Pídenos que quitemos esta ficha» en cada ficha, que abren el correo con la referencia escrita). Cada reporte se anota en `src/data/solicitudes.json`.

## Duplicados (mismo nombre a menos de 250 m)

- El Ahorro (`osm-node-12568331621`): mismo nombre que osm-node-12565830422 a 37 m
- Máximo 0.99 y Más (`osm-node-14500324401`): mismo nombre que osm-node-9138498019 a 159 m

## Nombre que no dice qué es

- bbb (`osm-node-14500320236`): «bbb» no dice qué es
- Tad (`osm-node-9138502317`): «Tad» no dice qué es

## Mismo nombre en sitios distintos (¿sucursales?)

- Casa Joyce (`osm-node-12051957909`): hay 2 fichas «Casa Joyce» en sitios distintos (¿sucursales?)
- Casa Joyce (`osm-node-14500299012`): hay 2 fichas «Casa Joyce» en sitios distintos (¿sucursales?)
- Farma Value (`osm-node-14497177077`): hay 2 fichas «Farma Value» en sitios distintos (¿sucursales?)
- Farma Value (`osm-way-907351965`): hay 2 fichas «Farma Value» en sitios distintos (¿sucursales?)
- Farmacia El Javillo (`osm-node-11971067889`): hay 2 fichas «Farmacia El Javillo» en sitios distintos (¿sucursales?)
- Farmacia El Javillo (`osm-node-14443059937`): hay 2 fichas «Farmacia El Javillo» en sitios distintos (¿sucursales?)
- Máximo 0.99 y Más (`osm-node-12052066081`): hay 2 fichas «Máximo 0.99 y Más» en sitios distintos (¿sucursales?)
- Máximo 0.99 y Más (`osm-node-9138498019`): hay 2 fichas «Máximo 0.99 y Más» en sitios distintos (¿sucursales?)
- Melo y Cia (`osm-node-341259614`): hay 2 fichas «Melo y Cia» en sitios distintos (¿sucursales?)
- Melo y Cía (`osm-node-5317265101`): hay 2 fichas «Melo y Cía» en sitios distintos (¿sucursales?)
- Paris La Barbería (`osm-node-12148492185`): hay 3 fichas «Paris La Barbería» en sitios distintos (¿sucursales?)
- París La Barbería (`osm-node-11170748037`): hay 3 fichas «París La Barbería» en sitios distintos (¿sucursales?)
- París La Barbería (`osm-node-12576950369`): hay 3 fichas «París La Barbería» en sitios distintos (¿sucursales?)
- Sherwin Williams (`osm-node-14449655616`): hay 2 fichas «Sherwin Williams» en sitios distintos (¿sucursales?)
- Sherwin-Williams (`osm-node-9025142917`): hay 2 fichas «Sherwin-Williams» en sitios distintos (¿sucursales?)

## Contenido insuficiente por tipo de negocio

| Tipo | Fichas |
|---|---:|
| Tienda de ropa | 26 |
| Salón de belleza | 22 |
| Salón de belleza o barbería | 19 |
| Zapatería | 4 |
| Zapatero | 4 |
| Perfumería | 3 |
| Sastrería o costura | 1 |
| Tienda de cosméticos | 1 |

Cuando el dueño reclame la ficha o una visita confirme qué vende, la ficha gana contenido y vuelve a indexarse sola.
