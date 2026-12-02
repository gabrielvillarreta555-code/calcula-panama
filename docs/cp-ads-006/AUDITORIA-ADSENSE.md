# CP-ADS-006: auditoría final de Google AdSense y etiqueta de verificación

- **Fecha:** 2 de diciembre de 2026.
- **Base:** `main` @ `b7473a4` y producción (`https://calculapanama.com`, `https://app.calculapanama.com`).
- **Publicidad:** sigue **desactivada** (`ad-policy.json` → `"active": false`).
- **Mi Quincena:** sigue aislada en la app (`quincenaMoved: true`).

## 1. Requisitos oficiales consultados (support.google.com, en español)

| Artículo | Qué exige |
|---|---|
| answer/9724: Requisitos para participar | Contenido propio, original y que cumpla las políticas; titular de 18 años o más; acceso al HTML del sitio |
| answer/12176698: Qué hacer si su sitio no está listo | Código de anuncio en el `<head>`, o bien verificar la propiedad (ads.txt o Search Console). Sitio accesible sin contraseña, rastreador no bloqueado en `robots.txt`, SSL válido con redirección de HTTP a HTTPS. Contenido original suficiente y buena navegación. Sin infracciones de las políticas |
| answer/1348695: Contenido requerido (privacidad) | La política de privacidad debe informar de las cookies publicitarias de Google y de terceros, y de cómo inhabilitar la publicidad personalizada (Configuración de anuncios, aboutads.info) |
| answer/13554116: Consentimiento en el EEE, el Reino Unido y Suiza | Una plataforma de gestión del consentimiento (CMP) certificada e integrada con el TCF de IAB, para servir anuncios personalizados en esos territorios |
| answer/10162: Registrarse | Datos de pago, conexión del sitio y revisión (de días a 2–4 semanas). Desde junio de 2026, Google puede pedir verificar la identidad del titular |
| answer/7299563: Páginas preparadas | Contenido único y relevante, navegación clara, buena experiencia de usuario |

## 2. Estado de producción

| Comprobación | Resultado |
|---|---|
| HTTPS, de `http` a `https` y de `www` a la raíz | Correcto (validación de producción, ejecución `46977820290`) |
| `robots.txt` | `User-agent: * / Allow: /` y el sitemap declarado |
| `ads.txt` | `google.com, pub-2150093744862116, DIRECT, f08c47fec0942fa0`; coincide con `ADSENSE.client` |
| URLs del sitemap | 77: todas responden 200, ninguna lleva `noindex` |
| Enlaces internos | 82 distintos, 0 rotos |
| Contenido | Mediana de unas 900 palabras en `<main>`. Las más cortas son Modo Pasillo (134), los índices de Economía (160–275) y Contacto (189); ninguna de ellas llevaría anuncios. Sin páginas «en construcción» ni texto de relleno |
| Navegación e institucionales | Menú, colofón, buscador, «Sobre nosotros», Contacto, Privacidad y Términos |
| Política de privacidad | El texto que exige Google está preparado y **aparece solo al activar la publicidad** (`src/pages/privacidad.astro`). Hoy dice que no hay publicidad |
| Mi Quincena | En `app.calculapanama.com`, sin scripts de terceros, con CSP estricta y `Cache-Control: no-transform` (PR #64) |
| Search Console | Hay dos registros TXT `google-site-verification` en el DNS de `calculapanama.com` |

**Inventario según `ad-policy.json`:**

| Etapa | Páginas | Detalle |
|---|---|---|
| `stage1` | 28 | Pueden llevar anuncios |
| `stage2` | 15 | Calculadoras con datos personales; no llevan anuncios |
| `never` | 34 | Economía (27) y Observatorio de Penonomé (2), «hasta que el CEO decida su etapa»; páginas legales e institucionales (4); `/finanzas/mi-quincena/` (1) |

La entrada de `/finanzas/mi-quincena/` aún dice «hasta su traslado a un origen propio», pero el traslado ya se hizo (PR #63).

## 3. Cambio publicado en esta entrega

- **Qué se añadió:** `<meta name="google-adsense-account" content="ca-pub-2150093744862116">` en el `<head>` de cada página del sitio principal (`src/layouts/Layout.astro`). Solo se genera si `ADSENSE.client` es un ID válido.
- **Qué no hace:**
  - no carga ningún script ni anuncio;
  - no cambia la CSP estricta;
  - **no se añade a la app**, que usa su propio `AppLayout`.
- **Protecciones:**
  - `verify:seo` falla si falta la etiqueta o si aparece duplicada en alguna página.
  - La validación de producción comprueba la etiqueta en cada URL del sitemap.

## 4. Impedimentos para reenviar la solicitud

1. **Conectar el sitio en AdSense:** ve a **Sitios → `calculapanama.com`** y elige el método de la **etiqueta meta** (ya publicada) o el de **ads.txt**.
2. **Mensaje de consentimiento (CMP):** ve a **Privacidad y mensajes → Reglamentos europeos**, crea el mensaje con la CMP de Google y publícalo.
3. **Motivo del rechazo anterior:** está en **Sitios → `calculapanama.com`** y nunca quedó registrado en el repositorio. Hay que leerlo para confirmar que está corregido.
4. **Cuenta:** completa la verificación de identidad o los datos de pago si el panel los pide.
5. Después, pulsa **Request review** (o «Solicitar revisión»). La aprobación no está garantizada.

## 5. Decisiones para monetizar tras la aprobación (requieren autorización)

- **Activar la publicidad** (`"active": true`). En el mismo PR hay que ajustar la validación de producción, que hoy exige que ninguna URL tenga AdSense y que todas tengan la CSP estricta.
- **Revisar la etapa** de Economía (27 páginas de contenido extenso), del Observatorio de Penonomé (2) y de `/finanzas/mi-quincena/`.

## 6. Recomendaciones que no bloquean la solicitud

- Un correo de contacto público: hoy el contacto es GitHub y la web del responsable.
- Tres descripciones de Economía de más de 160 caracteres (`/economia/regiones/` y dos de `/economia/tema/`): es un tema de SEO, no de AdSense.
