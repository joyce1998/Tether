/* Tether 的发布信息。下载页、首页和文档按它填下载链接、版本、日期、文件大小和 SHA-256。
   由 scripts/release.mjs 在 2026-12-24 为 0.6.2 生成，不用手改；格式见那里的 releaseJs()。 */
window.TETHER_RELEASE = {
  "version": "0.6.2",
  "date": "2026-12-24",
  "base": "https://github.com/joyce1998/Tether/releases/download/v0.6.2/",
  "page": "https://github.com/joyce1998/Tether/releases/tag/v0.6.2",
  "platforms": {
    "mac": {
      "beta": false
    },
    "windows": {
      "beta": true
    },
    "linux": {
      "beta": true
    }
  },
  "files": {
    "mac-arm64-dmg": {
      "name": "Tether-0.6.2-mac-arm64.dmg",
      "size": 115434151,
      "sha256": "88a58485990342c10285dc78409496adfe7337a3d17df55c424eee6c01b3c39f"
    },
    "mac-x64-dmg": {
      "name": "Tether-0.6.2-mac-x64.dmg",
      "size": 124131621,
      "sha256": "a2ed8ef2da83ef5c6efbd5aa9a99b4db439d8f443d0d42561c74ffc0026cb21e"
    },
    "mac-arm64-zip": {
      "name": "Tether-0.6.2-mac-arm64.zip",
      "size": 115400070,
      "sha256": "83fdacefa66d2fd6ab08405943ebdb097bd7d3478fb0c9a2fd819bd0e656fad1"
    },
    "mac-x64-zip": {
      "name": "Tether-0.6.2-mac-x64.zip",
      "size": 124129097,
      "sha256": "bbc6deb57fd28f4491039c0b6faab402ac5acb521bd0af907b0ef98c53d0d73f"
    },
    "win-x64-nsis": {
      "name": "Tether-0.6.2-win-x64-setup.exe",
      "size": 101770290,
      "sha256": "56c01ae7ef6a24658df725a9433f84348c3c89544c77154ac5a6a2a3e008f971"
    },
    "win-arm64-nsis": {
      "name": "Tether-0.6.2-win-arm64-setup.exe",
      "size": 96794867,
      "sha256": "8c17b746e15e94acd3668e545306a228e41773b3ed85fc37eaedc3e0e5923650"
    },
    "linux-x64-appimage": {
      "name": "Tether-0.6.2-linux-x86_64.AppImage",
      "size": 114730091,
      "sha256": "ea5ddb1218029300322cef5512ff6d495f96751c6d48e92e3c196a893ced6790"
    },
    "linux-arm64-appimage": {
      "name": "Tether-0.6.2-linux-arm64.AppImage",
      "size": 114106051,
      "sha256": "5b007a368d559d063c2ccbfe7c616eb2845093359125c020144be206ce1da757"
    },
    "linux-x64-deb": {
      "name": "Tether-0.6.2-linux-amd64.deb",
      "size": 97737292,
      "sha256": "24a19192eca37ed4f99e2a57b42b36c88753f4f595ccfd89c6560424f635c055"
    },
    "linux-arm64-deb": {
      "name": "Tether-0.6.2-linux-arm64.deb",
      "size": 92200520,
      "sha256": "886ef260750135d6b967bacbac358e7565125a41e2cda089d4d07ea20d42ca0c"
    }
  }
};
