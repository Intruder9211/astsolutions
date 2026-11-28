import fs from "fs";
import path from "path";

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: "landscape" | "portrait" | "square";
}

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
      alt: `AST Solutions fleet photo ${num}`,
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
