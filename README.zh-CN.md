# Tether

[English](README.md) · **简体中文** · [Español](README.es.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [Français](README.fr.md)

<img src="assets/icon/icon-512.png" width="96" height="96" alt="">

**电脑上的终端，在手机上接着用。** Tether 把电脑上的终端带到手机上。终端照旧在你的 Mac、Windows 或 Linux 电脑上运行，手机用浏览器打开就是同一个会话，输出实时同步，也能直接打字。程序问你 (y/n)、长命令跑完、Claude Code 或 Codex 等你回话的时候，Tether 会提醒你，回答直接做成按钮。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/mac-term-dark-1440.webp">
    <img src="assets/shots/mac-term-light-1440.webp" width="600" alt="Tether 在 Mac 上的窗口：左边侧栏是各个终端和它们的状态，Claude Code 做完了一轮，在等你回复。">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/shots/iphone-term-dark-589.webp">
    <img src="assets/shots/iphone-term-light-589.webp" width="173" alt="iPhone 上打开的终端：迁移脚本在问 (y/n)，快捷键栏上方是「y · 同意」和「n · 拒绝」两个按钮。">
  </picture>
</p>

## 功能

- **手机上就是电脑上那几个终端。** 命令还是在电脑上跑，手机上翻输出、敲命令、按 ^C 都行。键盘上方有一排 ⌃ ⌥ Esc Tab 和方向键，长的提示词在多行编辑框里写好再发。
- **提醒和一键回复。** (y/n) 和 yes/no 确认、编号菜单、密码提示（密码你自己输）、长命令跑完（附上退出码），还有你设的关键词。电脑上的横幅、手机上 Tether 里的横幅、Mac 和 Windows 的系统通知、手机锁屏收到的推送，都能直接回答。
- **认得 AI 编程助手。** Claude Code、Codex、Gemini、Aider、OpenCode 等跑在终端里时，列表上显示「正在工作」「等你回复」「需要确认」。在 Mac 的通知里还能直接打字回它。
- **概览和分屏。** 所有终端变成实时缩略图，谁在跑、谁在等你，扫一眼就知道；一个窗口里最多并排 9 个终端。
- **重启以后终端都还在。** 装了新版本或者电脑重启以后，每个终端按原来的名字回到原来的目录，之前的输出也在。
- **出门在外也能连。** 不在同一个 Wi-Fi 时，按 Tether 里的「出门在外」向导配好 Tailscale、HTTPS 地址和锁屏推送，手机在哪儿都能连，锁屏时也能收到提醒。
- **SSH 主机和远程文件。** 自动读取 `~/.ssh/config`，也可以手动添加主机（跳板机、Mosh、记住密码、SSH 密钥）。在 SSH 终端里直接浏览远程文件（SFTP），电脑宽屏上还能左右双栏互传，重名自动改名；端口转发和命令片段也有。
- **文件面板和其他电脑。** 在电脑或手机上浏览、预览、上传文件，支持上传整个文件夹；也能打开其他电脑的终端和文件，一样端到端加密。

## 下载

在[下载页](https://joyce1998.github.io/Tether/download.html)选你的系统：

- **Mac**：macOS 12 或更高版本，Apple 芯片和 Intel 处理器都有。
- **Windows**：Windows 10（1903 或更高版本）或 Windows 11，x64 和 ARM64 都有。现在是测试版。
- **Linux**：64 位，Ubuntu、Debian 用 .deb，其他发行版用 AppImage，x64 和 arm64 都有。现在是测试版。

安装包也可以在这个仓库的 [Releases](https://github.com/joyce1998/Tether/releases/latest) 里下载。装好以后，Tether 会自己检查更新。手机不用装 App：iPhone 用 Safari，安卓手机用 Chrome，打开电脑的地址，添加到主屏幕就行。

## 文档

[使用文档](https://joyce1998.github.io/Tether/docs.html)里有安装、连接手机、出门在外、提醒与一键回复、快捷键、更新和常见问题。

## 和同类工具比

- **任何命令行程序都能用，不只是 Claude Code。** shell、构建、ssh、数据库迁移，以及在终端里跑的各种 AI 助手。
- **不用账号，中间也没有服务器。** 手机直接连到电脑：在同一个 Wi-Fi 里，或者经过你自己的 Tailscale 网络。
- **Mac、Windows、Linux 都能用。**
- **手机不用装 App。** 手机上打开的是电脑提供的网页。

## 安全

- 终端内容端到端加密（NaCl secretbox），每次连接都换新的会话密钥，重放的消息会被拒绝。
- 用二维码或者 6 位配对码配对，都只能用一次，5 分钟后失效。配对时先做一次密钥交换，同一个网络里偷听的人没法把配对码拿回去慢慢试。
- 配对过的设备随时可以撤销；一个开关就能暂停所有手机的访问。
- 不用账号，不收集使用数据。Tether 自己联网只为去 GitHub 检查更新，更新信息带 Ed25519 签名，安装包核对过 SHA-256 才会安装。
- 在酒店、咖啡馆这类你不信任的网络上，请通过 Tailscale 连接。详见使用文档里的[安全设计](https://joyce1998.github.io/Tether/docs.html#security)。

---

这个仓库放的是 Tether 的网站 [joyce1998.github.io/Tether](https://joyce1998.github.io/Tether/) 和每个版本的安装包。
