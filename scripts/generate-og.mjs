// Génère public/og.png (1200×630), l'image de partage OpenGraph, à partir d'un SVG.
// Usage : npm run og — à relancer seulement si le titre ou la disponibilité changent.
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
  <rect width="100%" height="100%" fill="#F8F7F4"/>
  <rect x="0" y="0" width="16" height="${HEIGHT}" fill="#1B4332"/>
  <line x1="80" y1="150" x2="1120" y2="150" stroke="#161A18" stroke-width="1"/>
  <text x="80" y="120" font-family="Menlo, monospace" font-size="22" fill="#4A524D">PORTFOLIO — 01 //</text>
  <text x="80" y="290" font-family="Georgia, 'Times New Roman', serif" font-size="104" fill="#161A18">Alexis Claudé</text>
  <text x="80" y="370" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#161A18">Ingénieur en Informatique, Réseaux et Télécommunications</text>
  <text x="80" y="418" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#1B4332">spécialité Data Science — IMT Atlantique</text>
  <line x1="80" y1="490" x2="1120" y2="490" stroke="#D4D0C7" stroke-width="1"/>
  <text x="80" y="545" font-family="Georgia, serif" font-style="italic" font-size="34" fill="#161A18">« Pas 100 % sûr, mais 100 % vérifiable. »</text>
  <text x="1120" y="545" text-anchor="end" font-family="Menlo, monospace" font-size="22" fill="#1B4332">Disponible sept. 2027</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile("public/og.png");
console.warn("public/og.png généré");
