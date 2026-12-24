# Multi-LLM Chat Hub: ask ChatGPT, Claude, Gemini, Qwen and DeepSeek at once

**English** · [Русский](README.ru.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Türkçe](README.tr.md) · [Español](README.es.md)

[Privacy](PRIVACY.md) · [Disclaimer](DISCLAIMER.md)

![Chrome extension](https://img.shields.io/badge/Chrome_extension-Manifest_V3-E8761F) ![Chrome](https://img.shields.io/badge/Chrome-116%2B-2d2d2d) ![Version](https://img.shields.io/badge/version-1.0.2-E8761F) [![License: MIT](https://img.shields.io/badge/license-MIT-2d2d2d)](LICENSE) ![No server](https://img.shields.io/badge/server-none-2d2d2d) ![Experiment](https://img.shields.io/badge/status-experiment-8a8a8a)

**Multi-LLM Chat Hub is a free, open-source Chrome extension for comparing several AI chats (LLMs).** In Chrome the extension is shown under its first name, **Episode Hub**. You write a question in one chat (the leader) and press **Ask all**. The extension sends the same question to the other chats (the followers), collects their answers and passes them to the leader. The leader writes the final summary.

It works in the browser, with the chat sites you are already signed in to. It needs no API keys and has no server. Its only network request of its own is a daily update check on GitHub, which you can turn off.

*Keywords: multi-LLM chat, ask several AI chats at once, compare ChatGPT Claude Gemini Qwen DeepSeek answers, AI answer comparison, LLM comparison, multi-chat, Chrome side panel extension, Manifest V3, no API key, privacy.*

**Why use it.** One question goes to several chats: ChatGPT, Claude, Gemini, Qwen, DeepSeek, Muse or a chat site that you add. You see each answer in one panel. The leader chat writes one summary of all answers, so you can compare models without copying text between tabs.

**Disclaimer.** This project is an experiment. It is provided for information and for personal, non-commercial use, at your own risk and responsibility. Some chat services (ChatGPT, Claude, Gemini, Qwen) forbid automated sending of messages in their terms, and your account may be limited. The extension does not guarantee any result, and the chats' answers may be wrong. See [DISCLAIMER.md](DISCLAIMER.md).

## What is new in 1.0.2

<img src="docs/img/whats-new-1.0.2.png" width="360" alt="Episode Hub 1.0.2 panel: the open language list with seven languages">

| New | What it does |
|---|---|
| **Seven interface languages** | The panel, the button on the chat page and the tab group name are available in English, Русский, Українська, Deutsch, Français, Türkçe, Español. |
| **One language list** | One list at the top of the panel replaces the EN / RU buttons. The choice is saved. |
| **Browser language at first start** | At first start the extension uses the browser language. If it is not in the list, it uses English. |
| **Requests to chats in your language** | The lead instruction, the Judge task, the 13 roles and the answer-length, Plain language and Human style requests go to the chats in the selected language. |

The picture shows the language list in the panel.

## What is new in 1.0.1

<img src="docs/img/whats-new-1.0.1.png" width="360" alt="Episode Hub 1.0.1 panel: update notice at the top, Human style switch, Check for updates switch in Settings">

| New | What it does |
|---|---|
| **Human style** switch | Asks every chat to answer in natural, conversational language: no stock phrases, fewer lists. It turns Plain language off. It changes the request only. |
| **Update check** | Once a day the extension asks GitHub for the number of the latest release. If a newer one exists, a line with a link appears at the top of the panel. Nothing is downloaded or installed. You can turn it off in Settings. |
| **Tooltips** | Each button, switch and field in the panel has a short hint. |
| **Sign-in links** | On the setup screen each chat has a link that opens its site, so you can sign in first. |
| **Ready-made prompts** | The guide and Settings say that the built-in prompts can be replaced with your own. |

The picture shows an example of the update notice.

## Supported chats

| Chat | Site |
|---|---|
| ChatGPT | chatgpt.com |
| Claude | claude.ai |
| Gemini | gemini.google.com |
| Qwen | chat.qwen.ai |
| DeepSeek | chat.deepseek.com |
| Muse | muse.ai |
| Your own | any chat site that you add by its address in the panel |

Chrome 116 or newer, on a computer (not on Android).

## Install
The extension is not in the Chrome Web Store. Install it by hand. It takes about two minutes and needs no account.

**You need:** Chrome 116 or newer on a computer (Windows, macOS or Linux). Other Chromium browsers (Edge, Brave) usually work too.

### Step 1. Download and unpack
Open the [Releases page](../../releases/latest) and download `episode-hub-1.0.2.zip`. Unpack it into a folder that you will not delete (for example `Documents/episode-hub`). Chrome reads the extension from this folder every time it starts.

### Step 2. Open the extensions page
Type `chrome://extensions` in the address bar and press Enter.

![The Extensions page](docs/img/install-1-extensions.png)

### Step 3. Turn on Developer mode
Use the switch at the top right. The button **Load unpacked** appears.

![Developer mode is on](docs/img/install-2-developer-mode.png)

### Step 4. Load the folder
Press **Load unpacked** and choose the unpacked folder: the one that contains `manifest.json`. Do not choose the ZIP file and do not choose a folder inside it.

![Choose the folder with manifest.json](docs/img/install-3-choose-folder.png)

Episode Hub appears in the list.

![Episode Hub is installed](docs/img/install-4-loaded.png)

### Step 5. Open it
Click the Episode Hub icon next to the address bar. If you do not see it, press the puzzle icon and pin Episode Hub. The side panel opens.

![The Episode Hub panel](docs/img/install-5-panel.png)

**Update:** download the new ZIP, unpack it over the old folder, open `chrome://extensions` and press the reload arrow on the Episode Hub card. Chrome does not update a hand-installed extension by itself; the panel tells you when a new release is out (see [Update check](#update-check)).

**Remove:** press **Remove** on the Episode Hub card in `chrome://extensions`. This also erases all its data.

**Problems.** If Chrome says "Manifest file is missing", you chose the wrong folder: pick the one that contains `manifest.json`. If the extension is switched off after a restart, check that the folder was not moved or deleted.

Alternative: download the repository (Code → Download ZIP) and load its `extension` folder in step 5.

## First start
1. Click the Episode Hub icon. A side panel opens.
2. Tick the chats you want and choose the leader.
3. Press **Start** and allow access to the sites.
4. If a chat says "Sign-in needed", press **Open** and sign in.

## How to use
1. Write your question in the leader's input box.
2. Press **Ask all** above the input box.
3. Do something else: the extension does not switch tabs.
4. Read the summary in the leader chat. The followers' answers are shown in the panel.

Press the same button to refine the question: the followers continue the same conversations.

## Features
- **Continue or New chat.** Followers follow the leader's conversation, or every question goes to clean chats.
- **New topic** opens clean chats everywhere. **Pass context** sends the leader's last answers to the followers.
- **Fixed summary format:** Conclusion, Who answered what (table with ✅ ⚠️ ❌), Disagreements, Summary. Modes: Short, Extended, Expert.
- **Judge.** The leader does not merge answers but rules on them. Answers arrive under letters, without model names.
- **Role.** 13 ready roles or your own. All chats answer in that role.
- **Plain language.** Asks all chats to write short, simple sentences.
- **Human style.** Asks all chats to answer in natural, conversational language: no stock phrases, fewer lists. Turning it on turns Plain language off. It changes the request only; it does not change who wrote the text.
- **Open all chats / Close all windows** buttons. Pinned tabs stay open.
- Interface in **seven languages**: English, Русский, Українська, Deutsch, Français, Türkçe, Español. One list in the panel selects the language. At first start the extension uses the browser language; if it is not in the list, it uses English.
- Ready-made prompts (the lead instruction, the judge text, 13 roles) are already filled in. You can replace the instruction in the settings, or describe your own role.
- **Tooltips** next to the controls and settings explain what each one does.
- **Sign-in links.** Under each chat on the setup screen there is a link that opens the chat site in a new tab, so you can sign in if you have no account yet.

## Update check
Chrome does not update an extension that you installed by hand. So the panel tells you when a newer release exists.

- Once a day the extension asks the GitHub API for the number of the latest release and compares it with the installed version.
- If the release is newer, a line appears at the top of the panel: **Update available: X.Y.Z**, a link to the release page and a short hint on how to update.
- The extension downloads and runs nothing. You update it yourself, as described in [Install](#install).
- The request carries no cookies and no data about you or your chats. GitHub sees your IP address, as with any web request.
- To turn it off, open **Settings** in the panel and switch off **Check for updates**. Then no request is made.

## Permissions
| Permission | Why |
|---|---|
| `storage` | Settings, a question counter and tab links stay in your browser. |
| `tabs`, `tabGroups` | Open the chat tabs and put the followers in one group. |
| `scripting` | Add the **Ask all** button to a chat page and read the answer. |
| `sidePanel` | Show the panel on the right. |
| `alarms` | Keep the background worker awake while a round is running, and run the daily update check. |
| `api.github.com` | Ask GitHub for the number of the latest release (update check, can be turned off). |
| Site access (asked at start) | Only the sites of the chats you ticked. |

## Privacy and safety
- The extension has no server and sends nothing to its author. Its only network request of its own is the update check: once a day, if the switch is on, it asks GitHub for the latest release number. No user data is sent; GitHub sees your IP address, as with any web request. See [PRIVACY.md](PRIVACY.md).
- The leader chat receives the other chats' answers, and every follower receives your question and the previous summary. Do not write anything you do not want to show to all the selected sites.
- Only text is passed on. Files and pictures are not sent.
- A "I am not a robot" check must be passed by you. The extension does not bypass it.

## If something does not work
- **"Input box not found" or "Answer not found".** Ask that chat any question by hand, then press **Show with the mouse** in the panel and follow the hints.
- **A follower is very slow.** Choose "In parallel windows" in the settings: Chrome slows down background tabs.

## Tests
`tests/e2e.mjs` runs 206 automated checks against a mock chat page (`tests/mock.html`). The tests do not use the real chat sites or the real GitHub API.

## Licence
MIT. © 2026 Episode Lab. Site: https://episode-lab.github.io
