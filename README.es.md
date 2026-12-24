# Tether

[English](README.md) · [简体中文](README.zh-CN.md) · **Español** · [Deutsch](README.de.md) · [日本語](README.ja.md) · [Français](README.fr.md)

<img src="assets/icon/icon-512.png" width="96" height="96" alt="">

**Tu terminal, en tu móvil.** Tether se instala en tu Mac, tu PC con Windows o tu ordenador con Linux. Los terminales siguen funcionando allí, y el navegador de tu móvil abre las mismas sesiones, con la salida en tiempo real y un teclado. Cuando un programa pregunta (y/n), termina un comando largo o Claude Code o Codex esperan tu respuesta, Tether te avisa y convierte las respuestas en botones.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/es-mac-term-dark-1440.webp">
    <img src="assets/shots/es-mac-term-light-1440.webp" width="600" alt="Tether en un Mac: la barra lateral muestra cada terminal y su estado; Claude Code ha terminado un turno y espera una respuesta.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/es-iphone-term-dark-589.webp">
    <img src="assets/shots/es-iphone-term-light-589.webp" width="173" alt="Un terminal en el iPhone: un script de migración pregunta (y/n), con los botones y y n sobre la barra de atajos.">
  </picture>
</p>

## Funciones

- **Los mismos terminales en tu móvil.** Los comandos siguen ejecutándose en tu ordenador. En el móvil puedes desplazarte por la salida, escribir comandos o pulsar ^C. Una barra de atajos ofrece ⌃ ⌥ Esc Tab y las flechas, y las instrucciones largas se escriben en un editor de varias líneas.
- **Avisos con respuesta en un toque.** Preguntas (y/n) y yes/no, menús numerados, solicitudes de contraseña (esas las escribes tú), comandos largos que terminan, con su código de salida, y las palabras clave que elijas. Responde desde el aviso en tu ordenador, dentro de Tether en tu móvil, desde las notificaciones de Mac y Windows o desde la pantalla bloqueada del móvil.
- **Reconoce los asistentes de programación con IA.** Con Claude Code, Codex, Gemini, Aider, OpenCode y otros, Tether muestra si están trabajando, si esperan tu respuesta o si necesitan tu aprobación. En el Mac puedes escribir la respuesta directamente en la notificación.
- **Vista general y pantalla dividida.** Ve todos los terminales como miniaturas en directo, o muestra hasta 9 a la vez en una misma ventana.
- **Sobrevive a los reinicios.** Tras una actualización o un reinicio, cada terminal vuelve con su nombre, su carpeta y su salida anterior.
- **Funciona fuera de casa.** La guía «Acceso remoto» de Tether te ayuda a configurar paso a paso Tailscale, una dirección HTTPS y las notificaciones en la pantalla bloqueada, para que tu móvil se conecte desde cualquier lugar.
- **Hosts SSH y archivos remotos.** Tether lee `~/.ssh/config` y permite añadir hosts a mano (hosts de salto, Mosh, recordar contraseña, claves SSH). Explora archivos remotos por SFTP desde un terminal SSH o transfiere entre las columnas local y remota en una ventana ancha, renombrando en vez de sobrescribir; también incluye reenvío de puertos y fragmentos de comandos.
- **Panel de archivos y otros ordenadores.** Explora, previsualiza y sube archivos desde tu ordenador o el móvil, incluidos carpetas completas. Abre terminales y archivos de tus otros ordenadores, todo cifrado de extremo a extremo.

## Descarga

Elige tu sistema en la [página de descarga](https://joyce1998.github.io/Tether/es/download.html):

- **Mac:** macOS 12 o posterior, para Mac con chip de Apple o con procesador Intel.
- **Windows:** Windows 10 (versión 1903 o posterior) o Windows 11, para x64 y ARM64. Beta.
- **Linux:** 64 bits; .deb para Ubuntu y Debian, AppImage para otras distribuciones; x64 y arm64. Beta.

Los instaladores también están en la página de [Releases](https://github.com/joyce1998/Tether/releases/latest) de este repositorio. Una vez instalado, Tether busca actualizaciones por sí mismo. Tu móvil no necesita ninguna app: usa Safari en el iPhone o Chrome en Android y añade Tether a la pantalla de inicio.

## Documentación

La [documentación](https://joyce1998.github.io/Tether/es/docs.html) explica la instalación, cómo conectar el móvil, el acceso remoto, los avisos y las respuestas en un toque, los atajos de teclado, las actualizaciones y las preguntas frecuentes.

## En qué se diferencia

- **Cualquier programa de línea de comandos, no solo Claude Code.** Shells, compilaciones, ssh, migraciones de bases de datos y cualquier asistente de IA que funcione en un terminal.
- **Sin cuenta y sin servidor intermedio.** Tu móvil se conecta directamente a tu ordenador, en tu Wi-Fi o a través de tu propia red de Tailscale.
- **Mac, Windows y Linux.**
- **El móvil no necesita ninguna app.** Es una página web que sirve tu ordenador.

## Seguridad

- El contenido de los terminales va cifrado de extremo a extremo (NaCl secretbox), con una clave de sesión nueva en cada conexión y protección contra mensajes repetidos.
- Para vincular el móvil se usa un código QR o un código de 6 dígitos que solo sirve una vez y caduca a los 5 minutos. Un intercambio de claves impide que alguien en la misma red se lleve el código para adivinarlo sin conexión.
- Puedes revocar cualquier dispositivo, y un solo interruptor pausa el acceso de todos los móviles.
- Sin cuenta y sin datos de uso. Tether solo se conecta a internet para buscar actualizaciones en GitHub, que van firmadas con Ed25519 y se comprueban con su SHA-256 antes de instalarse.
- En redes de las que no te fías, como las de hoteles y cafeterías, conéctate a través de Tailscale. Tienes los detalles en la [sección de seguridad](https://joyce1998.github.io/Tether/es/docs.html#security) de la documentación.

---

Este repositorio aloja el sitio web de Tether, [joyce1998.github.io/Tether](https://joyce1998.github.io/Tether/es/), y los instaladores de cada versión.
