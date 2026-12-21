# 🥗 Bếp Kiên Trì · Моя́ ку́хня (v3.3 — Full Android APK Kit)

Ứng dụng quản lý thực đơn ít dầu mỡ, giàu đạm, tủ lạnh, lịch tuần, đi chợ & sổ giá cửa hàng tiện lợi, lịch sử hóa đơn, đồng bộ GitHub Gist và từ vựng bếp Nga–Việt chạy **100% offline**.  
Полный комплект проекта **Bếp Kiên Trì v3.3** со сборкой настоящего Android `.apk` через Capacitor 6 + GitHub Actions.

## 📦 Cấu trúc thư mục / Структура проекта
- `index.html` — Toàn bộ ứng dụng (5 tab + Chế độ Vào Bếp Timer/WakeLock + Hóa đơn + GitHub Gist).
- `manifest.json` — Đã tối ưu `start_url: "./"`, `scope: "./"` cho Chrome & GitHub Pages.
- `sw.js` — Service Worker `v3.3.0` (chống lỗi cache từng tệp).
- `icons/` — Bộ biểu tượng PNG (`192x192`, `512x512`, `maskable`).
- `package.json` & `capacitor.config.json` — Cấu hình đóng gói Android APK bằng Capacitor 6.
- `scripts/prepare-android.mjs` — Script gom file web vào `www/` và gắn icon Android.
- `.github/workflows/build-android-apk.yml` — Workflow GitHub Actions tự build file `.apk`.

## 🚀 Cách build & tải file .apk thật trên GitHub / Как собрать APK на GitHub
1. Giải nén file `.zip`, tải **toàn bộ file & thư mục** (bao gồm cả thư mục ẩn `.github/workflows/build-android-apk.yml`) lên thư mục gốc nhánh `main` của repository.
2. Mở tab **Actions** trên GitHub → chọn **Build Android APK** → bấm **Run workflow** (hoặc chờ tự chạy khi push lên `main`).
3. Khi xuất hiện dấu tích xanh, kéo xuống mục **Artifacts** → tải `bep-kien-tri-v3.3-debug-apk`.
4. Giải nén tệp vừa tải trên tablet Samsung để lấy **`app-debug.apk`** → chạm để cài đặt (nếu bị chặn, tạm tắt **Cài đặt → Bảo mật và quyền riêng tư → Tự động chặn** rồi bật lại sau khi cài xong).
