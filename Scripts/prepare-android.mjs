import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const wwwDir = path.join(root, "www");

// Làm sạch và tạo thư mục www/ cho Capacitor
fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(wwwDir, { recursive: true });

const filesToCopy = ["index.html", "manifest.json", "sw.js"];
for (const file of filesToCopy) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(wwwDir, file));
    console.log(`[prepare-android] Copied ${file} -> www/${file}`);
  }
}

const iconsSrc = path.join(root, "icons");
const iconsDst = path.join(wwwDir, "icons");
if (fs.existsSync(iconsSrc)) {
  fs.cpSync(iconsSrc, iconsDst, { recursive: true });
  console.log("[prepare-android] Copied icons/ -> www/icons/");
}

// Nếu thư mục android/ đã được tạo, ghi đè launcher icon bằng icon-512.png để app có logo riêng
const androidResDir = path.join(root, "android", "app", "src", "main", "res");
const mainIcon = path.join(iconsSrc, "icon-512.png");
if (fs.existsSync(androidResDir) && fs.existsSync(mainIcon)) {
  const mipmaps = [
    "mipmap-mdpi",
    "mipmap-hdpi",
    "mipmap-xhdpi",
    "mipmap-xxhdpi",
    "mipmap-xxxhdpi"
  ];
  for (const mm of mipmaps) {
    const targetDir = path.join(androidResDir, mm);
    if (fs.existsSync(targetDir)) {
      fs.copyFileSync(mainIcon, path.join(targetDir, "ic_launcher.png"));
      fs.copyFileSync(mainIcon, path.join(targetDir, "ic_launcher_round.png"));
      fs.copyFileSync(mainIcon, path.join(targetDir, "ic_launcher_foreground.png"));
    }
  }
  console.log("[prepare-android] Updated Android mipmap launcher icons.");
}
