/* Tether 的发布信息。下载页、首页和文档按它填下载链接、版本、日期、文件大小和 SHA-256。
   由 scripts/release.mjs 在 2026-12-24 为 0.6.1 生成，不用手改；格式见那里的 releaseJs()。 */
window.TETHER_RELEASE = {
  "version": "0.6.1",
  "date": "2026-12-24",
  "base": "https://github.com/joyce1998/Tether/releases/download/v0.6.1/",
  "page": "https://github.com/joyce1998/Tether/releases/tag/v0.6.1",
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
      "name": "Tether-0.6.1-mac-arm64.dmg",
      "size": 115313337,
      "sha256": "796a1d357ff1fe11660eae8a248d5a1971b225bc5fcdfabc8d61cb7f68694215"
    },
    "mac-x64-dmg": {
      "name": "Tether-0.6.1-mac-x64.dmg",
      "size": 124049460,
      "sha256": "bd1c82ed2bdf80848164676dd16c19f0eace16e200b1cbfb0e6928f110d00003"
    },
    "mac-arm64-zip": {
      "name": "Tether-0.6.1-mac-arm64.zip",
      "size": 115306428,
      "sha256": "71e737f55e69ad0fce2ee28079010597d21c1b0e161bafb2111581d52a188abd"
    },
    "mac-x64-zip": {
      "name": "Tether-0.6.1-mac-x64.zip",
      "size": 124100125,
      "sha256": "97d3de7e480dce6f28467430b2d897e57da0f37480895804d34cd18ac07949e8"
    },
    "win-x64-nsis": {
      "name": "Tether-0.6.1-win-x64-setup.exe",
      "size": 101763952,
      "sha256": "9401de6dc66c7e5758a4595c0af1c49a1d09aa7c745e58deae8b70a52061870b"
    },
    "win-arm64-nsis": {
      "name": "Tether-0.6.1-win-arm64-setup.exe",
      "size": 96800911,
      "sha256": "6de98b3542f4927cf0a03d165593a7455388b9cf016b7b74efdc32010533e767"
    },
    "linux-x64-appimage": {
      "name": "Tether-0.6.1-linux-x86_64.AppImage",
      "size": 114725951,
      "sha256": "71c5dda166aed70114f6bae476010c939e53c3ba961b3f7ff8ce8a62e6540d8e"
    },
    "linux-arm64-appimage": {
      "name": "Tether-0.6.1-linux-arm64.AppImage",
      "size": 114105929,
      "sha256": "83af0d6f14d518ed04c5a26717445c229e92cf32c8f82acb6671f019ae5a6134"
    },
    "linux-x64-deb": {
      "name": "Tether-0.6.1-linux-amd64.deb",
      "size": 97730572,
      "sha256": "ba2120b70e243a85d8236395f5ffa2eee351c314fc892cdf6107c1f3ba896d27"
    },
    "linux-arm64-deb": {
      "name": "Tether-0.6.1-linux-arm64.deb",
      "size": 92195452,
      "sha256": "c9771026cd1b8bfabfc8b016a890849a94040321deed93cd0c73105bdb699d7f"
    }
  }
};
