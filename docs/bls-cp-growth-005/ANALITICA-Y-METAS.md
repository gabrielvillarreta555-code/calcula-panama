# BLS-CP-GROWTH-005 · Analítica respetuosa de la privacidad y metas de tráfico

Sin instalar nada. Decisión del CEO.

## Situación actual
- Calcula Panamá (GitHub Pages) no tiene analítica. Las páginas sin publicidad aplican una CSP estricta que bloquea scripts y conexiones de terceros (`connect-src 'none'`), y la política de privacidad lo promete.
- `app.calculapanama.com` (Cloudflare Pages) envía `Cache-Control: no-transform` para que Cloudflare no inyecte su baliza de analítica.
- La única medición es Search Console, que solo ve el tráfico de Google.

## Opciones
| Opción | Qué mide | Privacidad | Costo | Cambios necesarios |
|---|---|---|---|---|
| A. Solo Search Console (como hoy) | Clics, impresiones, CTR y posición en Google | Nada en el sitio | Gratis | Ninguno |
| B. Cloudflare Web Analytics | Visitas y páginas vistas con métricas de rendimiento; Cloudflare dice que no usa datos personales de los visitantes | Script de terceros en la página | Gratis según Cloudflare | Cuenta de Cloudflare, un script en las páginas elegidas, abrir la CSP de esas páginas al dominio de la baliza, actualizar la política de privacidad |
| C. Otras herramientas sin cookies (por ejemplo GoatCounter o Umami Cloud) | Visitas, páginas y origen del tráfico | Script de terceros | Hay que verificar sus condiciones de uso gratuito para un sitio con publicidad | Igual que B |
| D. Analítica propia en un servidor | Lo que se programe | Datos en un servidor propio | Requiere servidor: es un gasto | Descartada por ahora |

## Recomendación
- Si el CEO quiere medir el tráfico fuera de Google, la opción B es la más compatible con la infraestructura, pero solo en páginas **sin campos de datos personales** (primera etapa e institucionales). Nunca en calculadoras con datos personales, Mi Quincena ni las páginas insertables.
- Antes de activarla: confirmar en la documentación de Cloudflare el dominio exacto de la baliza y qué datos envía, probar en una rama que la baliza no lea los campos de los formularios, y actualizar la política de privacidad.
- Separación de métricas: un sitio de Web Analytics por propiedad (Calcula, Conecta Coclé y, si existe, Conecta Agro), o filtrar por ruta (`/conecta-cocle/`). En Search Console, el filtro de páginas ya separa Calcula y Conecta Coclé.

## Metas de tráfico (objetivos operativos, no predicciones)
Base conocida: el informe de Mare con datos al 16-12-2026 da 51 clics en una semana (unos 200 al mes). Sin export no hay una base más precisa.

| Meta | Clics orgánicos al mes | Palancas principales |
|---|---|---|
| 1 | 1 000 | Páginas de temporada al día (pagos, becas, tarifa eléctrica, Carnaval, renta); guías de licencia y cédula; CTR del PR 74 |
| 2 | 3 000 | Guías nuevas con fuente oficial (INADEH, aviso de operación, portabilidad); enlaces de centros educativos y medios |
| 3 | 5 000 | Calculadoras insertables en webs panameñas; actualizaciones mensuales constantes |
| 4 | 10 000 | Autoridad de marca y nuevas líneas solo donde haya demanda verificada |

Meta económica: B/.20 al mes de ingresos reales. Depende de la aprobación de AdSense y de cuántos clics caen en las páginas que pueden llevar anuncios; se medirá con el porcentaje semanal de clics en esas páginas.
