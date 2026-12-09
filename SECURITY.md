# Seguridad

## Cómo protege 4koZinta tus datos

- Las grabaciones y sesiones se guardan solo en tu dispositivo (IndexedDB del navegador). Nunca se envían a ningún servidor.
- No hay cuentas, contraseñas, cookies, anuncios ni analítica.
- La política de seguridad de contenido (CSP) del `index.html` solo deja cargar código, fuentes y datos de este mismo sitio. Además, `connect-src 'self'` impide que la página envíe datos a otros dominios.
- El script principal está fijado por hash (`sha256`). Si alguien modificara el código incrustado sin actualizar el hash, el navegador se negaría a ejecutarlo.
- El service worker solo guarda en caché archivos de este mismo origen, para funcionar sin conexión, y nunca toca las grabaciones.
- GitHub Pages sirve la app solo por HTTPS.
- Los archivos importados se validan: hay un límite de tamaño, solo se aceptan sesiones de 4koZinta y los nombres se muestran como texto, nunca como HTML.

## Avisar de una vulnerabilidad

No abras un issue público. Usa **Security › Report a vulnerability** en este repositorio (aviso privado de GitHub).
