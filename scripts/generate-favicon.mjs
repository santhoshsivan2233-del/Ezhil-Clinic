import sharp from "sharp";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const exterior = join(root, "public/images/clinic-exterior.webp");
const appDir = join(root, "src/app");
const imagesDir = join(root, "public/images");

/** Same crop as the navbar logo (clinic building) */
async function buildingSquare(size, output) {
  await sharp(exterior)
    .rotate()
    .resize(size, size, { fit: "cover", position: "left" })
    .modulate({ brightness: 1.03, saturation: 1.08 })
    .sharpen({ sigma: 0.8 })
    .png({ quality: 94 })
    .toFile(output);
}

// Navbar logo — do not change this file name (Header uses logo-building.png)
await buildingSquare(96, join(imagesDir, "logo-building.png"));

// Browser tab + mobile icons — match navbar building photo
await buildingSquare(48, join(appDir, "icon.png"));
await buildingSquare(48, join(root, "public/icon.png"));
await buildingSquare(180, join(appDir, "apple-icon.png"));
await buildingSquare(180, join(root, "public/apple-icon.png"));
await buildingSquare(192, join(root, "public/icon-192.png"));

console.log("✓ Favicon matches navbar (clinic building crop)");
