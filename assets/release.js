/* Tether 的发布信息。下载页、首页和文档按它填下载链接、版本、日期、文件大小和 SHA-256。
   由 scripts/release.mjs 在 2026-12-29 为 0.7.0 生成，不用手改；格式见那里的 releaseJs()。 */
window.TETHER_RELEASE = {
  "version": "0.7.0",
  "date": "2026-12-29",
  "base": "https://github.com/joyce1998/Tether/releases/download/v0.7.0/",
  "page": "https://github.com/joyce1998/Tether/releases/tag/v0.7.0",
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
      "name": "Tether-0.7.0-mac-arm64.dmg",
      "size": 70895315,
      "sha256": "fac4576c243532e432b6e5c222084e016565bee8716d82ad63e8e7454e38eec5"
    },
    "mac-x64-dmg": {
      "name": "Tether-0.7.0-mac-x64.dmg",
      "size": 86721637,
      "sha256": "5006b8a3248a1ff57c3e25c3517dc04ca284ad3ce4f6292004651bd0f39d0b2f"
    },
    "mac-arm64-zip": {
      "name": "Tether-0.7.0-mac-arm64.zip",
      "size": 95767452,
      "sha256": "caa3fe85d9c59c599d317b70b1ddaae4946a1fd1764040f52a394cb2f0e3d9c0"
    },
    "mac-x64-zip": {
      "name": "Tether-0.7.0-mac-x64.zip",
      "size": 109164499,
      "sha256": "dddddbb4d53a1aa1a3b5c973d17fa6c0dd772f248e63947335edcbcd61092f19"
    },
    "win-x64-nsis": {
      "name": "Tether-0.7.0-win-x64-setup.exe",
      "size": 93489969,
      "sha256": "0a4faaa073d1ee818b5cc6eae347dfdf8a403f581a632a9eb8f6e297989bb367"
    },
    "win-arm64-nsis": {
      "name": "Tether-0.7.0-win-arm64-setup.exe",
      "size": 88464020,
      "sha256": "9e318ff75ffc23f109b691a5a8071874cbf9523e5edd9e0f142cb77a7c9ac447"
    },
    "linux-x64-appimage": {
      "name": "Tether-0.7.0-linux-x86_64.AppImage",
      "size": 102901538,
      "sha256": "9cc3ef6a33251a4d6651eaeed9ce31d6bc512128c9ea34fad57d7e7bd3edc390"
    },
    "linux-arm64-appimage": {
      "name": "Tether-0.7.0-linux-arm64.AppImage",
      "size": 102293727,
      "sha256": "98806a87ee634a2b8e6d6570b3f43b1f8a7828cb167f57bebaf8d5b3e0242f7f"
    },
    "linux-x64-deb": {
      "name": "Tether-0.7.0-linux-amd64.deb",
      "size": 87834828,
      "sha256": "64071e156da57fe34a00cac8eeb2df414a8b96af981924d685ae15773d9f8f27"
    },
    "linux-arm64-deb": {
      "name": "Tether-0.7.0-linux-arm64.deb",
      "size": 82368404,
      "sha256": "1351e5fec496c3065342f86f8c6e64f45fe8792e5e189b7c3a86335c59a46836"
    }
  }
};
