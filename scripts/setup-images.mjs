/**
 * Copy your clinic photos into public/images/ with these exact names:
 * - clinic-exterior.jpg
 * - signage.jpg
 * - waiting-area.jpg
 * - treatment-room.jpg
 * - exam-room.jpg
 * - doctor.jpg
 */
import { copyFileSync, existsSync, readdirSync } from "fs";
import { join, extname } from "path";

const publicDir = join(process.cwd(), "public", "images");
const names = [
  "clinic-exterior",
  "signage",
  "waiting-area",
  "treatment-room",
  "exam-room",
  "doctor",
];

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log("Usage: node scripts/setup-images.mjs <folder-with-your-photos>");
  console.log("Or copy files manually to public/images/ with names listed in this script.");
  process.exit(0);
}

const sourceDir = args[0];
const files = readdirSync(sourceDir).filter((f) =>
  /\.(jpe?g|png|webp)$/i.test(f),
);

files.slice(0, names.length).forEach((file, i) => {
  const ext = extname(file) || ".jpg";
  const dest = join(publicDir, `${names[i]}${ext}`);
  copyFileSync(join(sourceDir, file), dest);
  console.log(`Copied ${file} -> ${names[i]}${ext}`);
});
