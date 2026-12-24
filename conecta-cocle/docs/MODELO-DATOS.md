# Modelo de datos comerciales · Conecta Coclé 0.3 (BLS-CC-003, secciones 3 a 6)

Todo vive en archivos JSON dentro de `src/data/`. No hay servidor ni base de datos externa.

```
src/data/
  categorias.json, sectores.json          (0.1)
  negocios.json                           negocios registrados con autorización (producción)
  negocios-prueba.json                    ficticios (solo DATOS=prueba)
  comercio/
    catalogo.json                         productos y servicios con sinónimos (ambos modos)
    rubros.json                           las 10 categorías de la investigación
    produccion/{lugares,establecimientos,ofertas,fuentes}.json
    prueba/{lugares,establecimientos,ofertas,fuentes}.json   ficticios, nunca se leen en producción
```

Las reglas están en `src/lib/comercio.mjs` (`validarComercio`, `planPublicacion`) y se aplican al compilar: si algo falla, no se genera el sitio.

## Relaciones

```
fuente ◄──┬── lugar (mercado, plaza…)
          ├── establecimiento ──► lugar (opcional) ── planta, pasillo, local
          └── oferta ──► producto (catálogo)
                     └──► establecimiento (referencia) o negocio registrado
```

Un establecimiento puede tener decenas de ofertas, y un producto puede estar en muchos establecimientos.

## Catálogo (`catalogo.json`)

| Campo | Ejemplo | Nota |
|---|---|---|
| `id`, `slug` | `hamaca`, `hamacas` | El slug forma la ruta `/penonome/donde-comprar/hamacas/` |
| `nombre` | Hamacas | |
| `tipo` | `producto` o `servicio` | Servicios van a `/penonome/servicios/…` |
| `rubro` | `hamacas-y-artesanias` | Una de las 10 categorías |
| `sinonimos` | chinchorro, hamaca de tela… | Alimentan el buscador |
| `etiquetas` | `mayorista`, `economico` | Intenciones de búsqueda |
| `descripcion` | | |

El catálogo no contiene negocios: es un diccionario. Por eso está en producción aunque no haya ofertas, y el buscador puede decir «conocemos el producto, pero aún no tenemos dónde conseguirlo comprobado».

## Lugar (`lugares.json`)

Mercado, plaza, centro comercial, edificio, terminal o feria: `id`, `slug`, `nombre`, `tipo`, `sector`, `referencias`, `indicaciones`, `plantas` (lista, por ejemplo «Planta baja», «Planta alta»), `ubicacion` (`lat`, `lng` o `mapsUrl` de Google Maps), `horario`, `fuentes`, `actualizado`.

## Establecimiento sin registro (`establecimientos.json`)

Referencia editorial (sección 5). Campos: `id`, `slug`, `nombre` (del negocio o descriptivo), `tipo` (tienda, puesto, taller, servicio a domicilio, galera, finca), `categoria`, `sector`, `ubicacion`, `horario` (`texto` + `fuente`), `presencia` (`web`, `redes`, `maps`: true o false), `descripcion`, `actualizado`, `fuentes`.

`ubicacion` admite: `lugar` (id), `planta`, `pasillo`, `local`, `referencias`, `indicaciones`, `lat`, `lng`, `mapsUrl` y **`fuente` obligatoria**. La planta tiene que existir en el lugar. No se aceptan pasillo ni planta sin lugar.

**No admite** teléfono, WhatsApp, correo, nombre del dueño ni fotos. Un negocio que quiere mostrar su contacto se registra (`negocios.json`, con autorización escrita).

## Oferta (`ofertas.json`): qué se consigue dónde

| Campo | Valores |
|---|---|
| `producto` | id del catálogo |
| `establecimiento` | id de una referencia o de un negocio registrado |
| `venta` | `detal`, `mayor`, `ambos` |
| `unidad` | unidad, libra, kilogramo, quintal, saco, paquete, caja, paca, docena, galón, litro, metro, pie tablar, servicio, hora, viaje |
| `precio` | `{ monto, nota }` en dólares; opcional |
| `minimo` | `{ cantidad, unidad, nota }`; opcional |
| `disponibilidad` | `confirmada` (vista ese día), `habitual` (la suelen tener), `agotada`, `desconocida` |
| `comprobado` | fecha AAAA-MM-DD |
| `evidencia` | ver abajo |
| `fuentes` | ids de `fuentes.json` (al menos una) |

`confirmada` exige visita o confirmación del propietario: así se separa lo que se vende habitualmente de lo confirmado en inventario (sección 4).

## Evidencia (sección 6)

| Estado | Fuente que exige | Peso al ordenar |
|---|---|---|
| `comprobado-presencial` | `visita` | 5 |
| `confirmado-propietario` | `propietario` | 4 |
| `publicado-establecimiento` | `publicacion-establecimiento` | 3 |
| `comunidad-revisado` | `comunidad` | 2 |
| `pendiente` | cualquiera | 0 (se muestra al final, con su sello) |
| `desactualizado` | se calcula solo a los 6 meses | 1 |

## Fuente (`fuentes.json`)

`id`, `tipo` (`visita`, `publicacion-establecimiento`, `propietario`, `comunidad`, `fuente-publica`), `descripcion` (sin nombres de personas), `fecha`, `url` (https, opcional), `condiciones` (licencia o términos, opcional).

## Publicación (sección 11)

- Una página por necesidad existe si el producto tiene al menos una oferta no pendiente.
- Se indexa (y entra al sitemap) solo con **2 o más establecimientos** con datos comprobados y vigentes. Si no, lleva `noindex`.
- Lo mismo para `/penonome/mayoristas/` y `/penonome/mercados/`.

## Datos de prueba (sección 13)

En producción, la validación rechaza: `"prueba": true`, ids que empiezan por `cc-prueba`, `ep-`, `lp-`, `op-` o `fp-`, y nombres o descripciones con «ejemplo», «ficticio» o «prueba». Además, `scripts/verificar-sin-ficticios.mjs` busca cada id, nombre y número de prueba en todo lo compilado para producción.
