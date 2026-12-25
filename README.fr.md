# Multi-LLM Chat Hub : interrogez ChatGPT, Claude, Gemini, Qwen et DeepSeek en une seule fois

[English](README.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Deutsch](README.de.md) · **Français** · [Türkçe](README.tr.md) · [Español](README.es.md)

[Confidentialité](PRIVACY.fr.md) · [Avertissement](DISCLAIMER.fr.md)

![Chrome extension](https://img.shields.io/badge/Chrome_extension-Manifest_V3-E8761F) ![Chrome](https://img.shields.io/badge/Chrome-116%2B-2d2d2d) ![Version](https://img.shields.io/badge/version-1.0.2-E8761F) [![License: MIT](https://img.shields.io/badge/license-MIT-2d2d2d)](LICENSE) ![No server](https://img.shields.io/badge/server-none-2d2d2d) ![Experiment](https://img.shields.io/badge/status-experiment-8a8a8a)

**Multi-LLM Chat Hub est une extension Chrome gratuite et open source pour comparer plusieurs chats d'IA (LLM).** Dans Chrome, l'extension apparaît sous son premier nom, **Episode Hub**. Vous écrivez une question dans un chat (le leader) et vous appuyez sur **Ask all**. L'extension envoie la même question aux autres chats (les followers), recueille leurs réponses et les transmet au leader. Le leader rédige la synthèse finale.

Elle fonctionne dans le navigateur, avec les sites de chat où vous êtes déjà connecté. Elle n'a pas besoin de clés API et n'a pas de serveur. Sa seule requête réseau propre est une vérification quotidienne des mises à jour sur GitHub, que vous pouvez désactiver.

*Keywords: multi-LLM chat, ask several AI chats at once, compare ChatGPT Claude Gemini Qwen DeepSeek answers, AI answer comparison, LLM comparison, multi-chat, Chrome side panel extension, Manifest V3, no API key, privacy.*

**À quoi elle sert.** Une question est envoyée à plusieurs chats : ChatGPT, Claude, Gemini, Qwen, DeepSeek, Muse ou un site de chat que vous ajoutez. Vous voyez chaque réponse dans un seul panneau. Le chat leader rédige une synthèse de toutes les réponses, ce qui vous permet de comparer les modèles sans copier de texte d'un onglet à l'autre.

**Avertissement.** Ce projet est une expérience. Il est fourni à titre d'information et pour un usage personnel et non commercial, à vos propres risques et sous votre propre responsabilité. Certains services de chat (ChatGPT, Claude, Gemini, Qwen) interdisent dans leurs conditions l'envoi automatisé de messages, et votre compte peut être limité. L'extension ne garantit aucun résultat, et les réponses des chats peuvent être fausses. Voir [DISCLAIMER.md](DISCLAIMER.fr.md).

## Nouveautés de la version 1.0.2

<img src="docs/img/whats-new-1.0.2.png" width="360" alt="Panneau Episode Hub 1.0.2 : la liste des langues ouverte, avec sept langues">

| Nouveauté | Ce que cela fait |
|---|---|
| **Sept langues d'interface** | Le panneau, le bouton sur la page du chat et le nom du groupe d'onglets sont disponibles en : English, Русский, Українська, Deutsch, Français, Türkçe, Español. |
| **Une seule liste de langues** | Une liste en haut du panneau remplace les boutons EN / RU. Le choix est enregistré. |
| **Langue du navigateur au premier lancement** | Au premier lancement, l'extension utilise la langue du navigateur. Si elle n'est pas dans la liste, elle utilise l'anglais. |
| **Demandes aux chats dans votre langue** | L'instruction du chat principal, la tâche du juge, les 13 rôles et les demandes de longueur de réponse, de langage simple et de style naturel sont envoyés aux chats dans la langue choisie. |

L'image montre la liste des langues dans le panneau.

## Nouveautés de la version 1.0.1

<img src="docs/img/whats-new-1.0.1.png" width="360" alt="Panneau Episode Hub 1.0.1 : avis de mise à jour en haut, interrupteur Human style, interrupteur Check for updates dans Settings">

| Nouveau | Ce que cela fait |
|---|---|
| Interrupteur **Human style** | Demande à chaque chat de répondre dans un langage naturel, proche de l'oral : pas de formules toutes faites, moins de listes. Désactive Plain language. Ne modifie que la requête. |
| **Vérification des mises à jour** | Une fois par jour, l'extension demande à GitHub le numéro de la dernière version. Si une version plus récente existe, une ligne avec un lien apparaît en haut du panneau. Rien n'est téléchargé ni installé. Vous pouvez la désactiver dans Settings. |
| **Infobulles** | Chaque bouton, interrupteur et champ du panneau a une courte aide. |
| **Liens de connexion** | Sur l'écran de configuration, chaque chat a un lien qui ouvre son site, pour que vous puissiez d'abord vous connecter. |
| **Prompts prêts à l'emploi** | Le guide et Settings indiquent que les prompts intégrés peuvent être remplacés par les vôtres. |

L'image montre un exemple d'avis de mise à jour.

## Chats pris en charge

| Chat | Site |
|---|---|
| ChatGPT | chatgpt.com |
| Claude | claude.ai |
| Gemini | gemini.google.com |
| Qwen | chat.qwen.ai |
| DeepSeek | chat.deepseek.com |
| Muse | muse.ai |
| Le vôtre | tout site de chat que vous ajoutez par son adresse dans le panneau |

Chrome 116 ou plus récent, sur ordinateur (pas sur Android).

## Installation
L'extension n'est pas dans le Chrome Web Store. Installez-la à la main. Cela prend environ deux minutes et ne demande aucun compte.

**Il vous faut :** Chrome 116 ou plus récent sur ordinateur (Windows, macOS ou Linux). Les autres navigateurs Chromium (Edge, Brave) fonctionnent généralement aussi.

### Étape 1. Télécharger et décompresser
Ouvrez la [page Releases](../../releases/latest) et téléchargez `episode-hub-1.0.2.zip`. Décompressez-le dans un dossier que vous ne supprimerez pas (par exemple `Documents/episode-hub`). Chrome lit l'extension depuis ce dossier à chaque démarrage.

### Étape 2. Ouvrir la page des extensions
Saisissez `chrome://extensions` dans la barre d'adresse et appuyez sur Entrée.

![La page Extensions](docs/img/install-1-extensions.png)

### Étape 3. Activer le mode développeur
Utilisez l'interrupteur en haut à droite. Le bouton **Load unpacked** apparaît.

![Le mode développeur est activé](docs/img/install-2-developer-mode.png)

### Étape 4. Charger le dossier
Appuyez sur **Load unpacked** et choisissez le dossier décompressé : celui qui contient `manifest.json`. Ne choisissez pas le fichier ZIP et ne choisissez pas un dossier qui se trouve à l'intérieur.

![Choisir le dossier contenant manifest.json](docs/img/install-3-choose-folder.png)

Episode Hub apparaît dans la liste.

![Episode Hub est installé](docs/img/install-4-loaded.png)

### Étape 5. L'ouvrir
Cliquez sur l'icône Episode Hub à côté de la barre d'adresse. Si vous ne la voyez pas, appuyez sur l'icône en forme de puzzle et épinglez Episode Hub. Le panneau latéral s'ouvre.

![Le panneau Episode Hub](docs/img/install-5-panel.png)

**Mise à jour :** téléchargez le nouveau ZIP, décompressez-le par-dessus l'ancien dossier, ouvrez `chrome://extensions` et appuyez sur la flèche de rechargement de la carte Episode Hub. Chrome ne met pas à jour de lui-même une extension installée à la main ; le panneau vous indique quand une nouvelle version est disponible (voir [Vérification des mises à jour](#vérification-des-mises-à-jour)).

**Suppression :** appuyez sur **Remove** sur la carte Episode Hub dans `chrome://extensions`. Cela efface aussi toutes ses données.

**Problèmes.** Si Chrome affiche "Manifest file is missing", vous avez choisi le mauvais dossier : choisissez celui qui contient `manifest.json`. Si l'extension est désactivée après un redémarrage, vérifiez que le dossier n'a pas été déplacé ni supprimé.

Autre possibilité : téléchargez le dépôt (Code → Download ZIP) et, à l'étape 5, chargez son dossier `extension`.

## Premier démarrage
1. Cliquez sur l'icône Episode Hub. Un panneau latéral s'ouvre.
2. Cochez les chats souhaités et choisissez le leader.
3. Appuyez sur **Start** et autorisez l'accès aux sites.
4. Si un chat affiche "Sign-in needed", appuyez sur **Open** et connectez-vous.

## Utilisation
1. Écrivez votre question dans le champ de saisie du leader.
2. Appuyez sur **Ask all**, au-dessus du champ de saisie.
3. Faites autre chose : l'extension ne change pas d'onglet.
4. Lisez la synthèse dans le chat leader. Les réponses des followers s'affichent dans le panneau.

Appuyez sur le même bouton pour préciser la question : les followers poursuivent les mêmes conversations.

## Fonctions
- **Continue ou New chat.** Les followers suivent la conversation du leader, ou chaque question va à des chats vierges.
- **New topic** ouvre des chats vierges partout. **Pass context** envoie aux followers les dernières réponses du leader.
- **Format fixe de la synthèse :** Conclusion, Who answered what (tableau avec ✅ ⚠️ ❌), Disagreements, Summary. Modes : Short, Extended, Expert.
- **Judge.** Le leader ne fusionne pas les réponses, il statue sur elles. Les réponses arrivent sous des lettres, sans noms de modèles.
- **Role.** 13 rôles prêts à l'emploi ou le vôtre. Tous les chats répondent dans ce rôle.
- **Plain language.** Demande à tous les chats d'écrire des phrases courtes et simples.
- **Human style.** Demande à tous les chats de répondre dans un langage naturel, proche de l'oral : pas de formules toutes faites, moins de listes. L'activer désactive Plain language. Cela ne modifie que la requête ; cela ne change pas qui a écrit le texte.
- Boutons **Open all chats / Close all windows**. Les onglets épinglés restent ouverts.
- Interface en **sept langues** : English, Русский, Українська, Deutsch, Français, Türkçe, Español. Une liste dans le panneau permet de choisir la langue. Au premier lancement, l’extension utilise la langue du navigateur ; si elle n’est pas dans la liste, elle utilise l’anglais.
- Les prompts prêts à l'emploi (l'instruction du leader, le texte du judge, 13 rôles) sont déjà remplis. Vous pouvez remplacer l'instruction dans les réglages, ou décrire votre propre rôle.
- Les **infobulles** à côté des commandes et des réglages expliquent à quoi sert chacun d'eux.
- **Liens de connexion.** Sous chaque chat, sur l'écran de configuration, un lien ouvre le site du chat dans un nouvel onglet, pour que vous puissiez vous connecter si vous n'avez pas encore de compte.

## Vérification des mises à jour
Chrome ne met pas à jour une extension que vous avez installée à la main. C'est pourquoi le panneau vous indique quand une version plus récente existe.

- Une fois par jour, l'extension demande à l'API GitHub le numéro de la dernière version et le compare à la version installée.
- Si la version est plus récente, une ligne apparaît en haut du panneau : **Update available: X.Y.Z**, un lien vers la page de la version et une courte indication pour la mise à jour.
- L'extension ne télécharge ni n'exécute rien. Vous la mettez à jour vous-même, comme décrit dans [Installation](#installation).
- La requête ne contient aucun cookie ni aucune donnée sur vous ou vos chats. GitHub voit votre adresse IP, comme pour toute requête web.
- Pour la désactiver, ouvrez **Settings** dans le panneau et désactivez **Check for updates**. Plus aucune requête n'est alors envoyée.

## Autorisations
| Autorisation | Pourquoi |
|---|---|
| `storage` | Les réglages, un compteur de questions et les liens vers les onglets restent dans votre navigateur. |
| `tabs`, `tabGroups` | Ouvrir les onglets des chats et regrouper les followers dans un seul groupe. |
| `scripting` | Ajouter le bouton **Ask all** à une page de chat et lire la réponse. |
| `sidePanel` | Afficher le panneau à droite. |
| `alarms` | Garder le processus d'arrière-plan actif pendant un tour, et lancer la vérification quotidienne des mises à jour. |
| `api.github.com` | Demander à GitHub le numéro de la dernière version (vérification des mises à jour, désactivable). |
| Accès aux sites (demandé au démarrage) | Uniquement les sites des chats que vous avez cochés. |

## Confidentialité et sécurité
- L'extension n'a pas de serveur et n'envoie rien à son auteur. Sa seule requête réseau propre est la vérification des mises à jour : une fois par jour, si l'interrupteur est activé, elle demande à GitHub le numéro de la dernière version. Aucune donnée d'utilisateur n'est envoyée ; GitHub voit votre adresse IP, comme pour toute requête web. Voir [PRIVACY.md](PRIVACY.fr.md).
- Le chat leader reçoit les réponses des autres chats, et chaque follower reçoit votre question et la synthèse précédente. N'écrivez rien que vous ne voulez pas montrer à tous les sites sélectionnés.
- Seul le texte est transmis. Les fichiers et les images ne sont pas envoyés.
- Une vérification "Je ne suis pas un robot" doit être réussie par vous. L'extension ne la contourne pas.

## Si quelque chose ne fonctionne pas
- **"Input box not found" ou "Answer not found".** Posez une question quelconque à ce chat à la main, puis appuyez sur **Show with the mouse** dans le panneau et suivez les indications.
- **Un follower est très lent.** Choisissez "In parallel windows" dans les réglages : Chrome ralentit les onglets en arrière-plan.

## Tests
`tests/e2e.mjs` exécute 206 vérifications automatiques sur une page de chat simulée (`tests/mock.html`). Les tests n'utilisent ni les vrais sites de chat ni la vraie API GitHub.

## Licence
MIT. © 2026 Episode Lab. Site : https://episode-lab.github.io

> **À propos de la traduction.** Cette page a été traduite par un modèle d'IA et peut contenir des erreurs. Si vous remarquez une erreur, écrivez à epiai.lab@gmail.com ou [ouvrez un ticket sur GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) en indiquant l'endroit concerné.
