# Tether

[English](README.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · **Deutsch** · [日本語](README.ja.md) · [Français](README.fr.md)

<img src="assets/icon/icon-512.png" width="96" height="96" alt="">

**Dein Terminal, auf dem Smartphone.** Tether läuft auf deinem Mac, Windows-PC oder Linux-Computer. Deine Terminals laufen dort weiter, und der Browser deines Smartphones öffnet dieselben Sitzungen, mit Live-Ausgabe und Tastatur. Wenn ein Programm (y/n) fragt, ein langer Befehl fertig ist oder Claude Code oder Codex auf deine Antwort wartet, gibt Tether dir Bescheid und bietet die Antworten als Schaltflächen an.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/de-mac-term-dark-1440.webp">
    <img src="assets/shots/de-mac-term-light-1440.webp" width="600" alt="Tether auf dem Mac: Die Seitenleiste zeigt jedes Terminal und seinen Status; Claude Code ist mit einer Runde fertig und wartet auf eine Antwort.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/de-iphone-term-dark-589.webp">
    <img src="assets/shots/de-iphone-term-light-589.webp" width="173" alt="Ein Terminal auf dem iPhone: Ein Migrationsskript fragt (y/n), darunter die Schaltflächen y und n über der Tastenleiste.">
  </picture>
</p>

## Funktionen

- **Dieselben Terminals auf dem Smartphone.** Befehle laufen auf deinem Computer weiter. Auf dem Smartphone scrollst du durch die Ausgabe, tippst Befehle oder drückst ^C. Die Tastenleiste bietet ⌃ ⌥ Esc Tab und Pfeiltasten, und lange Prompts schreibst du in einem mehrzeiligen Editor.
- **Mitteilungen mit Antworten per Fingertipp.** (y/n)- und yes/no-Fragen, nummerierte Menüs, Passwortabfragen (die tippst du selbst), lange Befehle, die mit ihrem Exit-Code fertig werden, und Stichwörter deiner Wahl. Antworte über das Banner auf dem Computer, in Tether auf dem Smartphone, über Systemmitteilungen auf Mac und Windows oder auf dem Sperrbildschirm deines Smartphones.
- **Kennt KI-Programmierassistenten.** Bei Claude Code, Codex, Gemini, Aider, OpenCode und anderen zeigt Tether „Arbeitet“, „Wartet auf dich“ oder „Braucht Freigabe“. Auf dem Mac kannst du direkt in der Mitteilung antworten.
- **Übersicht und geteilte Ansicht.** Sieh alle Terminals als Live-Miniaturen oder zeige bis zu 9 nebeneinander in einem Fenster.
- **Übersteht Neustarts.** Nach einem Update oder Neustart kommt jedes Terminal mit Namen, Ordner und bisheriger Ausgabe zurück.
- **Funktioniert auch unterwegs.** Der Assistent „Fernzugriff“ in Tether richtet Tailscale, eine HTTPS-Adresse und Mitteilungen auf dem Sperrbildschirm ein, damit sich dein Smartphone von überall verbinden kann.
- **SSH-Hosts und Remote-Dateien.** Tether liest `~/.ssh/config` und erlaubt eigene Hosts (Sprunghosts, Mosh, Passwort merken, SSH-Schlüssel). Durchstöbere Remote-Dateien per SFTP direkt im SSH-Terminal oder übertrage in einem breiten Fenster zwischen lokaler und Remote-Spalte, mit neuen Namen statt Überschreiben; Portweiterleitung und Befehlsschnipsel sind ebenfalls dabei.
- **Dateifenster und andere Computer.** Durchstöbere, betrachte und lade Dateien von deinem Computer oder Smartphone hoch, auch ganze Ordner. Öffne außerdem Terminals und Dateien auf deinen anderen Computern – alles Ende-zu-Ende-verschlüsselt.

## Download

Wähle dein System auf der [Downloadseite](https://joyce1998.github.io/Tether/de/download.html):

- **Mac:** macOS 12 oder neuer, für Mac mit Apple Chip oder Intel-Prozessor.
- **Windows:** Windows 10 (Version 1903 oder neuer) oder Windows 11, für x64 und ARM64. Beta.
- **Linux:** 64 Bit; .deb für Ubuntu und Debian, AppImage für andere Distributionen; x64 und arm64. Beta.

Die Installationsprogramme gibt es auch unter [Releases](https://github.com/joyce1998/Tether/releases/latest) in diesem Repository. Nach der Installation sucht Tether selbst nach Updates. Auf dem Smartphone brauchst du keine App: Nimm Safari auf dem iPhone oder Chrome auf Android und lege Tether auf den Home-Bildschirm.

## Dokumentation

Die [Dokumentation](https://joyce1998.github.io/Tether/de/docs.html) erklärt die Installation, das Verbinden des Smartphones, den Fernzugriff, Mitteilungen und Antworten per Fingertipp, Tastaturkurzbefehle, Updates und häufige Fragen.

## Im Vergleich

- **Jedes Kommandozeilenprogramm, nicht nur Claude Code.** Shells, Builds, ssh, Datenbankmigrationen und alle KI-Assistenten, die im Terminal laufen.
- **Kein Konto und kein Relay-Server.** Dein Smartphone verbindet sich direkt mit deinem Computer, im WLAN oder über dein eigenes Tailscale-Netzwerk.
- **Mac, Windows und Linux.**
- **Keine App auf dem Smartphone.** Es ist eine Webseite, die dein Computer bereitstellt.

## Sicherheit

- Terminalinhalte sind Ende-zu-Ende-verschlüsselt (NaCl secretbox), mit einem neuen Sitzungsschlüssel für jede Verbindung und Schutz vor wiederholten Nachrichten.
- Gekoppelt wird per QR-Code oder mit einem 6-stelligen Code, der nur einmal gilt und nach 5 Minuten abläuft. Ein Schlüsselaustausch verhindert, dass jemand im selben Netzwerk den Code mitnimmt und offline errät.
- Du kannst den Zugriff jedes Geräts widerrufen, und ein einziger Schalter pausiert den Zugriff aller Smartphones.
- Kein Konto und keine Nutzungsdaten. Tether geht nur ins Internet, um bei GitHub nach Updates zu suchen. Diese sind mit Ed25519 signiert und werden vor der Installation anhand ihrer SHA-256 geprüft.
- In Netzwerken, denen du nicht vertraust, etwa in Hotels und Cafés, verbinde dich über Tailscale. Details findest du im [Abschnitt zur Sicherheit](https://joyce1998.github.io/Tether/de/docs.html#security) der Dokumentation.

---

Dieses Repository enthält die Website von Tether, [joyce1998.github.io/Tether](https://joyce1998.github.io/Tether/de/), und die Installationsprogramme aller Versionen.
