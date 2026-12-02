import { isDatabaseConfigured, query } from "./db";
import { ensureDatabaseSchema } from "./schema";
import { VEHICLES, Vehicle, VehicleCategory } from "./vehicles";
import { BLOGS, BlogPost } from "./blogs";
import { getGalleryManifest, GalleryImage } from "./gallery";
import { ALL_SERVICES, ServiceItem } from "./services";
import { whatsappLink } from "./site-config";

export async function getPublishedVehicles(type?: VehicleCategory): Promise<Vehicle[]> {
  if (!isDatabaseConfigured()) {
    return type ? VEHICLES.filter((v) => v.type === type) : VEHICLES;
  }
  try {
    await ensureDatabaseSchema();
    const res = type
      ? await query(
          "SELECT * FROM vehicles WHERE is_published = TRUE AND type = $1 ORDER BY display_order ASC, id ASC",
          [type]
        )
      : await query(
          "SELECT * FROM vehicles WHERE is_published = TRUE ORDER BY type ASC, display_order ASC, id ASC"
        );
    if (res.rows.length === 0) {
      return type ? VEHICLES.filter((v) => v.type === type) : VEHICLES;
    }
    return res.rows.map((r) => ({
      id: String(r.id),
      slug: String(r.slug),
      type: r.type as VehicleCategory,
      category: String(r.category || ""),
      title: String(r.name),
      price: String(r.price_per_km || ""),
      passengers: String(r.seating_capacity || ""),
      bags: String(r.luggage_capacity || ""),
      description: String(r.short_description || ""),
      features: Array.isArray(r.features) ? r.features : [],
      image: String(r.image_url || "/images/gallery/1.webp"),
      whatsappText: `Hello AST Solutions, I would like to inquire about ${r.name}`,
      whatsappUrl: whatsappLink(`Hello AST Solutions, I would like to inquire about ${r.name}`),
    }));
  } catch {
    return type ? VEHICLES.filter((v) => v.type === type) : VEHICLES;
  }
}

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  if (!isDatabaseConfigured()) return BLOGS;
  try {
    await ensureDatabaseSchema();
    const res = await query(
      "SELECT * FROM blogs WHERE status = 'published' ORDER BY created_at DESC"
    );
    if (res.rows.length === 0) return BLOGS;
    return res.rows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      date: new Date(String(r.published_at || r.created_at)).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      readTime: "4 min read",
      author: String(r.author || "AST Solutions"),
      image: String(r.featured_image || "/images/gallery/46.webp"),
      excerpt: String(r.short_description || ""),
      content: String(r.content || "").split("\n\n").filter(Boolean),
    }));
  } catch {
    return BLOGS;
  }
}

export async function getPublishedGallery(): Promise<GalleryImage[]> {
  if (!isDatabaseConfigured()) return getGalleryManifest();
  try {
    await ensureDatabaseSchema();
    const res = await query(
      "SELECT * FROM gallery_images WHERE is_published = TRUE ORDER BY display_order ASC, id DESC"
    );
    if (res.rows.length === 0) return getGalleryManifest();
    const seen = new Set<string>();
    const uniqueRows = res.rows.filter((r) => {
      const url = String(r.image_url);
      if (seen.has(url)) return false;
      seen.add(url);
      return true;
    });
    return uniqueRows.map((r, idx) => {
      const aspects: GalleryImage["aspect"][] = ["landscape", "square", "portrait", "landscape"];
      const aspect = aspects[idx % aspects.length];
      return {
        src: String(r.image_url),
        alt: String(r.title || "AST Solutions fleet photo"),
        width: aspect === "portrait" ? 800 : 1200,
        height: aspect === "portrait" ? 1000 : aspect === "square" ? 1200 : 800,
        aspect,
      };
    });
  } catch {
    return getGalleryManifest();
  }
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  if (!isDatabaseConfigured()) return ALL_SERVICES;
  try {
    await ensureDatabaseSchema();
    const res = await query(
      "SELECT * FROM pages WHERE is_published = TRUE ORDER BY display_order ASC, id ASC"
    );
    if (res.rows.length === 0) return ALL_SERVICES;
    return res.rows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      shortDesc: String(r.short_description || ""),
      heroImage: String(r.featured_image || "/images/city_transfer.jpg"),
      category: String(r.category || "Service"),
      whatsappUrl: whatsappLink(`Hello AST Solutions, I would like to inquire about ${r.title}`),
    }));
  } catch {
    return ALL_SERVICES;
  }
}
