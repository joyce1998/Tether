# Tether

[English](README.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · **Français**

<img src="assets/icon/icon-512.png" width="96" height="96" alt="">

**Votre terminal, sur votre téléphone.** Tether s’installe sur votre Mac, votre PC Windows ou votre ordinateur Linux. Vos terminaux continuent d’y tourner, et le navigateur de votre téléphone ouvre les mêmes sessions, avec la sortie en direct et un clavier. Quand un programme demande (y/n), qu’une longue commande se termine, ou que Claude Code ou Codex attend votre réponse, Tether vous prévient et transforme les réponses en boutons.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/fr-mac-term-dark-1440.webp">
    <img src="assets/shots/fr-mac-term-light-1440.webp" width="600" alt="Tether sur Mac : la barre latérale liste chaque terminal et son état ; Claude Code a terminé un tour et attend une réponse.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/fr-iphone-term-dark-589.webp">
    <img src="assets/shots/fr-iphone-term-light-589.webp" width="173" alt="Un terminal sur iPhone : un script de migration demande (y/n), avec les boutons y et n au-dessus de la barre de raccourcis.">
  </picture>
</p>

## Fonctionnalités

- **Les mêmes terminaux sur votre téléphone.** Les commandes continuent de s’exécuter sur votre ordinateur. Sur le téléphone, vous faites défiler la sortie, tapez des commandes ou appuyez sur ^C. Une barre de raccourcis propose ⌃ ⌥ Esc Tab et les flèches, et les longs prompts s’écrivent dans un éditeur multiligne.
- **Des alertes avec réponse en un geste.** Questions (y/n) et yes/no, menus numérotés, demandes de mot de passe (que vous saisissez vous-même), fin des longues commandes avec leur code de sortie, et mots-clés de votre choix. Répondez depuis la bannière sur votre ordinateur, dans Tether sur votre téléphone, depuis les notifications sur Mac et Windows, ou depuis l’écran verrouillé de votre téléphone.
- **Reconnaît les assistants de programmation IA.** Pour Claude Code, Codex, Gemini, Aider, OpenCode et d’autres, Tether indique s’ils travaillent, s’ils attendent votre réponse ou s’ils demandent une autorisation. Sur Mac, vous pouvez répondre directement dans la notification.
- **Vue d’ensemble et écran partagé.** Voyez tous les terminaux en miniatures en direct, ou affichez-en jusqu’à 9 côte à côte dans une même fenêtre.
- **Résiste aux redémarrages.** Après une mise à jour ou un redémarrage, chaque terminal revient avec son nom, son dossier et sa sortie précédente.
- **Fonctionne hors de chez vous.** Le guide « Accès à distance » de Tether configure Tailscale, une adresse HTTPS et les notifications sur l’écran verrouillé, pour que votre téléphone puisse se connecter de n’importe où.
- **Hôtes SSH et fichiers distants.** Tether lit `~/.ssh/config` et permet d’ajouter des hôtes à la main (hôtes relais, Mosh, mémorisation du mot de passe, clés SSH). Parcourez les fichiers distants en SFTP depuis un terminal SSH ou transférez entre colonnes locale et distante sur une large fenêtre, avec un nouveau nom plutôt qu’un écrasement ; redirections de ports et extraits de commandes sont aussi inclus.
- **Panneau de fichiers et autres ordinateurs.** Parcourez, prévisualisez et téléversez des fichiers depuis votre ordinateur ou votre téléphone, dossiers entiers compris. Ouvrez aussi les terminaux et fichiers de vos autres ordinateurs, le tout chiffré de bout en bout.

## Téléchargement

Choisissez votre système sur la [page de téléchargement](https://joyce1998.github.io/Tether/fr/download.html) :

- **Mac :** macOS 12 ou version ultérieure, pour Mac avec puce Apple ou processeur Intel.
- **Windows :** Windows 10 (version 1903 ou ultérieure) ou Windows 11, pour x64 et ARM64. Bêta.
- **Linux :** 64 bits ; .deb pour Ubuntu et Debian, AppImage pour les autres distributions ; x64 et arm64. Bêta.

Les programmes d’installation se trouvent aussi dans les [Releases](https://github.com/joyce1998/Tether/releases/latest) de ce dépôt. Une fois installé, Tether recherche lui-même les mises à jour. Votre téléphone n’a besoin d’aucune app : utilisez Safari sur iPhone ou Chrome sur Android, et ajoutez Tether à l’écran d’accueil.

## Documentation

La [documentation](https://joyce1998.github.io/Tether/fr/docs.html) couvre l’installation, la connexion du téléphone, l’accès à distance, les alertes et les réponses en un geste, les raccourcis clavier, les mises à jour et les questions fréquentes.

## Ce qui distingue Tether

- **N’importe quel programme en ligne de commande, pas seulement Claude Code.** Shells, compilations, ssh, migrations de bases de données, et tous les assistants IA qui tournent dans un terminal.
- **Ni compte ni serveur relais.** Votre téléphone se connecte directement à votre ordinateur, sur votre Wi-Fi ou via votre propre réseau Tailscale.
- **Mac, Windows et Linux.**
- **Aucune app sur le téléphone.** C’est une page web servie par votre ordinateur.

## Sécurité

- Le contenu des terminaux est chiffré de bout en bout (NaCl secretbox), avec une nouvelle clé de session à chaque connexion et une protection contre les messages rejoués.
- Le jumelage se fait avec un code QR ou un code à 6 chiffres, valable une seule fois et pendant 5 minutes. Un échange de clés empêche une personne sur le même réseau d’emporter le code pour le deviner hors ligne.
- Vous pouvez révoquer n’importe quel appareil, et l’interrupteur « Autoriser l’accès mobile » suspend d’un coup l’accès de tous les téléphones.
- Ni compte ni données d’utilisation. Tether ne se connecte à Internet que pour chercher des mises à jour sur GitHub ; elles sont signées avec Ed25519 et vérifiées grâce à leur SHA-256 avant l’installation.
- Sur les réseaux auxquels vous ne faites pas confiance, comme dans les hôtels et les cafés, connectez-vous via Tailscale. Les détails se trouvent dans la [section Sécurité](https://joyce1998.github.io/Tether/fr/docs.html#security) de la documentation.

---

Ce dépôt héberge le site de Tether, [joyce1998.github.io/Tether](https://joyce1998.github.io/Tether/fr/), et les programmes d’installation de chaque version.
