# Verificación pendiente de Search Console y Bing Webmaster Tools

1. **Google Search Console**:
   - Ingresar a https://search.google.com/search-console con `https://agustinpollan.vercel.app/`
   - Elegir verificación por archivo HTML (`googleXXXXXXXXXXXXXXXX.html`) y guardarlo en `public/`.
   - Enviar el sitemap automático: `https://agustinpollan.vercel.app/sitemap.xml`

2. **Bing Webmaster Tools**:
   - Ingresar a https://www.bing.com/webmasters
   - Importar desde Search Console o descargar `BingSiteAuth.xml` y guardarlo en `public/`.

3. **GA4 & Meta Pixel**:
   - Completar `GA4_MEASUREMENT_ID` y `META_PIXEL_ID` en `app.js` (líneas con `TODO`) con tus IDs reales de Google Analytics 4 y Meta Business Suite.
