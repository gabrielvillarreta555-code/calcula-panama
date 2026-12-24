# BLS-CP-EMBED-001 · Calculadoras insertables

Estado: infraestructura y demostración listas en un PR en borrador. **No desplegado.** Necesita la evaluación de Dark y la autorización del CEO.

## Qué hay
- `src/data/embeddable.ts`: lista de calculadoras insertables (hoy solo ITBMS), altura recomendada y el código para otras webs.
- `app/pages/insertar/[tool].astro`: una página insertable por calculadora, en `app.calculapanama.com/insertar/<id>/`. Usa la misma lógica que la calculadora del sitio.
- `app/pages/insertar/index.astro`: documentación para otras webs, con el código para copiar y una demostración en vivo.
- `app/public/_headers`: solo `/insertar/*` puede mostrarse dentro de otras webs, y solo en sitios HTTPS (`frame-ancestors https:`). El resto de la app sigue sin poder insertarse.

## Requisitos de Dark y cómo se cumplen
| Requisito | Cómo |
|---|---|
| Gratuitas | Sin registro ni pago |
| Sin anuncios dentro del componente | La app nunca carga publicidad (`verify:app` lo comprueba) |
| Sin almacenar información personal | Sin `localStorage`, `sessionStorage`, cookies ni envíos; la prueba e2e lo comprueba después de calcular |
| Compatibles con teléfonos | Prueba e2e a 390 px, sin desplazamiento horizontal |
| Integración sencilla con iframe | Un bloque de HTML para pegar |
| Enlace visible y natural | «Calculadora de Calcula Panamá» dentro del marco y un enlace «Calcula Panamá» debajo, solo con la marca |
| Sin enlaces manipulativos ni seguimiento | Sin palabras clave en los enlaces, sin analítica, `Referrer-Policy: no-referrer` |

## Cómo añadir una calculadora
1. Comprobar que la herramienta existe en `src/data/expansion-tools.ts`.
2. Añadirla a `EMBEDDABLE_TOOLS` con su título, altura y aviso.
3. Ejecutar `npm test`, `npm run build:app` y `npm run verify:app`.

## Siguientes candidatas
| Calculadora | ¿Viable? | Nota |
|---|---|---|
| Consumo eléctrico | Sí | Primera etapa; conviene esperar a la tarifa de enero de 2027 |
| Décimo tercer mes y salario neto | Sí, con una decisión | Piden salario, pero dentro del marco viven en `app.calculapanama.com`, sin anuncios, y la web anfitriona no puede leerlas. Usan otra lógica (`src/lib/…`), así que necesitan su propia página insertable |
| Índice académico y promedio de notas | Sí, con la misma decisión | Útiles para centros educativos |

## Medición
La app no tiene analítica y envía `Referrer-Policy: no-referrer`. El efecto se mediría con Search Console › Enlaces (enlaces nuevos a la calculadora) y con las webs que se sumen al piloto.
