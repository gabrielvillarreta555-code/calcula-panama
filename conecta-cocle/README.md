# Conecta Coclé

Directorio comercial local de **Penonomé, Coclé (Panamá)** de Blue Labs. Su misión es reducir la incertidumbre entre compradores y vendedores: qué vende cada negocio, en qué sector está, su horario, cómo escribirle por WhatsApp y **cuándo se actualizó** cada ficha.

Especificación: **BLS-CC-001** (versión objetivo 0.1.0), con los cinco ajustes aprobados el 18 de diciembre de 2026.

> Esta carpeta vive temporalmente dentro del repositorio de Calcula Panamá, en la rama `conecta-cocle/0.1.0`, porque el repositorio propio `conecta-cocle` todavía no existe. Es un proyecto independiente (su propio `package.json`, identidad y flujo de pruebas) y se puede mover tal cual a su repositorio. No se publica con Calcula Panamá: el flujo de publicación de Calcula Panamá solo compila la raíz.

## Uso

Requiere Node.js 22.18 o superior.

```bash
cd conecta-cocle
npm ci
npm run dev                 # desarrollo con negocios de producción (vacío por ahora)
DATOS=prueba npm run dev    # desarrollo con los 12 negocios ficticios
npm test                    # pruebas unitarias
npm run build:todo          # compila dist-produccion y dist-prueba
npm run verificar           # SEO y enlaces de ambas compilaciones
npx playwright test         # navegador: navegación, buscador, móvil, accesibilidad, rendimiento y capturas
```

## Documentación

- [Arquitectura](docs/ARQUITECTURA.md)
- [Datos, permisos y cómo publicar un negocio](docs/DATOS-Y-PERMISOS.md)
- [Formularios externos (registro y reporte)](docs/FORMULARIOS.md)
- [Informe técnico 0.1.0](docs/INFORME-0.1.0.md)
- [Informe técnico 0.3](docs/INFORME-0.3.0.md)
- [Modelo de datos comerciales](docs/MODELO-DATOS.md)
- [Plan de investigación (Mare)](docs/PLAN-INVESTIGACION.md)
- [Inventario de fuentes](docs/FUENTES.md)
- [Datos públicos: OpenStreetMap, precios oficiales y fichas reclamables (0.4)](docs/DATOS-PUBLICOS.md)
- [Asistente con IA: diseño y costo (no activado)](docs/ASISTENTE-IA.md)
- [Kit de validación: los primeros 5 negocios reales](docs/KIT-VALIDACION.md)
