# Privacy / Приватность

## English
- Multi-LLM Chat Hub (Episode Hub) has no server, no account, no analytics and no advertising.
- It makes one kind of network request of its own: the update check. It only works inside the chat pages you opened and signed in to.
- **Update check.** When the "Check for updates" switch is on (the default), the extension asks the GitHub API (`api.github.com`) for the number of the latest release, at most once a day. The request carries no cookies and no data about you, your chats or your settings. GitHub sees your IP address and browser version, as with any web request, and handles them under its own privacy policy. The extension downloads and runs nothing: it only shows a link to the release page. Turn the switch off in the panel settings, and no request is made.
- Your question is typed into the selected chat sites by the extension, as if you typed it yourself. Each site handles it under its own privacy policy.
- Stored in your browser (`chrome.storage`): settings, a count of successful questions (for the support card), links between tabs, the "do not show again" choice, and the time and result of the last update check. The current round is kept in session storage and is erased when the browser closes.
- Nothing is read from sites you did not tick. Site access is requested only for the ticked chats.
- To remove all data: remove the extension in `chrome://extensions`.

## Русский
- У Multi-LLM Chat Hub (Episode Hub) нет сервера, учётных записей, аналитики и рекламы.
- Расширение делает только один свой сетевой запрос: проверку обновлений. В остальном оно работает только внутри страниц чатов, которые вы открыли и где вы вошли.
- **Проверка обновлений.** Когда переключатель «Проверять обновления» включён (так по умолчанию), расширение не чаще раза в сутки спрашивает у GitHub API (`api.github.com`) номер последнего релиза. Запрос идёт без cookie и без данных о вас, ваших чатах и настройках. GitHub видит ваш IP-адрес и версию браузера, как при любом запросе в интернете, и обрабатывает их по своим правилам. Расширение ничего не скачивает и не запускает: оно только показывает ссылку на страницу релиза. Выключите переключатель в настройках панели, и запроса не будет.
- Расширение вводит ваш вопрос в выбранные чаты так, как ввели бы вы. Каждый сайт обрабатывает его по своим правилам.
- В браузере хранятся: настройки, число успешных вопросов (для карточки поддержки), связи вкладок, выбор «Больше не показывать», время и результат последней проверки обновлений. Текущий раунд лежит в сессионном хранилище и стирается при закрытии браузера.
- Сайты, которые вы не отметили, расширение не читает. Доступ запрашивается только для отмеченных чатов.
- Чтобы удалить все данные, удалите расширение в `chrome://extensions`.
