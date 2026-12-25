# Confidentialité

[English](PRIVACY.md) · [Русский](PRIVACY.ru.md) · [Українська](PRIVACY.uk.md) · [Deutsch](PRIVACY.de.md) · **Français** · [Türkçe](PRIVACY.tr.md) · [Español](PRIVACY.es.md)

- Multi-LLM Chat Hub (Episode Hub) n'a ni serveur, ni compte, ni outil d'analyse, ni publicité.
- L'extension ne fait qu'un seul type de requête réseau propre : la vérification des mises à jour. Pour le reste, elle fonctionne uniquement dans les pages de chat que vous avez ouvertes et où vous êtes connecté.
- **Vérification des mises à jour.** Quand l'interrupteur « Rechercher les mises à jour » est activé (réglage par défaut), l'extension demande à l'API GitHub (`api.github.com`) le numéro de la dernière version, au plus une fois par jour. La requête ne contient ni cookies ni données sur vous, vos chats ou vos réglages. GitHub voit votre adresse IP et la version de votre navigateur, comme pour toute requête web, et les traite selon sa propre politique de confidentialité. L'extension ne télécharge et n'exécute rien : elle affiche seulement un lien vers la page de la version. Désactivez l'interrupteur dans les paramètres du panneau, et aucune requête n'est faite.
- L'extension saisit votre question dans les sites de chat sélectionnés, comme si vous la saisissiez vous-même. Chaque site la traite selon sa propre politique de confidentialité.
- Stocké dans votre navigateur (`chrome.storage`) : les réglages, le nombre de questions réussies (pour la carte de soutien), les liens entre les onglets, le choix « Ne plus afficher », ainsi que l'heure et le résultat de la dernière vérification des mises à jour. Le tour en cours est conservé dans le stockage de session et effacé à la fermeture du navigateur.
- Rien n'est lu sur les sites que vous n'avez pas cochés. L'accès aux sites est demandé uniquement pour les chats cochés.
- Pour supprimer toutes les données : supprimez l'extension dans `chrome://extensions`.

> **À propos de la traduction.** Cette page a été traduite par un modèle d'IA et peut contenir des erreurs. Si vous remarquez une erreur, écrivez à epiai.lab@gmail.com ou [ouvrez un ticket sur GitHub](https://github.com/Episode-lab/Multi-LLM-Chat-Hub/issues) en indiquant l'endroit concerné.
