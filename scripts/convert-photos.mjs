import sharp from "sharp";
import { mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, "..");

const photos = [
  { src: "59.jpg", dest: "portrait-formal.webp", width: 1200 },
  { src: "48.jpg", dest: "portrait-thinking.webp", width: 1200 },
  { src: "52.jpg", dest: "portrait-smiling.webp", width: 1200 },
  { src: "57.jpg", dest: "portrait-working.webp", width: 1200 },
  { src: "49.jpg", dest: "avatar-circle.webp", width: 400 },
  // Case result cards and student photos
  { src: "6.png", dest: "case-sonya-result.webp", width: 800 },
  { src: "8.png", dest: "case-nikita-result.webp", width: 800 },
  { src: "32.jpg", dest: "case-anton-portrait.webp", width: 800 },
];

const srcDir = path.join(rootDir, "PHOTO", "client");
const destDir = path.join(rootDir, "public", "images", "client");

await mkdir(destDir, { recursive: true });

for (const { src, dest, width } of photos) {
  const srcPath = path.join(srcDir, src);
  const destPath = path.join(destDir, dest);

  if (!existsSync(srcPath)) {
    console.warn(`Пропускаю: ${src} (файл не найден)`);
    continue;
  }

  await sharp(srcPath)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(destPath);

  console.log(`✓ ${src} → ${dest}`);
}

console.log("\nГотово! Фото в public/images/client/");
