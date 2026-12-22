# Publicación de las 6 páginas aprobadas — evidencias para Dark

Aprobación del CEO: 22 de diciembre de 2026, 14:05 UTC, para pasaporte, récord policivo, becas del IFARHU, agua del IDAAN, permisos de construcción y calculadora de materiales. Cédula (PR 80) y licencia de conducir (PR 83) siguen en borrador. Gas y tarifa eléctrica siguen sin construir hasta que haya información oficial. AdSense sigue pausado.

## Páginas y PR

| Página | URL | PR | Commit en main |
|---|---|---|---|
| Pasaporte panameño | https://calculapanama.com/guias/pasaporte-panameno-costo-y-requisitos/ | #81 | 2b68f23 |
| Récord policivo | https://calculapanama.com/guias/record-policivo-panama/ | #82 | e6e9dac |
| Becas del IFARHU 2027 | https://calculapanama.com/guias/becas-ifarhu-2027/ | #84 | 647a78e |
| Tarifa de agua del IDAAN | https://calculapanama.com/guias/tarifa-de-agua-idaan/ | #85 | 28a0126 |
| Permiso de construcción | https://calculapanama.com/guias/permiso-de-construccion-panama/ | #86 | 314ece6 |
| Calculadora de materiales | https://calculapanama.com/vivienda/materiales-para-paredes/ | #87 | 986064b |
| Pruebas en Firefox, Safari y Android + enlaces internos | — | #88 | este PR |

Cada PR tiene su archivo de fuentes y pendientes en esta carpeta.

## Las 7 condiciones

1. **Vigencia de las fuentes oficiales**, releídas el 22-12-2026: aviso de costos de la APAP (18-11-2024, sin cambios: B/.100, B/.50, +B/.75); comunicado de Panamá Digital sobre el récord (15-02-2021: en línea con cédula o carné E, pasaporte en la DIJ, 311); reglamento de becas del IFARHU (Resolución 024 de 30-12-2024; promedios y montos comprobados por artículo); documento tarifario y procedimiento de reclamos de la ASEP (mismas cifras; sin número de resolución, dicho en la página); lista de trámites del Municipio de Panamá (incluye Visto Bueno); base de costos de obra gris de la Contraloría V10.4 (25-01-2023; 12 bloques, 0.22 saco y 0.66 pie³ por m², repello igual).
2. **Pendientes sin inventar:** cada página tiene la sección «Pendiente de confirmar» (validez del pasaporte, costo local del récord, fecha del concurso 2027, resolución tarifaria del IDAAN, requisitos de Penonomé, largo del bloque). La prueba e2e exige que esa sección esté visible.
3. **Municipal frente a nacional:** el permiso de construcción separa lo nacional (Ley 6 de 2006, JTIA, REP-2021), el distrito de Panamá (con un recuadro que dice que solo aplica ahí, comprobado en la prueba) y Coclé. Las otras cinco páginas dicen en su cabecera que el trámite es nacional y quién lo lleva.
4. **Fórmulas, unidades, desperdicio y casos límite de la calculadora:** 8 pruebas unitarias (cantidades de la Contraloría, ejemplo de la página, redondeo hacia arriba sin errores de coma flotante, desperdicio del 10 % y del 50 %, pared mínima de 0.1 × 0.1 m y máxima de 1,000 × 20 m, hueco casi igual a la pared, pie³ a m³ con 0.3048³, datos imposibles rechazados). La e2e prueba coma decimal («2,5»), bloque de 6", dos caras y desperdicio.
5. **Android, Firefox y Safari:** en el PR 88, el trabajo «Navegadores» pasó las 6 páginas en Firefox, WebKit y WebKit iPhone (159 pruebas en verde), y «Interfaz móvil» pasó las pruebas en Android emulado (Pixel 7, toque incluido) y vistas de 320 a 1440 px (204 pruebas en verde).
6. **Sitemap, canonical, enlaces internos y metadatos:** `verify:seo` correcto con 92 URL; las 6 páginas están en el sitemap, con canonical y og:url propios, título de 44 a 52 caracteres, descripción de 131 a 160 y 0 enlaces internos rotos. Enlaces nuevos para integrarlas: permiso ↔ calculadora de materiales y promedio de notas → becas. Las guías aparecen en el índice de guías y en la portada, y la calculadora en Herramientas y Vivienda.
7. **Registro en GitHub:** un PR por página fusionado con squash, más este PR con las pruebas y los enlaces.

## Qué no cambió

- Ninguna URL, título, descripción ni canonical existente (seguimiento del PR 74: 26 dic, 2 ene, 16 ene).
- Única página existente tocada: la calculadora de promedio de notas, que gana un enlace a las becas.
- AdSense sigue pausado; las 6 páginas nuevas están en `never`.
- La auditoría de dependencias sigue en rojo en todo el repositorio por los 5 avisos que arregla el PR 79, que no forma parte de esta aprobación.

## Comprobación local

```
## npm test
 Test Files  31 passed (31)
      Tests  439 passed (439)
## npm run check
- 0 errors
- 0 warnings
- 5 hints

## build
14:46:12 [@astrojs/sitemap] `sitemap-index.xml` created at `dist`
14:46:12 [build] 94 page(s) built in 2.16s
14:46:12 [build] Complete!
## verify:seo
> node scripts/verify-seo.mjs

Verificación SEO correcta: 92 URL en sitemap.xml, robots.txt y canonical coherentes con https://calculapanama.com/; publicidad pausada en todo el sitio, CSP estricta en las demás y ads.txt correcto
```

## Comprobación de las 6 páginas en dist

```
/guias/pasaporte-panameno-costo-y-requisitos/
  title(49): Pasaporte panameño: costo, requisitos y urgencias
  desc(143)
  canonical: ['https://calculapanama.com/guias/pasaporte-panameno-costo-y-requisitos/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 36, rotos: []
  páginas que la enlazan: 2 (/, /guias/)
  dominios externos: apap.gob.pa, calculapanama.com, www.apap.gob.pa
/guias/record-policivo-panama/
  title(49): Récord policivo en Panamá: cómo sacarlo y validez
  desc(131)
  canonical: ['https://calculapanama.com/guias/record-policivo-panama/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 36, rotos: []
  páginas que la enlazan: 2 (/, /guias/)
  dominios externos: calculapanama.com, mire.gob.pa, www.canada.ca, www.laestrella.com.pa, www.panamadigital.gob.pa
/guias/becas-ifarhu-2027/
  title(52): Becas del IFARHU 2027: promedio, montos y requisitos
  desc(153)
  canonical: ['https://calculapanama.com/guias/becas-ifarhu-2027/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 36, rotos: []
  páginas que la enlazan: 3 (/, /educacion/promedio-de-notas/, /guias/)
  dominios externos: calculapanama.com, www.ifarhu.gob.pa, www.panamaamerica.com.pa, www.prensa.com
/guias/tarifa-de-agua-idaan/
  title(45): Tarifa de agua del IDAAN: cuánto cuesta el m³
  desc(148)
  canonical: ['https://calculapanama.com/guias/tarifa-de-agua-idaan/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 36, rotos: []
  páginas que la enlazan: 2 (/, /guias/)
  dominios externos: asep.gob.pa, calculapanama.com, www.asep.gob.pa, www.idaan.gob.pa
/guias/permiso-de-construccion-panama/
  title(44): Permiso de construcción en Panamá: qué piden
  desc(143)
  canonical: ['https://calculapanama.com/guias/permiso-de-construccion-panama/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 37, rotos: []
  páginas que la enlazan: 3 (/, /guias/, /vivienda/materiales-para-paredes/)
  dominios externos: calculapanama.com, doyc.mupa.gob.pa, dpu.mupa.gob.pa, penonome.municipios.gob.pa
/vivienda/materiales-para-paredes/
  title(49): Bloques, cemento y arena para una pared en Panamá
  desc(160)
  canonical: ['https://calculapanama.com/vivienda/materiales-para-paredes/'] og:url ok: True
  robots: []
  sitemap: True
  enlaces internos: 17, rotos: []
  páginas que la enlazan: 3 (/guias/permiso-de-construccion-panama/, /herramientas/, /vivienda/)
  dominios externos: calculapanama.com, www.contraloria.gob.pa
TODO CORRECTO
```
