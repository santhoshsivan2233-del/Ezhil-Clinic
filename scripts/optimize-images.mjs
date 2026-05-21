import sharp from "sharp";
import { mkdir, unlink } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const srcDir =
  "C:/Users/santh/AppData/Roaming/Cursor/User/workspaceStorage/d14b5b17aeb1a11ccfbe093bba66af0e/images";
const outDir = join(root, "public/images");

const files = [
  {
    source:
      "4dcc4f2d-7717-468c-b92e-219e1e8e4d3a-9c2e195a-4fff-4636-b2d5-c57d3ec4c6b5.png",
    name: "clinic-exterior",
    width: 1400,
    quality: 82,
  },
  {
    source:
      "909128c0-1c2e-4c27-9b7c-ec3e68884bf4-fc38b69f-0af2-4d1b-aeda-405398fe9280.png",
    name: "signage",
    width: 1200,
    quality: 85,
  },
  {
    source:
      "b33565d6-5016-4a93-a44c-560b4c70bd28-8970ef2b-8801-4290-9d2a-39e6a1a97781.png",
    name: "waiting-area",
    width: 1200,
    quality: 82,
  },
  {
    source:
      "fbbc3050-c22b-4a0c-bdeb-793ba644dfb2-1631177e-93ef-4b14-b68e-efed12cd83ac.png",
    name: "treatment-room",
    width: 1200,
    quality: 82,
  },
  {
    source:
      "10eb971d-752a-4f3a-966d-ec5e57a6e23e-b0925609-a240-4468-9b6a-5bd0fd69e42c.png",
    name: "exam-room",
    width: 1200,
    quality: 82,
  },
  {
    source: "000b0eb8-37c6-41d9-82db-d5d75d0b1552-654d2bde-0168-4b94-bd88-5e19ac55cf4d.png",
    name: "doctor",
    width: 900,
    quality: 88,
  },
];

await mkdir(outDir, { recursive: true });

const blurs = {};

for (const f of files) {
  const input = join(srcDir, f.source);
  const outWebp = join(outDir, `${f.name}.webp`);
  const outJpg = join(outDir, `${f.name}.jpg`);

  const pipeline = sharp(input).rotate().resize({
    width: f.width,
    withoutEnlargement: true,
  });

  await pipeline.clone().webp({ quality: f.quality }).toFile(outWebp);
  await pipeline.clone().jpeg({ quality: f.quality, mozjpeg: true }).toFile(outJpg);

  const blurBuf = await sharp(input)
    .rotate()
    .resize(16)
    .webp({ quality: 20 })
    .toBuffer();
  blurs[f.name] = `data:image/webp;base64,${blurBuf.toString("base64")}`;

  console.log(`✓ ${f.name}.webp + .jpg`);
}

// Remove old SVG placeholders
for (const name of files.map((f) => f.name)) {
  try {
    await unlink(join(outDir, `${name}.svg`));
  } catch {
    /* ignore */
  }
}

import { writeFile } from "fs/promises";
await writeFile(
  join(root, "src/config/image-blur.json"),
  JSON.stringify(blurs, null, 2),
);
console.log("✓ blur placeholders written");
