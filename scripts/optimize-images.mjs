// Convertit les images de /public en WebP redimensionné.
// Usage : node scripts/optimize-images.mjs
// Les originaux sont sauvegardés dans ./originals-backup (rien n'est perdu).
import sharp from "sharp";
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const PUBLIC_DIR = "public";
const BACKUP_DIR = "originals-backup";
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

// Largeur max (en px) selon le type d'image : assez pour les écrans Retina,
// sans envoyer une photo de 4000 px à un téléphone.
const maxWidth = (name) => {
    if (/^logo-full/i.test(name)) return 900; // logo complet affiché en grand dans le hero
    if (/^(logo|temoin)/i.test(name)) return 256; // petites images (barre du haut, anciens avatars)
    if (/^hero-/i.test(name)) return 1600; // fonds du hero, plein écran
    if (/^avis-/i.test(name)) return 800; // photos des témoignages
    return 1200;
};

await mkdir(BACKUP_DIR, { recursive: true });
const files = (await readdir(PUBLIC_DIR)).filter((f) =>
    EXTENSIONS.has(path.extname(f).toLowerCase()),
);

if (files.length === 0) {
    console.log("Aucune image trouvée dans", PUBLIC_DIR);
    process.exit(0);
}

let before = 0;
let after = 0;

for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file, path.extname(file));
    const input = await readFile(path.join(PUBLIC_DIR, file));

    await writeFile(path.join(BACKUP_DIR, file), input);

    const output = await sharp(input)
        .rotate() // respecte l'orientation EXIF des photos de téléphone
        .resize({ width: maxWidth(base), withoutEnlargement: true })
        .webp({ quality: 78 })
        .toBuffer();

    // Un .webp déjà léger est laissé tel quel.
    if (ext === ".webp" && output.length >= input.length) {
        console.log(`= ${file} déjà optimisé (${Math.round(input.length / 1024)} Ko)`);
        before += input.length;
        after += input.length;
        continue;
    }

    await writeFile(path.join(PUBLIC_DIR, `${base}.webp`), output);
    before += input.length;
    after += output.length;
    console.log(
        `✓ ${file} -> ${base}.webp  ${Math.round(input.length / 1024)} Ko -> ${Math.round(output.length / 1024)} Ko`,
    );
}

console.log(
    `\nTotal : ${(before / 1048576).toFixed(2)} Mo -> ${(after / 1048576).toFixed(2)} Mo`,
);