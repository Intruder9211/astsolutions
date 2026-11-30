import fs from "fs";
import path from "path";

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: "landscape" | "portrait" | "square";
}

const IDENTIFIED_GALLERY_META: Record<string, string> = {
  "63.jpg": "Force Tempo Traveller Front View (9–16 Seater)",
  "64.jpg": "Tempo Traveller 1x1 Maharaja Interior (12 Seater)",
  "65.jpg": "Force Tempo Traveller Side Exterior (16–20 Seater)",
  "66.jpg": "AST Solutions Force Tempo Traveller (12–16 Seater)",
  "67.jpg": "Tempo Traveller 2x1 Executive Interior (20 Seater)",
  "68.jpg": "Force Tempo Traveller Night Exterior (12–16 Seater)",
  "69.jpg": "Tempo Traveller 2x1 Quilted Leather Interior (16–20 Seater)",
  "70.jpg": "Tempo Traveller 2x1 Luxury Cabin (16–20 Seater)",
  "71.jpg": "Force Tempo Traveller White Exterior (16–20 Seater)",
  "72.jpg": "Tempo Traveller 2x1 Blue Ambient Interior (20 Seater)",
  "73.jpg": "Tempo Traveller 2x1 Luxury Interior (20 Seater)",
  "74.jpg": "Force Tempo Traveller Rear-Side Exterior (16–20 Seater)",
  "75.jpg": "Force Tempo Traveller Front-Angle Exterior (12–16 Seater)",
  "76.jpg": "Tempo Traveller 2x1 Brown Leather Interior (16–20 Seater)",
  "77.jpg": "Tempo Traveller 2x1 Ambient Cabin (16–20 Seater)",
  "78.jpg": "Toyota Innova Crysta White Exterior (7, 8 Seater)",
  "79.jpg": "Toyota Innova Crysta Beige Leather Interior (7, 8 Seater)",
  "80.jpg": "Toyota Innova Crysta Rear Cabin Interior (7, 8 Seater)",
  "81.jpg": "Toyota Innova Crysta with Roof Carrier (7, 8 Seater)",
  "82.jpg": "AST Solutions Force Tempo Traveller Side View (12–16 Seater)",
  "83.jpg": "Tempo Traveller 1x1 Maharaja Tan Interior (12 Seater)",
  "84.jpg": "AST Solutions Force Tempo Traveller Front View (12–16 Seater)",
};

const NAMED_EXTRAS: Array<{ src: string; alt: string }> = [
  { src: "/images/city_transfer.jpg", alt: "AST Solutions city and outstation transfer" },
  { src: "/images/premium_group.jpg", alt: "AST Solutions premium group transit" },
  { src: "/images/corporate_travel.jpg", alt: "AST Solutions corporate travel fleet" },
  { src: "/images/airport_concierge.jpg", alt: "AST Solutions airport concierge service" },
  { src: "/images/wedding_fleet.jpg", alt: "AST Solutions wedding luxury fleet" },
  { src: "/images/header_promo.jpg", alt: "AST Solutions 24x7 travel support" },
];

export function getGalleryManifest(): GalleryImage[] {
  const galleryDir = path.join(process.cwd(), "public", "images", "gallery");
  let files: string[] = [];

  try {
    files = fs
      .readdirSync(galleryDir)
      .filter((f) => /\.(webp|jpg|jpeg|png)$/i.test(f))
      .sort((a, b) => {
        const numA = parseInt(a.replace(/\D/g, ""), 10) || 0;
        const numB = parseInt(b.replace(/\D/g, ""), 10) || 0;
        return numA - numB;
      });
  } catch {
    files = [];
  }

  const galleryItems: GalleryImage[] = files.map((file, idx) => {
    const num = file.replace(/\D/g, "") || String(idx + 1);
    const aspectCycle: GalleryImage["aspect"][] = ["landscape", "square", "portrait", "landscape"];
    const aspect = aspectCycle[idx % aspectCycle.length];
    return {
      src: `/images/gallery/${file}`,
      alt: IDENTIFIED_GALLERY_META[file] || `AST Solutions fleet photo ${num}`,
      width: aspect === "portrait" ? 800 : 1200,
      height: aspect === "portrait" ? 1000 : aspect === "square" ? 1200 : 800,
      aspect,
    };
  });

  const extraItems: GalleryImage[] = NAMED_EXTRAS.map((item) => ({
    src: item.src,
    alt: item.alt,
    width: 1200,
    height: 800,
    aspect: "landscape",
  }));

  return [...galleryItems, ...extraItems];
}
