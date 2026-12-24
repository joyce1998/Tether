/* Tether 的发布信息。下载页、首页和文档按它填下载链接、版本、日期、文件大小和 SHA-256。
   由 scripts/release.mjs 在 2026-12-24 为 0.6.3 生成，不用手改；格式见那里的 releaseJs()。 */
window.TETHER_RELEASE = {
  "version": "0.6.3",
  "date": "2026-12-24",
  "base": "https://github.com/joyce1998/Tether/releases/download/v0.6.3/",
  "page": "https://github.com/joyce1998/Tether/releases/tag/v0.6.3",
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
      "name": "Tether-0.6.3-mac-arm64.dmg",
      "size": 115433354,
      "sha256": "ce3e0638c8837e998d53909d43a1ff7f71250990cd788211b61b6b038300b8ab"
    },
    "mac-x64-dmg": {
      "name": "Tether-0.6.3-mac-x64.dmg",
      "size": 124122278,
      "sha256": "b440d493e7cdc20338b70f6f68d1fe0c648e082ced52955114251d97a404b366"
    },
    "mac-arm64-zip": {
      "name": "Tether-0.6.3-mac-arm64.zip",
      "size": 115400338,
      "sha256": "4d769d2ff378b828fa5fb52892aa3f7a299cab60b5ca0845a6af2b77bb0a98e2"
    },
    "mac-x64-zip": {
      "name": "Tether-0.6.3-mac-x64.zip",
      "size": 124129556,
      "sha256": "9ef2f82fc8ceabb190dc490c722a1cdb2f73aa186616914681e9b915c9686509"
    },
    "win-x64-nsis": {
      "name": "Tether-0.6.3-win-x64-setup.exe",
      "size": 101770425,
      "sha256": "303ec24a6cb395115e386f500c645a99935dbb45c9675cb5e7a67bc90dcb693d"
    },
    "win-arm64-nsis": {
      "name": "Tether-0.6.3-win-arm64-setup.exe",
      "size": 96795150,
      "sha256": "a9bae9947ced99e923aa131963e36f68799371a51edafd3fa7aee1d98557ef72"
    },
    "linux-x64-appimage": {
      "name": "Tether-0.6.3-linux-x86_64.AppImage",
      "size": 114730120,
      "sha256": "59c62a32a7b648d9e86afb332b0adb385dd4131375aed4d50423511689ff4a57"
    },
    "linux-arm64-appimage": {
      "name": "Tether-0.6.3-linux-arm64.AppImage",
      "size": 114105994,
      "sha256": "07f0d74e44399ff8fb55ed021de6510dbb228f210fa3d3d39231a23bb4baa3cb"
    },
    "linux-x64-deb": {
      "name": "Tether-0.6.3-linux-amd64.deb",
      "size": 97737484,
      "sha256": "a3b92c419644e806862790dc8a72337e1ec1c6a075b49c751e91d34ae1ec576b"
    },
    "linux-arm64-deb": {
      "name": "Tether-0.6.3-linux-arm64.deb",
      "size": 92200928,
      "sha256": "2d7217445456afc9fd77a8fc34db5590d8e2799a29e6139e71c6a1bfc7a74d00"
    }
  }
};
