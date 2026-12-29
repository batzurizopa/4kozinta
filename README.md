# 4koZinta

![4koZinta](logo.png)

Grabadora de 4 pistas para el móvil, pensada para capturar ideas musicales al momento. Funciona en el navegador y se instala en la pantalla de inicio como una app. No necesita cuenta ni conexión.

**Idiomas / Languages:** español, English, català, galego, euskara (Ajustes › Idioma; al principio, el del móvil). Las traducciones están en `i18n.js`.

**Batería:** caja de ritmos con un kit acústico real (Virtuosity Drums, CC0) y ritmos tocados por baterías profesionales (Groove MIDI Dataset, CC BY 4.0): Rock, Punk, Pop, Folk, Balada, Shuffle, 6/8 y Vals. Detalles en `drums/LICENSES.md`.

**4koZinta Pocket:** la versión para iPod Classic con Rockbox, en [batzurizopa/4kozinta-pocket](https://github.com/batzurizopa/4kozinta-pocket).

## Instalar en el iPhone

1. Abre la dirección de la app en **Safari**.
2. Toca **Compartir** y luego **Añadir a pantalla de inicio**.
3. Ábrela desde el icono. La primera vez te pedirá permiso para usar el micrófono.

## Qué hace

- Graba pista a pista con overdub, pinchado (punch-in), bucle A–B y cuenta previa.
- La grabación es limpia: sin cancelación de eco, sin reducción de ruido y sin control automático de ganancia. Admite micrófono interno, de auriculares o interfaz USB.
- Cada pista tiene PAN, HPF, compresor, graves, medios, agudos, drive, cinta y envío de eco.
- El master tiene varispeed, eco de cinta con reverb de muelle y retorno.
- Fusiona pistas, deshace la última toma y calibra la latencia.
- Guarda varias sesiones en el propio móvil.
- Exporta la mezcla en WAV de 24 bits o MP3, cada pista en WAV o la sesión completa en .zip, que se puede volver a importar.

## Privacidad y seguridad

- **Tus grabaciones no salen del móvil.** Se guardan en el almacenamiento interno del navegador (IndexedDB) y solo salen cuando tú las exportas.
- La app no tiene servidor, cuentas, anuncios, cookies ni estadísticas. Tampoco hace peticiones a terceros: fuentes y codificador MP3 van incluidos.
- Lleva una política de seguridad de contenido (CSP) que solo permite cargar archivos de este mismo sitio y bloquea cualquier envío de datos a otros servidores.
- Este repositorio contiene solo el código de la app, nunca grabaciones.
- **Copias de seguridad:** si borras los datos de Safari o eliminas la app de la pantalla de inicio, sus grabaciones se borran. Exporta las sesiones importantes (Exportar › Sesión) y guárdalas en Archivos o iCloud.

Para avisar de un problema de seguridad, mira [SECURITY.md](SECURITY.md).

## Licencia

4koZinta © 2026 batzurizopa. Se distribuye bajo la **[PolyForm Noncommercial License 1.0.0](LICENSE)**.

En resumen, y sin sustituir el texto legal del archivo LICENSE:

- **Permitido:** usarla, copiarla, modificarla y compartirla para fines no comerciales, como uso personal, aficionados, estudio, investigación, ONG, centros educativos y organismos públicos.
- **No permitido:** usarla con fines comerciales, por ejemplo venderla, incluirla en un producto o servicio de pago o usarla para hacer negocio, sin permiso escrito del autor.
- Quien la redistribuya debe incluir la licencia y esta línea:

  `Required Notice: Copyright 2026 batzurizopa (https://github.com/batzurizopa)`

Si quieres usarla comercialmente, contacta con el autor a través de GitHub.

### Componentes de terceros

- [lamejs](https://github.com/zhuker/lamejs) (codificador MP3): LGPL-3.0, sin modificar, en `lame.min.js`. Licencia: `LICENSE-lamejs-LGPL-3.0.txt`.
- Fuentes [Archivo](https://github.com/Omnibus-Type/Archivo) y [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono): SIL Open Font License 1.1. Licencias en `LICENSE-Archivo-OFL-1.1.txt` y `LICENSE-JetBrainsMono-OFL-1.1.txt`.

Estos componentes conservan sus propias licencias; la restricción no comercial se aplica solo al código de 4koZinta.

## Ordenagailurako bertsioa (Windows)

`desktop/` karpetan dago: weba bera Electron barruan, internetik gabe, eta ideia bakoitzak **4, 6 edo 8 pista** izan ditzake. Ikus [desktop/README.md](desktop/README.md).

Pantaila bakarrean lan egiteko pentsatuta dago: zinta eta nahasmahaia ezkerrean, eta Bateria eta Akordeak eskuineko panelean (bil daiteke).

| Tekla | Zer egiten du |
|---|---|
| Zuriunea | ▶ / ■ |
| R | Ikusten den instrumentua grabatu (Shift+R: mikrofonoa) |
| Home | Hasierara |
| L | Begizta |
| F1–F8 | Pista armatu |
| º | Bateria ↔ Akordeak |
| **Bateria:** A S D F G H J K | Bonboa, kaxa, txarlesa, txarles irekia, tom altua, tom baxua, crash, ride (Shift: indartsuago) |
| **Bateria:** 1–8 | Patroiak |
| **Akordeak:** 1–7 | Akordeak (geziak: aldaera) |
| **Akordeak:** Z–M eta S D G H J | Piano-notak (RePág/AvPág: zortziduna; behean baxu soinua) |
