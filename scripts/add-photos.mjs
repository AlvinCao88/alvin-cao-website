// Usage: npm run photos -- <folder> "<album title>"
// Resizes photos and strips their metadata (including GPS location), then adds
// them to an album. Running it again with the same title adds to that album.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const [folder, title] = process.argv.slice(2);
if (!folder || !title) {
  console.error('Usage: npm run photos -- <folder> "<album title>"');
  process.exit(1);
}
if (!fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
  console.error(`Folder not found: ${folder}`);
  process.exit(1);
}

const slug = title
  .normalize("NFKD")
  .toLowerCase()
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");
if (!slug) {
  console.error("The album title needs at least one letter or number.");
  process.exit(1);
}

const files = fs
  .readdirSync(folder)
  .filter((name) => /\.(jpe?g|png|webp|avif|tiff?|heic|heif)$/i.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
if (files.length === 0) {
  console.error(`No photos found in ${folder}`);
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..");
const jsonPath = path.join(root, "content/photos.json");
const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
let album = data.albums.find((item) => item.slug === slug);
if (!album) {
  album = { slug, title, date: new Date().toISOString().slice(0, 10), photos: [] };
  data.albums.push(album);
}

const outDir = path.join(root, "public/photos", slug);
fs.mkdirSync(outDir, { recursive: true });

// Continue after the highest existing number so nothing is overwritten.
let number = Math.max(0, ...fs.readdirSync(outDir).map((name) => parseInt(name, 10) || 0));
let failed = 0;
for (const file of files) {
  const name = `${String(number + 1).padStart(3, "0")}.webp`;
  try {
    // sharp drops all metadata unless told to keep it; rotate() applies the
    // camera orientation first so photos stay the right way up.
    const image = await sharp(path.join(folder, file))
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer({ resolveWithObject: true });
    fs.writeFileSync(path.join(outDir, name), image.data);
    number += 1;
    album.photos.push({
      src: `/photos/${slug}/${name}`,
      alt: `${title}, photo ${number}`,
      width: image.info.width,
      height: image.info.height,
    });
    console.log(`Added ${file} as ${name}`);
  } catch (error) {
    failed += 1;
    const hint = /\.hei[cf]$/i.test(file) ? " (export iPhone HEIC photos as JPEG first)" : "";
    console.error(`Skipped ${file}: ${error.message.split("\n")[0]}${hint}`);
  }
}

if (album.photos.length > 0) fs.writeFileSync(jsonPath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`"${title}" now has ${album.photos.length} photos. Edit content/photos.json to add captions.`);
if (failed > 0) process.exitCode = 1;
