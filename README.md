# 🥗 Bếp Kiên Trì · Моя́ ку́хня (v3.0 Final — PWA & APK-Ready)

Ứng dụng cá nhân quản lý thực đơn ít dầu mỡ, giàu đạm hỗ trợ tập luyện và luyện từ vựng ẩm thực Nga–Việt chạy **100% offline**.  
Персональное офлайн-приложение для здорового питания, подсчёта белка, планирования меню и изучения русской кулинарной лексики.

## 📦 Cấu trúc dự án / Структура проекта
- `index.html` — Toàn bộ ứng dụng hoàn thiện (4 tab + Chế độ Vào Bếp có Timer & Wake Lock).
- `manifest.json` — Khai báo chuẩn PWA/APK (hiển thị toàn màn hình `standalone`, hỗ trợ icon `maskable`).
- `sw.js` — Service Worker lưu đệm giúp app mở mượt ngay cả khi tắt mạng.
- `icons/` — Bộ biểu tượng PNG sắc nét (`192x192`, `512x512`, `maskable`).

## 🚀 Đưa lên GitHub Pages / Публикация на GitHub Pages
1. Tạo repository mới trên GitHub (ví dụ: `bep-kien-tri`).
2. Giải nén toàn bộ file trong file `.zip` và tải thẳng lên nhánh `main` (để `index.html`, `manifest.json`, `sw.js` và thư mục `icons/` ở thư mục gốc).
3. Vào **Settings → Pages → Branch: `main` / `(root)` → Save**.
4. Mở link `https://<username>.github.io/<ten-repo>/`.

## 📱 Cài như App APK trên Tablet Android / Установка на планшет
- **Cách 1 (Cài trực tiếp bằng Chrome — WebAPK):** Mở link GitHub Pages trên Chrome của tablet → bấm nút **📲 Cài app** ngay trên góc phải ứng dụng (hoặc menu `⋮` → **Cài đặt ứng dụng / Установить приложение**). App sẽ có icon riêng trên màn hình chính và chạy toàn màn hình offline.
- **Cách 2 (Đóng gói file `.apk` cài độc lập):** Vào `pwabuilder.com`, dán link GitHub Pages → chọn **Package for stores → Android → Download Package** để tải file `.apk`.
