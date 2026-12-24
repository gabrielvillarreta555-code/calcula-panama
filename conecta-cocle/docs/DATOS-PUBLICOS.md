# Datos públicos en Conecta Coclé 0.4

Idea de Gabriel (21 dic 2026): que el buscador sea útil desde el primer día, aunque todavía no haya negocios registrados. La solución mezcla datos públicos con fichas que cada negocio puede reclamar. Nada se inventa: cada dato dice de dónde salió y cuándo.

## Qué fuentes se usan

| Fuente | Qué aporta | Estado en la 0.4 |
|---|---|---|
| OpenStreetMap | Comercios con nombre, tipo, ubicación, dirección, horario y web | Importador listo. No descargado: el 22 dic, después de que Gabriel añadió overpass-api.de, la conexión ya no se rechaza pero se corta antes de conectar. También se puede bajar el archivo desde overpass-turbo.eu y pasarlo con `--archivo` |
| Sitios web de los propios negocios | Productos con precio y horario que el negocio publica en JSON-LD | Lector listo; deja una lista para revisión humana |
| INEC, precios recibidos por el productor | Precio de referencia del maíz y otros granos | 1 precio cargado (maíz seco, promedio nacional 2025), oculto hasta que una persona lo compare con el PDF |
| MEF/INEC, canasta básica (CBFA) | Costo de la canasta en el «Resto urbano», que incluye Penonomé | No se usa: publica el costo calórico, no un precio por libra o por kilo |
| ACODECO | Sondeos y comparaciones de precios | No encontramos datos por tienda de Penonomé; queda para cuando haya un informe con ese detalle |
| Google Maps, Facebook, Instagram, TikTok | — | No se copian: sus condiciones no lo permiten. Google Maps solo se enlaza para «cómo llegar» |
| Panamá Emprende (avisos de operación) | Sería ideal: nombre comercial y actividad | No hay descarga abierta; solo consulta una por una. Además trae nombres de personas |
| Datos abiertos de la CSS (inscripción de empresas) | — | Solo totales por región, sin negocios: no sirve para fichas |

## OpenStreetMap: reglas

- **Licencia:** los datos son © colaboradores de OpenStreetMap, bajo la Open Database License (ODbL) 1.0. El sitio da crédito en el pie de cada página, en cada ficha y en los resultados, con enlace a openstreetmap.org/copyright.
- **Compartir igual:** la base derivada se publica con la misma licencia en `datos/lugares-osm.json`. Los negocios registrados, las ofertas y las referencias de nuestra investigación no son parte de esa base.
- **Qué se copia:** nombre, tipo de comercio (`shop`, `craft`, `amenity`), coordenadas, dirección, horario y web https. **Nunca** teléfono, correo, WhatsApp, operador ni dueño, aunque estén en el mapa (Ley 81 de 2019: los contactos se publican solo con autorización escrita).
- **Corregimiento:** se calcula con los límites de corregimiento de OpenStreetMap. Si el punto no cae en ninguno, la ficha dice «corregimiento sin confirmar»; no se adivina.
- **Qué «podría tener»:** sale de `src/data/comercio/mapeo-osm.json` (por ejemplo, `shop=agrarian` → maíz, semillas, abono, alimento para animales). El sitio dice siempre «No sabemos si lo tienen hoy: pregunta antes de ir». Estas fichas nunca se mezclan con las ofertas comprobadas ni suben de evidencia.
- **Indexación:** desde el 23 dic 2026, por decisión de Gabriel, las fichas públicas (`/lugares/…`) se indexan y entran al sitemap, siempre con el sello «dato público sin verificar» y su fuente.
- **Auditoría (24 dic 2026):** solo se indexan las fichas que aportan información útil. Las duplicadas, las que parecen cerradas, las de nombre poco claro y las de contenido insuficiente siguen visibles, pero con `noindex` y fuera del sitemap. La regla vive en `src/lib/auditoria.mjs`; el informe, en `docs/auditoria/`. Ver `npm run auditar:fichas`.
- **Freno a importaciones:** `importar:osm` se detiene si la descarga trae establecimientos nuevos. Actualizar los que ya están sí se puede. Sumar nuevos necesita el sí de Gabriel y `--permitir-nuevas`.
- **Corrección y retiro:** cada ficha tiene «Reportar un dato incorrecto» y «Pídenos que quitemos esta ficha», que abren el correo de contacto con la referencia escrita. Cada pedido se anota en `src/data/solicitudes.json` (ver `docs/SOLICITUDES.md`).
- **Antigüedad:** a los 6 meses de la descarga, la ficha avisa que puede estar desactualizada.

### Cómo importar

```bash
npm run importar:osm              # descarga de Overpass (necesita salida a overpass-api.de)
npm run importar:osm -- --archivo respuesta.json   # convierte una respuesta guardada
node scripts/importar-osm.mjs --consulta           # solo muestra la consulta
```

El importador valida todo con las mismas reglas de la compilación, conserva las fichas reclamadas y los precios oficiales, y escribe `src/data/comercio/produccion/publico.json`. Después: `npm run validar:datos`, `npm run build:todo`, `npm run verificar`, y revisar el resultado antes de publicar.

## Reclamar una ficha

1. En cada ficha pública hay un botón «Reclamar esta ficha». Usa `FORM_RECLAMAR_URL` si existe (admite `{id}`, `{nombre}` y `{url}`); si no, abre el formulario «Sube tu negocio» (`/registrar/?ficha=…`) con el nombre ya puesto, y la solicitud lleva la ficha que se reclama.
2. Se comprueba a mano que quien reclama atiende el negocio (visita o foto del local con el letrero).
3. El negocio pasa a `negocios.json` como registrado, con sus autorizaciones, y en `publico.json` la ficha recibe `"reemplazadaPor": "<id del negocio>"`. Desde ese momento la ficha pública deja de mostrarse y el importador la mantiene así.
4. También se puede corregir el dato en OpenStreetMap (cada ficha enlaza a su elemento); la corrección llega en la siguiente importación.

## Veterinarias y tiendas de mascotas

Segunda categoría, después de ferreterías (22 dic 2026). El primer archivo de overpass-turbo no traía veterinarias (`amenity=veterinary`) porque la consulta no las pedía; solo entraron 2 tiendas de mascotas. La consulta ya las incluye: está en `consulta-overpass.txt` (o `npm run importar:osm -- --consulta`). Desde aquí la conexión con overpass-api.de se sigue cortando, así que se baja igual que antes en overpass-turbo y se importa con `--archivo`.

Una veterinaria del mapa muestra que «podría tener» consulta, vacunas y desparasitación, nunca emergencias ni horario de turno: eso solo sale si la veterinaria lo confirma o lo publica en su propio sitio (`revisar-sitios.mjs`).

## Precios oficiales

Modelo en `publico.json → precios`: producto del catálogo, descripción tal como la nombra la fuente, monto, unidad, naturaleza (`consumidor`, `productor` o `tope`), ámbito, periodo, y la fuente (organismo, título, URL, cuadro y fecha de consulta). **En producción un precio solo se muestra cuando tiene `"revisado": "AAAA-MM-DD"`**, la fecha en que una persona lo comparó con el documento. Siempre se aclara «No es el precio de una tienda».

## Sitios web de los negocios

`node scripts/revisar-sitios.mjs` lee la página principal de cada ficha con web https, solo si su `robots.txt` lo permite, una por una con pausa, y extrae lo que el negocio publica en JSON-LD (schema.org). Ignora teléfonos y correos. El resultado (`revision/sitios.json`, fuera de git) es una lista de candidatos: una persona decide si se convierten en ofertas con evidencia «publicado-establecimiento». No hay IA de pago en este paso.

## Usar información pública sin pedir permiso uno por uno

Gabriel lo pidió el 22 dic 2026: llenar Conecta con información pública, como hace un buscador que resume sitios. Eso ya es lo que hace la 0.4, con dos límites que vienen de sus propias reglas y de la Ley 81 de 2019:

- **Sí se usa sin pedir permiso:** nombre del comercio, tipo, ubicación, horario, web, y lo que el negocio publica en su propio sitio (productos, precios). Todo marcado como no verificado o «publicado por el establecimiento», con su fuente y fecha.
- **No se publica sin autorización escrita:** teléfonos, WhatsApp, correos y nombres de personas. Muchos números de negocios pequeños son personales.
- **Siempre hay salida:** cada ficha tiene «Reclamar esta ficha» y «Pídenos que quitemos esta ficha». Una ficha quitada va a `retiradas` en `publico.json` y el importador no la vuelve a traer.

### Sitios que encuentren Gabriel o Mare

1. Anota en un archivo de texto una dirección https por línea (sitios o páginas del propio negocio; no redes sociales ni mapas).
2. `node scripts/revisar-sitios.mjs --lista sitios.txt`: respeta `robots.txt`, va de uno en uno y deja la lista en `revision/sitios.json`.
3. Para cada sitio que valga la pena, escribe una decisión (`url`, `categoria`, `sector`, y solo los productos que el sitio publica) y corre `node scripts/web-a-referencia.mjs decision.json`. Revisa el resultado y repite con `--escribir`.

## Fuentes consultadas el 21 dic 2026

- Atribución de OpenStreetMap: https://osmfoundation.org/wiki/Attribution
- INEC, Precios recibidos por el productor agropecuario, compendio 2025 (cuadro 1).
- MEF, Canasta básica familiar de alimentos, junio 2026 (cobertura «Resto urbano»).
