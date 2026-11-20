// Génère les images utilisées par les réseaux sociaux et le navigateur :
//   public/og-image.jpg        (1200x630, aperçu WhatsApp / Facebook)
//   public/favicon.png         (icône de l'onglet)
//   public/apple-touch-icon.png (icône écran d'accueil iPhone)
// Usage : node scripts/make-seo-images.mjs
import sharp from "sharp";
import { access, stat } from "node:fs/promises";

const find = async (candidates, label) => {
    for (const p of candidates) {
        try {
            await access(p);
            return p;
        } catch { }
    }
    throw new Error(`Image introuvable pour ${label} (cherché : ${candidates.join(", ")})`);
};

const hero = await find(
    [
        "public/hero-shanghai.webp", // même image que le haut du site
        "originals-backup/hero.jpg",
        "originals-backup/hero.jpeg",
        "originals-backup/hero.png",
        "public/hero.jpg",
        "public/hero.webp",
    ],
    "l'image principale (hero)",
);
const logo = await find(
    [
        "originals-backup/logo.jpeg",
        "originals-backup/logo.jpg",
        "originals-backup/logo.png",
        "public/logo.webp",
    ],
    "le logo",
);

// Aperçu de partage : WhatsApp préfère moins de 300 Ko.
let quality = 82;
let buffer;
do {
    buffer = await sharp(hero)
        .rotate()
        .resize(1200, 630, { fit: "cover", position: "attention" })
        .jpeg({ quality, mozjpeg: true })
        .toBuffer();
    quality -= 6;
} while (buffer.length > 300 * 1024 && quality > 40);
await sharp(buffer).toFile("public/og-image.jpg");
console.log(`✓ og-image.jpg        ${Math.round(buffer.length / 1024)} Ko (depuis ${hero})`);

await sharp(logo).resize(64, 64, { fit: "cover" }).png().toFile("public/favicon.png");
console.log(`✓ favicon.png         (depuis ${logo})`);

await sharp(logo).resize(180, 180, { fit: "cover" }).png().toFile("public/apple-touch-icon.png");
console.log(`✓ apple-touch-icon.png`);

const { size } = await stat("public/og-image.jpg");
if (size > 300 * 1024) console.log("⚠ og-image.jpg dépasse 300 Ko, WhatsApp pourrait l'ignorer.");