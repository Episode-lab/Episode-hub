# Datenschutz

[English](PRIVACY.md) · [Русский](PRIVACY.ru.md) · [Українська](PRIVACY.uk.md) · **Deutsch** · [Français](PRIVACY.fr.md) · [Türkçe](PRIVACY.tr.md) · [Español](PRIVACY.es.md)

- Multi-LLM Chat Hub (Episode Hub) hat keinen Server, kein Konto, keine Analyse und keine Werbung.
- Die Erweiterung stellt nur eine Art eigener Netzwerkanfrage: die Update-Prüfung. Sonst arbeitet sie nur innerhalb der Chatseiten, die Sie geöffnet haben und auf denen Sie angemeldet sind.
- **Update-Prüfung.** Wenn der Schalter „Nach Updates suchen“ eingeschaltet ist (Standard), fragt die Erweiterung höchstens einmal am Tag bei der GitHub-API (`api.github.com`) die Nummer der neuesten Version ab. Die Anfrage enthält keine Cookies und keine Daten über Sie, Ihre Chats oder Ihre Einstellungen. GitHub sieht Ihre IP-Adresse und Ihre Browserversion, wie bei jeder Webanfrage, und verarbeitet sie nach seiner eigenen Datenschutzrichtlinie. Die Erweiterung lädt nichts herunter und führt nichts aus: Sie zeigt nur einen Link zur Release-Seite. Schalten Sie den Schalter in den Einstellungen des Panels aus, dann wird keine Anfrage gestellt.
- Die Erweiterung gibt Ihre Frage in die ausgewählten Chatseiten ein, so als hätten Sie sie selbst eingegeben. Jede Website verarbeitet sie nach ihrer eigenen Datenschutzrichtlinie.
- In Ihrem Browser gespeichert (`chrome.storage`): Einstellungen, die Zahl der erfolgreichen Fragen (für die Unterstützungskarte), Verknüpfungen zwischen Tabs, die Auswahl „Nicht mehr anzeigen“ sowie Zeit und Ergebnis der letzten Update-Prüfung. Die aktuelle Runde liegt im Sitzungsspeicher und wird gelöscht, wenn der Browser geschlossen wird.
- Von Websites, die Sie nicht ausgewählt haben, wird nichts gelesen. Der Zugriff auf Websites wird nur für die ausgewählten Chats angefragt.
- So entfernen Sie alle Daten: Entfernen Sie die Erweiterung unter `chrome://extensions`.

> **Zur Übersetzung.** Diese Seite wurde von einem KI-Modell übersetzt und kann Fehler enthalten. Wenn Sie einen Fehler finden, schreiben Sie an epiai.lab@gmail.com oder [eröffnen Sie ein Issue auf GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) und geben Sie die Stelle an.
