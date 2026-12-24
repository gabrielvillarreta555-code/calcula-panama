# Publicar Conecta Coclé dentro de calculapanama.com

Esto **no está hecho**: es lo que haría falta si Gabriel decide publicar. Nada se fusiona ni se despliega sin su sí.

## Dónde quedaría

`https://calculapanama.com/conecta-cocle/`, en el mismo repositorio y el mismo GitHub Pages que Calcula Panamá. Sin dominio nuevo y sin costo.

## Pasos

1. **Fusionar la cadena de PR**, en orden: #72 (0.1) → #75 (0.3) → #76 (0.4). Hoy cada uno apunta al anterior; hay que llevarlos a `main`.
2. **Decir a dónde llegan los datos.** El sitio no guarda nada. Las solicitudes de «Sube tu negocio», los reportes y los reclamos los envía el propio negocio por WhatsApp o correo. Hay que crear en GitHub (Settings → Secrets and variables → Actions → Variables) al menos una de estas:
   - `CONECTA_WHATSAPP`: número de WhatsApp de Conecta, con 507 delante.
   - `CONECTA_CORREO`: correo de Conecta. También es el contacto para pedir que se corrijan o borren datos (Ley 81 de 2019), así que conviene tenerlo.
   Sin ninguna, el formulario funciona pero solo deja copiar la solicitud.
3. **Construir Conecta junto con Calcula** en `.github/workflows/deploy.yml`, después de «Verificar sitemap…» y antes de subir `dist`:

   ```yaml
         - name: Construir Conecta Coclé en /conecta-cocle/
           working-directory: conecta-cocle
           run: |
             npm ci
             npm test
             OUT_DIR=../dist/conecta-cocle npm run build
           env:
             SITE_URL: https://calculapanama.com/
             BASE_PATH: /conecta-cocle/
             WHATSAPP_CONTACTO: ${{ vars.CONECTA_WHATSAPP }}
             CORREO_CONTACTO: ${{ vars.CONECTA_CORREO }}
   ```

   Va después de la verificación de Calcula para que esa verificación no revise las páginas de Conecta, que tienen sus propias pruebas.
4. **Avisar a los buscadores:** añadir `Sitemap: https://calculapanama.com/conecta-cocle/sitemap-index.xml` al `robots.txt` de Calcula. Desde el 23 dic 2026 las fichas del mapa también se indexan (decisión de Gabriel), con su sello «sin verificar».
5. **Enlazar desde Calcula** solo si Gabriel quiere (por ejemplo, desde Vida cotidiana). No es necesario para publicar.

## Riesgos para Calcula

- **Ninguna página de Calcula cambia.** Conecta queda en su propia carpeta, con su propio diseño y sin publicidad.
- **Si Conecta falla al compilar, el despliegue de Calcula se detiene** (pasa al revés también). Para que no frene a Calcula, el paso puede llevar `continue-on-error: true`, pero entonces un error de Conecta podría pasar sin que nadie lo vea. Recomiendo dejarlo sin esa línea.
- **Search Console:** Conecta aparece bajo el mismo dominio. Sus páginas no compiten con las de Calcula porque tratan de negocios, no de cálculos.
- **AdSense:** sigue pausado; Conecta no carga anuncios.

## Cómo deshacerlo

Revertir el commit que añadió el paso en `deploy.yml` (o borrar ese paso). El siguiente despliegue de `main` publica Calcula sin la carpeta `/conecta-cocle/`, y Calcula queda exactamente como antes.
