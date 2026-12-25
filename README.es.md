# Multi-LLM Chat Hub: pregunte a ChatGPT, Claude, Gemini, Qwen y DeepSeek a la vez

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Türkçe](README.tr.md) · **Español**

[Privacidad](PRIVACY.es.md) · [Descargo de responsabilidad](DISCLAIMER.es.md)

![Chrome extension](https://img.shields.io/badge/Chrome_extension-Manifest_V3-E8761F) ![Chrome](https://img.shields.io/badge/Chrome-116%2B-2d2d2d) ![Version](https://img.shields.io/badge/version-1.0.2-E8761F) [![License: MIT](https://img.shields.io/badge/license-MIT-2d2d2d)](LICENSE) ![No server](https://img.shields.io/badge/server-none-2d2d2d) ![Experiment](https://img.shields.io/badge/status-experiment-8a8a8a)

**Multi-LLM Chat Hub es una extensión de Chrome gratuita y de código abierto para comparar varios chats de IA (LLM).** En Chrome la extensión aparece con su primer nombre, **Episode Hub**. Usted escribe una pregunta en un chat (el líder) y pulsa **Ask all**. La extensión envía la misma pregunta a los demás chats (los seguidores), recoge sus respuestas y las pasa al líder. El líder escribe el resumen final.

Funciona en el navegador, con los sitios de chat en los que ya ha iniciado sesión. No necesita claves de API y no tiene servidor. Su única solicitud de red propia es una comprobación diaria de actualizaciones en GitHub, que se puede desactivar.

*Keywords: multi-LLM chat, ask several AI chats at once, compare ChatGPT Claude Gemini Qwen DeepSeek answers, AI answer comparison, LLM comparison, multi-chat, Chrome side panel extension, Manifest V3, no API key, privacy.*

**Para qué sirve.** Una pregunta va a varios chats: ChatGPT, Claude, Gemini, Qwen, DeepSeek, Muse o un sitio de chat que usted añada. Usted ve cada respuesta en un solo panel. El chat líder escribe un resumen de todas las respuestas, de modo que puede comparar modelos sin copiar texto entre pestañas.

**Descargo de responsabilidad.** Este proyecto es un experimento. Se ofrece con fines informativos y para uso personal y no comercial, bajo su propio riesgo y responsabilidad. Algunos servicios de chat (ChatGPT, Claude, Gemini, Qwen) prohíben en sus condiciones el envío automático de mensajes, y su cuenta puede ser limitada. La extensión no garantiza ningún resultado, y las respuestas de los chats pueden ser incorrectas. Consulte [DISCLAIMER.md](DISCLAIMER.es.md).

## Novedades de la versión 1.0.2

<img src="docs/img/whats-new-1.0.2.png" width="360" alt="Panel de Episode Hub 1.0.2: la lista de idiomas abierta, con siete idiomas">

| Novedad | Qué hace |
|---|---|
| **Siete idiomas de interfaz** | El panel, el botón de la página del chat y el nombre del grupo de pestañas están disponibles en: English, Русский, Українська, Deutsch, Français, Türkçe, Español. |
| **Una sola lista de idiomas** | Una lista en la parte superior del panel sustituye a los botones EN / RU. La elección se guarda. |
| **Idioma del navegador en el primer inicio** | En el primer inicio, la extensión usa el idioma del navegador. Si no está en la lista, usa el inglés. |
| **Peticiones a los chats en su idioma** | La instrucción del chat principal, la tarea del juez, los 13 roles y las peticiones de longitud de respuesta, lenguaje sencillo y estilo humano se envían a los chats en el idioma elegido. |

La imagen muestra la lista de idiomas en el panel.

## Novedades de la versión 1.0.1

<img src="docs/img/whats-new-1.0.1.png" width="360" alt="Panel de Episode Hub 1.0.1: aviso de actualización arriba, interruptor Human style, interruptor Check for updates en Settings">

| Novedad | Qué hace |
|---|---|
| Interruptor **Human style** | Pide a cada chat que responda en un lenguaje natural y conversacional: sin frases hechas, con menos listas. Desactiva Plain language. Solo cambia la solicitud. |
| **Comprobación de actualizaciones** | Una vez al día la extensión pregunta a GitHub el número de la última versión. Si existe una más reciente, aparece arriba en el panel una línea con un enlace. No se descarga ni se instala nada. Puede desactivarla en Settings. |
| **Información sobre herramientas** | Cada botón, interruptor y campo del panel tiene una breve ayuda. |
| **Enlaces de inicio de sesión** | En la pantalla de configuración cada chat tiene un enlace que abre su sitio, para que pueda iniciar sesión primero. |
| **Prompts predefinidos** | La guía y Settings indican que los prompts integrados se pueden sustituir por los suyos. |

La imagen muestra un ejemplo del aviso de actualización.

## Chats compatibles

| Chat | Sitio |
|---|---|
| ChatGPT | chatgpt.com |
| Claude | claude.ai |
| Gemini | gemini.google.com |
| Qwen | chat.qwen.ai |
| DeepSeek | chat.deepseek.com |
| Muse | muse.ai |
| El suyo | cualquier sitio de chat que añada por su dirección en el panel |

Chrome 116 o posterior, en un ordenador (no en Android).

## Instalación
La extensión no está en la Chrome Web Store. Instálela a mano. Lleva unos dos minutos y no necesita cuenta.

**Necesita:** Chrome 116 o posterior en un ordenador (Windows, macOS o Linux). Otros navegadores basados en Chromium (Edge, Brave) suelen funcionar también.

### Paso 1. Descargar y descomprimir
Abra la [página de Releases](../../releases/latest) y descargue `episode-hub-1.0.2.zip`. Descomprímalo en una carpeta que no vaya a borrar (por ejemplo, `Documents/episode-hub`). Chrome lee la extensión desde esta carpeta cada vez que se inicia.

### Paso 2. Abrir la página de extensiones
Escriba `chrome://extensions` en la barra de direcciones y pulse Enter.

![La página Extensions](docs/img/install-1-extensions.png)

### Paso 3. Activar el modo de desarrollador
Use el interruptor de la parte superior derecha. Aparece el botón **Load unpacked**.

![El modo de desarrollador está activado](docs/img/install-2-developer-mode.png)

### Paso 4. Cargar la carpeta
Pulse **Load unpacked** y elija la carpeta descomprimida: la que contiene `manifest.json`. No elija el archivo ZIP ni una carpeta dentro de él.

![Elija la carpeta con manifest.json](docs/img/install-3-choose-folder.png)

Episode Hub aparece en la lista.

![Episode Hub está instalado](docs/img/install-4-loaded.png)

### Paso 5. Abrirla
Haga clic en el icono de Episode Hub junto a la barra de direcciones. Si no lo ve, pulse el icono del rompecabezas y fije Episode Hub. Se abre el panel lateral.

![El panel de Episode Hub](docs/img/install-5-panel.png)

**Actualizar:** descargue el nuevo ZIP, descomprímalo sobre la carpeta anterior, abra `chrome://extensions` y pulse la flecha de recarga en la tarjeta de Episode Hub. Chrome no actualiza por sí mismo una extensión instalada a mano; el panel le avisa cuando sale una nueva versión (consulte [Comprobación de actualizaciones](#comprobación-de-actualizaciones)).

**Quitar:** pulse **Remove** en la tarjeta de Episode Hub en `chrome://extensions`. Esto también borra todos sus datos.

**Problemas.** Si Chrome dice "Manifest file is missing", eligió la carpeta equivocada: elija la que contiene `manifest.json`. Si la extensión aparece desactivada tras un reinicio, compruebe que la carpeta no se haya movido ni borrado.

Alternativa: descargue el repositorio (Code → Download ZIP) y en el paso 5 cargue su carpeta `extension`.

## Primer inicio
1. Haga clic en el icono de Episode Hub. Se abre un panel lateral.
2. Marque los chats que quiera y elija el líder.
3. Pulse **Start** y permita el acceso a los sitios.
4. Si un chat dice "Sign-in needed", pulse **Open** e inicie sesión.

## Cómo se usa
1. Escriba su pregunta en el cuadro de entrada del líder.
2. Pulse **Ask all**, encima del cuadro de entrada.
3. Haga otra cosa: la extensión no cambia de pestaña.
4. Lea el resumen en el chat líder. Las respuestas de los seguidores se muestran en el panel.

Pulse el mismo botón para precisar la pregunta: los seguidores continúan las mismas conversaciones.

## Funciones
- **Continue o New chat.** Los seguidores siguen la conversación del líder, o cada pregunta va a chats vacíos.
- **New topic** abre chats vacíos en todas partes. **Pass context** envía a los seguidores las últimas respuestas del líder.
- **Formato fijo del resumen:** Conclusion, Who answered what (tabla con ✅ ⚠️ ❌), Disagreements, Summary. Modos: Short, Extended, Expert.
- **Judge.** El líder no fusiona las respuestas, sino que dictamina sobre ellas. Las respuestas llegan bajo letras, sin nombres de modelos.
- **Role.** 13 roles predefinidos o el suyo. Todos los chats responden con ese rol.
- **Plain language.** Pide a todos los chats que escriban frases cortas y sencillas.
- **Human style.** Pide a todos los chats que respondan en un lenguaje natural y conversacional: sin frases hechas, con menos listas. Al activarlo se desactiva Plain language. Solo cambia la solicitud; no cambia quién escribió el texto.
- Botones **Open all chats / Close all windows**. Las pestañas fijadas siguen abiertas.
- Interfaz en **siete idiomas**: English, Русский, Українська, Deutsch, Français, Türkçe, Español. El idioma se elige en una lista del panel. En el primer inicio, la extensión usa el idioma del navegador; si no está en la lista, usa el inglés.
- Los prompts predefinidos (la instrucción del líder, el texto del juez, 13 roles) ya están rellenados. Puede sustituir la instrucción en los ajustes o describir su propio rol.
- La **información sobre herramientas** junto a los controles y los ajustes explica qué hace cada uno.
- **Enlaces de inicio de sesión.** Bajo cada chat, en la pantalla de configuración, hay un enlace que abre el sitio del chat en una pestaña nueva, para que pueda iniciar sesión si aún no tiene cuenta.

## Comprobación de actualizaciones
Chrome no actualiza una extensión que usted instaló a mano. Por eso el panel le avisa cuando existe una versión más reciente.

- Una vez al día la extensión pregunta a la API de GitHub el número de la última versión y lo compara con la versión instalada.
- Si la versión es más reciente, aparece una línea arriba en el panel: **Update available: X.Y.Z**, un enlace a la página de la versión y una breve indicación sobre cómo actualizar.
- La extensión no descarga ni ejecuta nada. Usted la actualiza, como se describe en [Instalación](#instalación).
- La solicitud no lleva cookies ni datos sobre usted o sus chats. GitHub ve su dirección IP, como en cualquier solicitud web.
- Para desactivarla, abra **Settings** en el panel y desactive **Check for updates**. Entonces no se hace ninguna solicitud.

## Permisos
| Permiso | Para qué |
|---|---|
| `storage` | Los ajustes, un contador de preguntas y los enlaces a pestañas se quedan en su navegador. |
| `tabs`, `tabGroups` | Abrir las pestañas de los chats y reunir a los seguidores en un grupo. |
| `scripting` | Añadir el botón **Ask all** a la página de un chat y leer la respuesta. |
| `sidePanel` | Mostrar el panel a la derecha. |
| `alarms` | Mantener activo el proceso en segundo plano mientras se ejecuta una ronda, y ejecutar la comprobación diaria de actualizaciones. |
| `api.github.com` | Pedir a GitHub el número de la última versión (comprobación de actualizaciones, se puede desactivar). |
| Acceso a sitios (se pide al iniciar) | Solo los sitios de los chats que haya marcado. |

## Privacidad y seguridad
- La extensión no tiene servidor y no envía nada a su autor. Su única solicitud de red propia es la comprobación de actualizaciones: una vez al día, si el interruptor está activado, pide a GitHub el número de la última versión. No se envían datos del usuario; GitHub ve su dirección IP, como en cualquier solicitud web. Consulte [PRIVACY.md](PRIVACY.es.md).
- El chat líder recibe las respuestas de los demás chats, y cada seguidor recibe su pregunta y el resumen anterior. No escriba nada que no quiera mostrar a todos los sitios seleccionados.
- Solo se transmite texto. No se envían archivos ni imágenes.
- Una verificación de "No soy un robot" debe superarla usted. La extensión no la evita.

## Si algo no funciona
- **"Input box not found" o "Answer not found".** Haga a ese chat cualquier pregunta a mano, luego pulse **Show with the mouse** en el panel y siga las indicaciones.
- **Un seguidor es muy lento.** Elija "In parallel windows" en los ajustes: Chrome ralentiza las pestañas en segundo plano.

## Pruebas
`tests/e2e.mjs` ejecuta 206 comprobaciones automáticas contra una página de chat simulada (`tests/mock.html`). Las pruebas no usan los sitios de chat reales ni la API real de GitHub.

## Licencia
MIT. © 2026 Episode Lab. Sitio: https://episode-lab.github.io

> **Sobre la traducción.** Esta página fue traducida por un modelo de IA y puede contener errores. Si encuentra un error, escriba a epiai.lab@gmail.com o [abra una incidencia en GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) e indique dónde está.
