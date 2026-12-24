# Medir Conecta Coclé por separado en Search Console

Conecta Coclé vive dentro de la propiedad de Calcula Panamá (`calculapanama.com`), en `/conecta-cocle/`. Para que su tráfico no se mezcle con el de Calcula, se filtra por página. Estos pasos los hace Gabriel (o Mare) en Search Console: desde aquí no hay acceso a su cuenta.

## 1. Enviar el sitemap de Conecta

Search Console → **Sitemaps** → añadir `https://calculapanama.com/conecta-cocle/sitemap-index.xml`. Tras la auditoría del 24 dic 2026 trae solo las fichas que aportan información útil (las demás tienen `noindex`).

## 2. Filtro de rendimiento

Search Console → **Rendimiento** → **Resultados de búsqueda** → **+ Añadir filtro** → **Página** → «URL contiene» → `/conecta-cocle/`.

Ese filtro muestra solo Conecta. Para Calcula sin Conecta, el mismo filtro con «URL no contiene» `/conecta-cocle/`.

Filtros útiles más finos (opción **Personalizado (expresión regular)**):

| Qué medir | Expresión regular |
|---|---|
| Solo fichas públicas | `/conecta-cocle/lugares/` |
| Páginas por necesidad o producto (cuando existan) | `/conecta-cocle/penonome/` |
| Categorías y sectores | `/conecta-cocle/(categorias|sectores)/` |
| Portada, mapa y registro | `/conecta-cocle/($|mapa/|registrar/)` |

## 3. Comparar en el tiempo

Botón **Fecha** → **Comparar**: últimos 7 días contra los 7 anteriores, y luego 28 contra 28. Exportar (**Exportar → CSV**) con el filtro puesto, para que Dark tenga la evidencia.

## 4. Indexación

**Indexación → Páginas**, y filtrar por el sitemap de Conecta. Lo esperado:

- Las fichas que la auditoría deja indexar: «Indexada» con el tiempo.
- Las fichas sin indexar: «Excluida por la etiqueta noindex». Eso es correcto, no un error.

## 5. Opcional: propiedad aparte

Si se quiere un informe totalmente separado, se puede crear una propiedad de **prefijo de URL** `https://calculapanama.com/conecta-cocle/`. Se verifica sola si la propiedad de dominio ya está verificada con la misma cuenta.
