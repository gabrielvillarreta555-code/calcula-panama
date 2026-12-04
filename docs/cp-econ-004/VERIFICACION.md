# Verificación del lote 1

Corte: 4-12-2026. Todas las verificaciones son locales, sobre la rama candidata. No certifican un despliegue ni indexación en Google.

- `npm test`: **411/411**; motor de equilibrio, ejemplos numéricos, estructura editorial, referencias de licencias y pruebas existentes.
- `npm run check`: cero errores, cero warnings, cinco hints (sin errores ni warnings); se repitió tras agregar las pruebas de navegador.
- `npm run build`: **82 páginas** compiladas.
- `npm run verify:seo`: **80 URLs** del sitemap, canonical, robots y políticas publicitarias coherentes.
- `CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e`: **171/171 pruebas pasaron en 5.7 minutos**, incluyendo Modo Pasillo, Mi Quincena y las calculadoras existentes.
- Pruebas nuevas de navegador: las cinco pasaron, incluyendo lectura sin JavaScript, gráficos/tablas, fotos, metadatos, móvil, validación y resultados del simulador.
- Seis capturas reales: 390 × 844 y 1440 × 1000, página completa. Revisión visual de la página ferial móvil: conserva Midnight, sin desbordamiento, con formulario y gráficos legibles. Las capturas abren la primera tabla para mostrar los datos.

La primera ejecución detectó tres rutas sin política publicitaria explícita y una expectativa demasiado estricta de la nueva prueba editorial. Se añadieron las rutas con `tier: never` y se corrigió la prueba para reconocer la etiqueta didáctica. Astro detectó una aserción de nulabilidad en la prueba, corregida. No se eliminaron ni debilitaron pruebas existentes: solo se actualizan los conteos de 20 a 23 artículos, 38 a 44 gráficos y 12 a 13 simuladores por las incorporaciones comprobadas.

No se midieron Core Web Vitals de usuarios reales ni se verificó indexación. La suite usa Chromium del entorno; no se afirma validación Firefox/Safari. ACODECO permanece excluido. No hay publicación ni cambios de fórmulas previas.
