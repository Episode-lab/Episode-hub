# Privacidad

[English](PRIVACY.md) · [Русский](PRIVACY.ru.md) · [Українська](PRIVACY.uk.md) · [Deutsch](PRIVACY.de.md) · [Français](PRIVACY.fr.md) · [Türkçe](PRIVACY.tr.md) · **Español**

- Multi-LLM Chat Hub (Episode Hub) no tiene servidor, ni cuenta, ni analítica, ni publicidad.
- La extensión hace un solo tipo de solicitud de red propia: la comprobación de actualizaciones. Por lo demás, solo funciona dentro de las páginas de chat que usted abrió y en las que inició sesión.
- **Comprobación de actualizaciones.** Cuando el interruptor «Buscar actualizaciones» está activado (valor predeterminado), la extensión pide a la API de GitHub (`api.github.com`) el número de la última versión, como máximo una vez al día. La solicitud no lleva cookies ni datos sobre usted, sus chats o su configuración. GitHub ve su dirección IP y la versión de su navegador, como en cualquier solicitud web, y las trata según su propia política de privacidad. La extensión no descarga ni ejecuta nada: solo muestra un enlace a la página de la versión. Desactive el interruptor en la configuración del panel y no se hará ninguna solicitud.
- La extensión escribe su pregunta en los sitios de chat seleccionados, como si la escribiera usted. Cada sitio la trata según su propia política de privacidad.
- Guardado en su navegador (`chrome.storage`): la configuración, el número de preguntas con éxito (para la tarjeta de apoyo), los vínculos entre pestañas, la elección «No volver a mostrar», y la hora y el resultado de la última comprobación de actualizaciones. La ronda actual se guarda en el almacenamiento de sesión y se borra al cerrar el navegador.
- No se lee nada de los sitios que usted no marcó. El acceso a los sitios se solicita solo para los chats marcados.
- Para eliminar todos los datos: elimine la extensión en `chrome://extensions`.

> **Sobre la traducción.** Esta página fue traducida por un modelo de IA y puede contener errores. Si encuentra un error, escriba a epiai.lab@gmail.com o [abra una incidencia en GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) e indique dónde está.
