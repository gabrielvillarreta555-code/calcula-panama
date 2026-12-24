# Conecta Agro (BLS-CC-AGRO-001)

Sección agropecuaria de Conecta Coclé para que productores, compradores, comerciantes y transportistas de Coclé se encuentren. **Borrador: no está publicado y no forma parte de la compilación del sitio.** Ubicación propuesta: `calculapanama.com/conecta-cocle/agro/`, pendiente de confirmación del CEO.

## Qué hay aquí

| Carpeta | Contenido |
| --- | --- |
| `docs/CADENA-Y-DINERO.md` | Cómo circulan los productos y el dinero de la finca al consumidor: intermediarios, transporte, precios finca y plaza, insumos. Cada dato marcado como oficial, comercial publicado o hipótesis. |
| `docs/FICHAS-DISTRITOS.md` | Fichas de los seis distritos (INEC), separando censo, información comercial e hipótesis. |
| `docs/ARQUITECTURA.md` | Los cuatro componentes, la caducidad, cómo entra una publicación y la accesibilidad. |
| `docs/MODELO-DATOS.md` | Campos y reglas de productores, ofertas y solicitudes. |
| `docs/RIESGOS.md` | Análisis de riesgos y preguntas para Dark. |
| `docs/SOSTENIBILIDAD.md` | Costos y opciones de ingreso (ninguna activa). |
| `docs/PARA-DARK.md` | Resumen de entrega para la auditoría. |
| `kit/` | Kit de entrevistas presenciales y por WhatsApp, con plantillas **vacías**. |
| `lib/agro.mjs` | Reglas: catálogo, caducidad, buscador, coincidencias, mensajes y validación. |
| `datos/ficticios.json` | Datos de prueba, todos marcados `ficticio: true`, con teléfonos que no existen. |
| `prototipo/` | Fuentes del prototipo y el archivo armado `conecta-agro-prototipo.html`. |
| `pruebas/` | Pruebas de las reglas. |

## Uso

```bash
cd conecta-cocle
node --test agro/pruebas/*.prueba.mjs     # reglas
node agro/scripts/armar-prototipo.mjs     # arma agro/prototipo/conecta-agro-prototipo.html
npx playwright test e2e/agro-prototipo.e2e.ts   # navegador, accesibilidad y capturas (requiere dependencias)
```

El prototipo es un solo archivo HTML (unos 51 KB) que se abre en el teléfono sin internet.

## Reglas que no se rompen

- Nada se publica sin que la persona responda AUTORIZO; en producción, un teléfono solo se muestra con código AUT-….
- Nunca la ubicación exacta de una finca.
- Los registros de entrevistas viven solo en la carpeta privada del proyecto, nunca en este repositorio (es público).
- Sin dominio nuevo, sin aplicación Android, sin pagos.
- No se modifica producción sin la aprobación del CEO; los resultados van a Dark antes de pedirla.
