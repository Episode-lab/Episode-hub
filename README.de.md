# Multi-LLM Chat Hub: ChatGPT, Claude, Gemini, Qwen und DeepSeek gleichzeitig fragen

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · **Deutsch** · [Français](README.fr.md) · [Türkçe](README.tr.md) · [Español](README.es.md)

[Datenschutz](PRIVACY.de.md) · [Haftungsausschluss](DISCLAIMER.de.md)

![Chrome extension](https://img.shields.io/badge/Chrome_extension-Manifest_V3-E8761F) ![Chrome](https://img.shields.io/badge/Chrome-116%2B-2d2d2d) ![Version](https://img.shields.io/badge/version-1.0.2-E8761F) [![License: MIT](https://img.shields.io/badge/license-MIT-2d2d2d)](LICENSE) ![No server](https://img.shields.io/badge/server-none-2d2d2d) ![Experiment](https://img.shields.io/badge/status-experiment-8a8a8a)

**Multi-LLM Chat Hub ist eine kostenlose Open-Source-Chrome-Erweiterung zum Vergleichen mehrerer KI-Chats (LLMs).** In Chrome wird die Erweiterung unter ihrem ersten Namen angezeigt: **Episode Hub**. Sie schreiben eine Frage in einen Chat (den Leader) und drücken **Ask all**. Die Erweiterung sendet dieselbe Frage an die anderen Chats (die Follower), sammelt deren Antworten und gibt sie an den Leader weiter. Der Leader schreibt die abschließende Zusammenfassung.

Sie arbeitet im Browser, mit den Chat-Seiten, bei denen Sie bereits angemeldet sind. Sie braucht keine API-Schlüssel und hat keinen Server. Ihre einzige eigene Netzwerkanfrage ist eine tägliche Update-Prüfung bei GitHub, die Sie abschalten können.

*Keywords: multi-LLM chat, ask several AI chats at once, compare ChatGPT Claude Gemini Qwen DeepSeek answers, AI answer comparison, LLM comparison, multi-chat, Chrome side panel extension, Manifest V3, no API key, privacy.*

**Wozu sie dient.** Eine Frage geht an mehrere Chats: ChatGPT, Claude, Gemini, Qwen, DeepSeek, Muse oder eine Chat-Seite, die Sie selbst hinzufügen. Sie sehen jede Antwort in einem Panel. Der Leader-Chat schreibt eine Zusammenfassung aller Antworten. So können Sie Modelle vergleichen, ohne Text zwischen Tabs zu kopieren.

**Haftungsausschluss.** Dieses Projekt ist ein Experiment. Es wird zur Information und zur persönlichen, nicht kommerziellen Nutzung bereitgestellt, auf eigenes Risiko und eigene Verantwortung. Einige Chat-Dienste (ChatGPT, Claude, Gemini, Qwen) verbieten in ihren Bedingungen das automatische Senden von Nachrichten, und Ihr Konto kann eingeschränkt werden. Die Erweiterung garantiert kein Ergebnis, und die Antworten der Chats können falsch sein. Siehe [DISCLAIMER.md](DISCLAIMER.de.md).

## Neu in 1.0.2

<img src="docs/img/whats-new-1.0.2.png" width="360" alt="Episode-Hub-1.0.2-Panel: die geöffnete Sprachliste mit sieben Sprachen">

| Neu | Was es tut |
|---|---|
| **Sieben Oberflächensprachen** | Das Panel, die Schaltfläche auf der Chatseite und der Name der Tabgruppe sind verfügbar in: English, Русский, Українська, Deutsch, Français, Türkçe, Español. |
| **Eine Sprachliste** | Eine Liste oben im Panel ersetzt die Schaltflächen EN / RU. Die Auswahl wird gespeichert. |
| **Browsersprache beim ersten Start** | Beim ersten Start verwendet die Erweiterung die Browsersprache. Steht sie nicht in der Liste, verwendet sie Englisch. |
| **Anfragen an die Chats in Ihrer Sprache** | Die Anweisung für den Hauptchat, die Aufgabe für den Richter, die 13 Rollen und die Bitten zu Antwortlänge, einfacher Sprache und natürlichem Stil gehen in der gewählten Sprache an die Chats. |

Das Bild zeigt die Sprachliste im Panel.

## Neu in 1.0.1

<img src="docs/img/whats-new-1.0.1.png" width="360" alt="Episode-Hub-1.0.1-Panel: Update-Hinweis oben, Schalter Human style, Schalter Check for updates in Settings">

| Neu | Was es tut |
|---|---|
| Schalter **Human style** | Bittet jeden Chat, in natürlicher, gesprochener Sprache zu antworten: keine Floskeln, weniger Listen. Schaltet Plain language aus. Ändert nur die Anfrage. |
| **Update-Prüfung** | Einmal am Tag fragt die Erweiterung GitHub nach der Nummer des neuesten Releases. Ist ein neueres vorhanden, erscheint oben im Panel eine Zeile mit einem Link. Es wird nichts heruntergeladen oder installiert. Sie können die Prüfung in Settings abschalten. |
| **Tooltips** | Jede Schaltfläche, jeder Schalter und jedes Feld im Panel hat einen kurzen Hinweis. |
| **Anmelde-Links** | Auf dem Einrichtungsbildschirm hat jeder Chat einen Link, der seine Seite öffnet, damit Sie sich zuerst anmelden können. |
| **Fertige Prompts** | Die Anleitung und Settings weisen darauf hin, dass die eingebauten Prompts durch eigene ersetzt werden können. |

Das Bild zeigt ein Beispiel für den Update-Hinweis.

## Unterstützte Chats

| Chat | Seite |
|---|---|
| ChatGPT | chatgpt.com |
| Claude | claude.ai |
| Gemini | gemini.google.com |
| Qwen | chat.qwen.ai |
| DeepSeek | chat.deepseek.com |
| Muse | muse.ai |
| Eigener Chat | jede Chat-Seite, die Sie im Panel über ihre Adresse hinzufügen |

Chrome 116 oder neuer, auf einem Computer (nicht auf Android).

## Installation
Die Erweiterung ist nicht im Chrome Web Store. Installieren Sie sie von Hand. Das dauert etwa zwei Minuten und braucht kein Konto.

**Sie benötigen:** Chrome 116 oder neuer auf einem Computer (Windows, macOS oder Linux). Andere Chromium-Browser (Edge, Brave) funktionieren meist ebenfalls.

### Schritt 1. Herunterladen und entpacken
Öffnen Sie die [Releases-Seite](../../releases/latest) und laden Sie `episode-hub-1.0.2.zip` herunter. Entpacken Sie die Datei in einen Ordner, den Sie nicht löschen werden (zum Beispiel `Documents/episode-hub`). Chrome liest die Erweiterung bei jedem Start aus diesem Ordner.

### Schritt 2. Die Erweiterungsseite öffnen
Geben Sie `chrome://extensions` in die Adressleiste ein und drücken Sie Enter.

![Die Seite Extensions](docs/img/install-1-extensions.png)

### Schritt 3. Entwicklermodus einschalten
Verwenden Sie den Schalter oben rechts. Die Schaltfläche **Load unpacked** erscheint.

![Der Entwicklermodus ist eingeschaltet](docs/img/install-2-developer-mode.png)

### Schritt 4. Den Ordner laden
Drücken Sie **Load unpacked** und wählen Sie den entpackten Ordner: den, der `manifest.json` enthält. Wählen Sie nicht die ZIP-Datei und nicht einen Ordner darin.

![Den Ordner mit manifest.json wählen](docs/img/install-3-choose-folder.png)

Episode Hub erscheint in der Liste.

![Episode Hub ist installiert](docs/img/install-4-loaded.png)

### Schritt 5. Öffnen
Klicken Sie auf das Episode-Hub-Symbol neben der Adressleiste. Wenn Sie es nicht sehen, drücken Sie das Puzzle-Symbol und heften Sie Episode Hub an. Die Seitenleiste öffnet sich.

![Das Episode-Hub-Panel](docs/img/install-5-panel.png)

**Aktualisieren:** Laden Sie die neue ZIP-Datei herunter, entpacken Sie sie über den alten Ordner, öffnen Sie `chrome://extensions` und drücken Sie auf der Episode-Hub-Karte den Pfeil zum Neuladen. Chrome aktualisiert eine von Hand installierte Erweiterung nicht von selbst; das Panel meldet, wenn ein neues Release erscheint (siehe [Update-Prüfung](#update-prüfung)).

**Entfernen:** Drücken Sie in `chrome://extensions` auf der Episode-Hub-Karte **Remove**. Dadurch werden auch alle Daten der Erweiterung gelöscht.

**Probleme.** Wenn Chrome "Manifest file is missing" meldet, haben Sie den falschen Ordner gewählt: Wählen Sie den, der `manifest.json` enthält. Wenn die Erweiterung nach einem Neustart ausgeschaltet ist, prüfen Sie, ob der Ordner verschoben oder gelöscht wurde.

Alternative: Laden Sie das Repository herunter (Code → Download ZIP) und laden Sie in Schritt 5 dessen Ordner `extension`.

## Erster Start
1. Klicken Sie auf das Episode-Hub-Symbol. Eine Seitenleiste öffnet sich.
2. Haken Sie die gewünschten Chats an und wählen Sie den Leader.
3. Drücken Sie **Start** und erlauben Sie den Zugriff auf die Seiten.
4. Wenn ein Chat "Sign-in needed" meldet, drücken Sie **Open** und melden Sie sich an.

## Verwendung
1. Schreiben Sie Ihre Frage in das Eingabefeld des Leaders.
2. Drücken Sie **Ask all** über dem Eingabefeld.
3. Tun Sie etwas anderes: Die Erweiterung wechselt die Tabs nicht.
4. Lesen Sie die Zusammenfassung im Leader-Chat. Die Antworten der Follower werden im Panel angezeigt.

Drücken Sie dieselbe Schaltfläche, um die Frage zu präzisieren: Die Follower setzen dieselben Unterhaltungen fort.

## Funktionen
- **Continue oder New chat.** Die Follower folgen der Unterhaltung des Leaders, oder jede Frage geht an leere Chats.
- **New topic** öffnet überall leere Chats. **Pass context** sendet die letzten Antworten des Leaders an die Follower.
- **Festes Format der Zusammenfassung:** Conclusion, Who answered what (Tabelle mit ✅ ⚠️ ❌), Disagreements, Summary. Modi: Short, Extended, Expert.
- **Judge.** Der Leader führt die Antworten nicht zusammen, sondern urteilt über sie. Die Antworten kommen unter Buchstaben, ohne Modellnamen.
- **Role.** 13 fertige Rollen oder Ihre eigene. Alle Chats antworten in dieser Rolle.
- **Plain language.** Bittet alle Chats, kurze, einfache Sätze zu schreiben.
- **Human style.** Bittet alle Chats, in natürlicher, gesprochener Sprache zu antworten: keine Floskeln, weniger Listen. Das Einschalten schaltet Plain language aus. Es ändert nur die Anfrage; es ändert nicht, wer den Text geschrieben hat.
- Schaltflächen **Open all chats / Close all windows**. Angeheftete Tabs bleiben geöffnet.
- Oberfläche in **sieben Sprachen**: English, Русский, Українська, Deutsch, Français, Türkçe, Español. Die Sprache wählen Sie in einer Liste im Panel. Beim ersten Start verwendet die Erweiterung die Browsersprache; steht sie nicht in der Liste, verwendet sie Englisch.
- Fertige Prompts (die Leader-Anweisung, der Judge-Text, 13 Rollen) sind bereits ausgefüllt. Sie können die Anweisung in den Einstellungen ersetzen oder Ihre eigene Rolle beschreiben.
- **Tooltips** neben den Bedienelementen und Einstellungen erklären, was jedes davon tut.
- **Anmelde-Links.** Unter jedem Chat auf dem Einrichtungsbildschirm gibt es einen Link, der die Chat-Seite in einem neuen Tab öffnet, damit Sie sich anmelden können, falls Sie noch kein Konto haben.

## Update-Prüfung
Chrome aktualisiert keine Erweiterung, die Sie von Hand installiert haben. Deshalb meldet das Panel, wenn ein neueres Release vorhanden ist.

- Einmal am Tag fragt die Erweiterung die GitHub-API nach der Nummer des neuesten Releases und vergleicht sie mit der installierten Version.
- Ist das Release neuer, erscheint oben im Panel eine Zeile: **Update available: X.Y.Z**, ein Link zur Release-Seite und ein kurzer Hinweis zum Aktualisieren.
- Die Erweiterung lädt nichts herunter und führt nichts aus. Sie aktualisieren sie selbst, wie unter [Installation](#installation) beschrieben.
- Die Anfrage enthält keine Cookies und keine Daten über Sie oder Ihre Chats. GitHub sieht Ihre IP-Adresse, wie bei jeder Webanfrage.
- Zum Abschalten öffnen Sie **Settings** im Panel und schalten **Check for updates** aus. Dann wird keine Anfrage gesendet.

## Berechtigungen
| Berechtigung | Wozu |
|---|---|
| `storage` | Einstellungen, ein Fragenzähler und Tab-Verknüpfungen bleiben in Ihrem Browser. |
| `tabs`, `tabGroups` | Die Chat-Tabs öffnen und die Follower in einer Gruppe zusammenfassen. |
| `scripting` | Die Schaltfläche **Ask all** auf einer Chat-Seite hinzufügen und die Antwort lesen. |
| `sidePanel` | Das Panel rechts anzeigen. |
| `alarms` | Den Hintergrundprozess wach halten, solange eine Runde läuft, und die tägliche Update-Prüfung ausführen. |
| `api.github.com` | GitHub nach der Nummer des neuesten Releases fragen (Update-Prüfung, abschaltbar). |
| Zugriff auf Seiten (wird beim Start abgefragt) | Nur die Seiten der Chats, die Sie angehakt haben. |

## Datenschutz und Sicherheit
- Die Erweiterung hat keinen Server und sendet nichts an ihren Autor. Ihre einzige eigene Netzwerkanfrage ist die Update-Prüfung: Einmal am Tag, wenn der Schalter eingeschaltet ist, fragt sie GitHub nach der Nummer des neuesten Releases. Es werden keine Nutzerdaten gesendet; GitHub sieht Ihre IP-Adresse, wie bei jeder Webanfrage. Siehe [PRIVACY.md](PRIVACY.de.md).
- Der Leader-Chat erhält die Antworten der anderen Chats, und jeder Follower erhält Ihre Frage und die vorherige Zusammenfassung. Schreiben Sie nichts, was Sie nicht allen ausgewählten Seiten zeigen möchten.
- Es wird nur Text weitergegeben. Dateien und Bilder werden nicht gesendet.
- Eine Prüfung "Ich bin kein Roboter" müssen Sie selbst bestehen. Die Erweiterung umgeht sie nicht.

## Wenn etwas nicht funktioniert
- **"Input box not found" oder "Answer not found".** Stellen Sie diesem Chat von Hand eine beliebige Frage, drücken Sie dann im Panel **Show with the mouse** und folgen Sie den Hinweisen.
- **Ein Follower ist sehr langsam.** Wählen Sie in den Einstellungen "In parallel windows": Chrome bremst Hintergrund-Tabs.

## Tests
`tests/e2e.mjs` führt 206 automatische Prüfungen gegen eine Mock-Chat-Seite (`tests/mock.html`) aus. Die Tests verwenden weder die echten Chat-Seiten noch die echte GitHub-API.

## Lizenz
MIT. © 2026 Episode Lab. Website: https://episode-lab.github.io

> **Zur Übersetzung.** Diese Seite wurde von einem KI-Modell übersetzt und kann Fehler enthalten. Wenn Sie einen Fehler finden, schreiben Sie an epiai.lab@gmail.com oder [eröffnen Sie ein Issue auf GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) und geben Sie die Stelle an.
