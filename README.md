# Tether

**English** · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [Français](README.fr.md)

<img src="assets/icon/icon-512.png" width="96" height="96" alt="">

**Your terminal, on your phone.** Tether runs on your Mac, Windows, or Linux computer. Your terminals keep running there, and your phone’s browser opens the same sessions, with live output and a keyboard. When a program asks (y/n), a long command finishes, or Claude Code or Codex is waiting for your reply, Tether lets you know and turns the answers into buttons.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/en-mac-term-dark-1440.webp">
    <img src="assets/shots/en-mac-term-light-1440.webp" width="600" alt="Tether on a Mac: the sidebar lists each terminal and its status; Claude Code has finished a turn and is waiting for a reply.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/en-iphone-term-dark-589.webp">
    <img src="assets/shots/en-iphone-term-light-589.webp" width="173" alt="A terminal on iPhone: a migration script asks (y/n), with y and n buttons above the shortcut bar.">
  </picture>
</p>

## Features

- **The same terminals on your phone.** Commands keep running on your computer. On your phone you scroll the output, type commands, or press ^C. A shortcut bar has ⌃ ⌥ Esc Tab and arrow keys, and long prompts go in a multi-line editor.
- **Alerts with one-tap answers.** (y/n) and yes/no prompts, numbered menus, password prompts (you type those yourself), long commands finishing with their exit code, and keywords you choose. Answer from the banner on your computer, inside Tether on your phone, from Mac and Windows notifications, or from your phone’s Lock Screen.
- **Knows AI coding assistants.** Claude Code, Codex, Gemini, Aider, OpenCode, and others show as Working, Waiting for you, or Needs approval. On a Mac, you can type a reply right in the notification.
- **Overview and split view.** See every terminal as a live thumbnail, or show up to 9 side by side in one window.
- **Survives restarts.** After an update or a reboot, every terminal comes back with its name, folder, and earlier output.
- **Works away from home.** The Remote Access guide in Tether sets up Tailscale, an HTTPS address, and Lock Screen notifications, so your phone can connect from anywhere.
- **SSH hosts and remote files.** Tether reads `~/.ssh/config` and lets you add hosts by hand (jump hosts, Mosh, Remember password, SSH keys). Browse remote files over SFTP right from an SSH terminal, or transfer between local and remote panes side by side on a wide window, with new names instead of overwriting; port forwarding and snippets are built in too.
- **File panel and other computers.** Browse, preview, and upload files from your computer or phone, including whole folders. Open terminals and files on your other computers too, all end-to-end encrypted.

## Download

Choose your system on the [download page](https://joyce1998.github.io/Tether/en/download.html):

- **Mac:** macOS 12 or later, for Apple silicon and Intel.
- **Windows:** Windows 10 (version 1903 or later) or Windows 11, for x64 and ARM64. Beta.
- **Linux:** 64-bit; .deb for Ubuntu and Debian, AppImage for other distributions; x64 and arm64. Beta.

The installers are also on this repository’s [Releases](https://github.com/joyce1998/Tether/releases/latest) page. Once installed, Tether checks for updates itself. Your phone needs no app: use Safari on iPhone or Chrome on Android, and add Tether to your Home Screen.

## Documentation

The [documentation](https://joyce1998.github.io/Tether/en/docs.html) covers installation, connecting your phone, remote access, alerts and one-tap answers, keyboard shortcuts, updates, and common questions.

## How it compares

- **Any command-line program, not only Claude Code.** Shells, builds, ssh, database migrations, and every AI assistant that runs in a terminal.
- **No account and no relay server.** Your phone connects straight to your computer, on your Wi-Fi or over your own Tailscale network.
- **Mac, Windows, and Linux.**
- **The phone needs no app.** It’s a web page served by your computer.

## Security

- Terminal contents are end-to-end encrypted (NaCl secretbox), with a new session key for every connection and protection against replayed messages.
- Pairing uses a QR code or a 6-digit code that works once and expires after 5 minutes. A key exchange keeps someone on the same network from taking the code away to guess it offline.
- You can revoke any device, and one switch pauses phone access for all of them.
- No account and no usage data. Tether connects to the internet only to check GitHub for updates, which are signed with Ed25519 and checked against their SHA-256 before they’re installed.
- On networks you don’t trust, such as in hotels and cafés, connect over Tailscale. Details are in the [security section](https://joyce1998.github.io/Tether/en/docs.html#security) of the docs.

---

This repository hosts Tether’s website, [joyce1998.github.io/Tether](https://joyce1998.github.io/Tether/en/), and the installers for every release.
