# CP-SEO-001: informe final del programa de crecimiento orgánico

- **Fecha:** 29 de noviembre de 2026.
- **Publicado:** PR #53, fusión `00a879d` en `main`; desplegado en https://calculapanama.com.
- **Punto de partida** (Search Console, últimos 28 días): 3.400 impresiones, 35 clics, CTR del 1 %, posición media 10,9.
- **Se mantuvo:** diseño Midnight sin cambios, publicidad desactivada, CSP estricta, cálculo local y sin analítica.

---

## 1. Diagnóstico

**Qué indican los datos:**
- Con una posición media de 10,9, la mayoría de las impresiones llegan en el límite entre la primera y la segunda página de resultados.
- Un CTR del 1 % en esa posición es normal, pero mejorable.
- **Las dos palancas con más efecto son:**
  - títulos y descripciones que no se corten y que respondan a la búsqueda, para subir el CTR;
  - contenido nuevo y enlaces internos, para subir la posición.

**Limitación de este análisis:**
- No se dispuso del informe por página y consulta de Search Console.
- Por eso, las **10 páginas con más visibilidad se estimaron** según la intención de búsqueda de temporada (décimo, salario, liquidación, feriados y vivienda) y los títulos con más riesgo de corte.
- **Se pide la exportación** de «Páginas» y «Consultas» (últimos 28 días y últimos 3 meses) para confirmar la prioridad en el siguiente ciclo.

### Auditoría técnica (41 URLs antes del cambio)

| Comprobación | Resultado antes | Después |
|---|---|---|
| Indexación: 200, canónica propia, sin `noindex`, en el sitemap | 41/41 correctas | **43/43** |
| Datos estructurados (JSON-LD) | Válidos en las 41; `FAQPage` en todas las páginas con preguntas visibles | Válidos en las 43 |
| Títulos de más de 60 caracteres | **9** | 0 |
| Descripciones de más de 160 caracteres | **11** | 0 |
| Títulos o descripciones duplicados | 0 | 0 |
| Rendimiento móvil con limitación de red y CPU | LCP de 1,1 a 1,2 s en la mayoría; **portada 2,0 s y `/vivienda/` 1,9 s**; CLS ≤ 0,047 en todas | Imagen principal de `/vivienda/` y `/compras/` con prioridad alta, como la portada |

---

## 2. Mejoras publicadas

### 2.1 Títulos (`<title>`; el H1 y la URL no cambian)

| Página | Título nuevo |
|---|---|
| Portada | Calcula Panamá: calculadoras de salario, finanzas y compras |
| Décimo tercer mes | Décimo tercer mes Panamá 2026: calculadora y tercera partida |
| Guía de fechas del décimo | Décimo tercer mes 2027: fechas de pago y períodos en Panamá |
| Guía para administrar el décimo | Cómo administrar el décimo tercer mes en Panamá |
| Guía de horas extras | Horas extras en Panamá: recargos del 25%, 50% y 75% |
| Guía de prima e indemnización | Prima de antigüedad e indemnización en Panamá: cálculo |
| Guía de descuentos del salario | Descuentos del salario en Panamá 2026: CSS e ISR |
| `/vivienda/` | Vivienda en Panamá: hipoteca, capacidad de compra y alquiler |
| `/guias/` | Guías de trabajo, impuestos y finanzas en Panamá |

**Criterio:**
- máximo 60 caracteres;
- la palabra clave principal al inicio;
- «Panamá» y el año cuando la búsqueda lo incluye;
- sin «| Calcula Panamá», porque Google ya muestra el nombre del sitio.

### 2.2 Descripciones

- Se acortaron a 160 caracteres como máximo las **11** que se cortaban, entre ellas la del costo mensual de un auto.
- Cada una conserva la cifra o la norma que la distingue.
- La portada enumera ahora las herramientas más buscadas: salario neto, décimo, liquidación, horas extras, ITBMS, préstamos, hipoteca y compras.

### 2.3 Enlaces internos nuevos

| Desde | Hacia |
|---|---|
| Liquidación laboral (texto) | Guía de renuncia y preaviso |
| Salario neto (texto) | Guía de declaración de renta 2027 |
| Guía de prima e indemnización | Guía de renuncia y preaviso |
| Guía del ITBMS | Guía de declaración de renta 2027 |
| Guía de descuentos del salario | Guía de declaración de renta 2027 |
| Índice de guías, sitemap y portada (Revista) | Las dos guías nuevas |

### 2.4 Rendimiento móvil

- En `/vivienda/` y `/compras/`, la primera imagen se carga con prioridad alta (`fetchpriority=high`), como ya hacía la portada.
- Sin cambios visuales.

---

## 3. Páginas nuevas

| URL | Búsqueda que atiende | Contenido verificado | Fuentes |
|---|---|---|---|
| `/guias/renuncia-y-preaviso-en-panama/` | «renuncia Panamá», «preaviso», «qué me pagan si renuncio» | **Art. 222:** preaviso escrito de 15 días (2 meses para trabajadores técnicos); sin preaviso, el empleador puede descontar una semana de salario de la prima de antigüedad. **Arts. 223 y 224:** renuncia justificada. Tabla calculada con el **mismo motor** de la calculadora de liquidación: renuncia simple frente a justificada, salario de B/.1.000, del 1-3-2023 al 31-1-2027 | Código de Trabajo (texto del Órgano Judicial); MITRADEL |
| `/guias/declaracion-de-renta-2027/` | «declaración de renta 2027», «hasta cuándo declarar renta Panamá», «gastos deducibles» | Plazo del **15 de marzo de 2027**; prórroga solicitada antes de esa fecha, hasta el **15 de abril de 2027**. Quién declara, gastos deducibles, certificación de CPA por encima de B/.11.000 (Ley 280 de 2021). Tabla del impuesto para 11.000, 15.000, 24.000 (B/.1.950), 40.000 y 60.000 con el **mismo motor** del salario neto (art. 700) | DGI (página del Impuesto sobre la Renta); Código Fiscal, art. 700 |

**Por qué no duplican páginas existentes:**
- La calculadora de liquidación calcula importes, pero no explicaba el preaviso. La guía la enlaza en lugar de repetir el cálculo.
- Ninguna página trataba la declaración anual. El salario neto calcula la retención mensual, y la guía la enlaza.

Las dos guías son de primera etapa (`stage1`).

---

## 4. Pruebas y verificación

| Prueba | Resultado |
|---|---|
| vitest | 344/344 |
| e2e en Chromium | 122/122, con una prueba nueva de las dos guías |
| Aislamiento | 9/9 (la primera etapa pasa a 23 páginas) |
| `astro check` | 0 errores |
| `verify:seo` | 43 URLs |
| CI del PR #53 | 5/5 en verde: pruebas, interfaz móvil, Firefox y Safari, auditoría de dependencias y blue-guard |
| **Producción frente al build de `00a879d`** | Sitemap con **43 URLs**, idéntico al build. **43/43 correctas** (título, descripción, canónica, robots, CSP, H1, sin publicidad ni scripts externos). 46 enlaces internos distintos, **0 rotos**. `robots.txt` y `ads.txt` correctos |
| **iPhone 13 en producción** (las dos guías, portada, décimo, `/vivienda/` y liquidación) | Un único H1, sin desbordamiento, 0 peticiones a terceros, 0 errores de JavaScript. Las tablas de las guías se muestran completas |
| Workflow «Validación de producción» (ejecución `46289149495`, `check_app: 0`) | **Correcto** |

---

## 5. Search Console: acciones recomendadas

**Solicitar la indexación** (páginas nuevas):

```
https://calculapanama.com/guias/renuncia-y-preaviso-en-panama/
https://calculapanama.com/guias/declaracion-de-renta-2027/
```

**Pedir un nuevo rastreo**, por prioridad:

```
https://calculapanama.com/calculadoras/decimo-tercer-mes/
https://calculapanama.com/
https://calculapanama.com/guias/fechas-de-pago-del-decimo-tercer-mes/
https://calculapanama.com/guias/
https://calculapanama.com/vivienda/
```

- El décimo va primero porque su pico es antes del 15 de diciembre.
- El resto de los títulos cambiados se recogerán en el rastreo normal.
- **Enviar de nuevo** `https://calculapanama.com/sitemap-index.xml`.

---

## 6. Oportunidades SEO para el siguiente ciclo

| Prioridad | Oportunidad | Momento | Requisito |
|---|---|---|---|
| Alta | **Calculadora de declaración de renta anual** (ingresos, deducciones, retenciones; resultado a pagar o a devolver), sobre el motor del art. 700 que ya existe | Publicar antes del **15 de enero de 2027** | Verificar los topes de deducciones en la DGI |
| Alta | **Actualizar el año en los títulos** del décimo, horas extras y descuentos del salario | **1 al 5 de enero de 2027**, después del pago del 15 de diciembre | Ninguno |
| Media | **Regreso a clases 2027**: presupuesto escolar con la herramienta de compras existente (guía, no calculadora nueva) | Enero y febrero | Fecha oficial del inicio del año escolar (MEDUCA) |
| Media | **Vacaciones y feriados de carnaval 2027** (9 de febrero), ampliando la página de días hábiles | Enero | Ninguno; ya está calculado |
| Media | **Interés preferencial completo** (tramos 1 y 2) | Cuando se disponga | **PDF oficial de la Ley 468 de 2025** (Gaceta Oficial 30264-A). Sigue desactivado |
| Media | **Calculadora de courier** | Cuando se disponga | Resolución oficial de la ANA o acceso de red a `www.ana.gob.pa` |
| Baja | **Canasta básica** y **subsidio eléctrico** | Por definir | Fuente oficial periódica (MICI / ASEP); sin ella no se publican cifras |
| Baja | **Salario mínimo 2028** | Revisión del decreto a finales de 2027 | Nuevo decreto ejecutivo |

---

## 7. Métricas que vigilar en diciembre

| Métrica | Dónde | Qué esperar | Cuándo actuar |
|---|---|---|---|
| Impresiones y CTR de `/calculadoras/decimo-tercer-mes/` | Search Console → Páginas | Pico del 1 al 15 de diciembre; el CTR debería subir con el título nuevo | Si el CTR sigue por debajo del 2 % con una posición de 10 o mejor, revisar el título |
| Consultas «décimo tercer mes 2026», «tercera partida», «cuándo pagan el décimo» | Search Console → Consultas | Posición en la primera página | Si la página de fechas compite con la calculadora por la misma consulta (canibalización), ajustar los enlaces |
| Consultas «feriados diciembre 2026», «20 de diciembre», «feriados 2027» | Consultas → página de días hábiles | Subida en la semana del 8 y del 20 al 25 de diciembre | — |
| Consultas «calendario de quincenas 2027», «días de pago 2027» | Guía de quincenas | Crecimiento a finales de diciembre | — |
| Posición de «salario mínimo Panamá» | Consultas | Mejorar la posición media actual | — |
| Impresiones de las dos guías nuevas | Páginas | Indexadas en 1–2 semanas; la de renta crece en enero | Si no aparecen el 15 de diciembre, revisar la inspección de URL |
| Totales del sitio (impresiones, clics, CTR y posición) | Rendimiento | Comparar diciembre con los 28 días de referencia: 3.400 / 35 / 1 % / 10,9 | — |
| Cobertura e indexación (páginas no indexadas, errores) | Indexación → Páginas | 43 URLs válidas, 0 errores | Ante cualquier error, revisar de inmediato |
| Core Web Vitals en móvil | Experiencia | Todas en «Buenas» | — |

---

## 8. Pendiente de decisión del CEO

1. **Exportación de Search Console** (Páginas y Consultas) para confirmar el «top 10» real.
2. **PDF oficial de la Ley 468 de 2025**, para los tramos 1 y 2 del interés preferencial.
3. **Fuente oficial de la ANA**, o acceso de red a `www.ana.gob.pa`, para la calculadora de courier.
4. **Token de Cloudflare Web Analytics**: la rama está lista e inactiva.
5. **DNS de `app.calculapanama.com`**: sigue sin existir. La validación de producción se ejecuta con `check_app: 0`.
6. **Aprobación del siguiente ciclo:** la calculadora de renta anual antes del 15 de enero, y la actualización de los años en los títulos del 1 al 5 de enero.
