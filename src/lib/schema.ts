import { query, isDatabaseConfigured } from "./db";
import { hashPassword } from "./auth";
import { SITE_CONFIG } from "./site-config";
import { VEHICLES } from "./vehicles";
import { BLOGS } from "./blogs";
import { ALL_SERVICES } from "./services";
import { getGalleryManifest } from "./gallery";

let schemaInitialized = false;

export async function ensureDatabaseSchema(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  if (schemaInitialized) return true;

  await query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL DEFAULT 'Admin',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS website_settings (
      id INTEGER PRIMARY KEY DEFAULT 1,
      company_name TEXT NOT NULL,
      founder_name TEXT NOT NULL,
      primary_phone TEXT NOT NULL,
      secondary_phone TEXT NOT NULL,
      whatsapp_number TEXT NOT NULL,
      email TEXT NOT NULL,
      branch_email TEXT NOT NULL DEFAULT '',
      head_address TEXT NOT NULL,
      branch_address TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      content TEXT NOT NULL,
      featured_image TEXT NOT NULL DEFAULT '/images/gallery/46.webp',
      author TEXT NOT NULL DEFAULT 'AST Solutions',
      category TEXT NOT NULL DEFAULT 'Group Travel',
      tags TEXT[] NOT NULL DEFAULT '{}',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      seo_keywords TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
      published_at TIMESTAMPTZ DEFAULT NOW(),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gallery_images (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Fleet',
      image_url TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS vehicles (
      id SERIAL PRIMARY KEY,
      type TEXT NOT NULL CHECK (type IN ('car', 'tempo', 'urbania')),
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL DEFAULT '',
      seating_capacity TEXT NOT NULL,
      luggage_capacity TEXT NOT NULL,
      price_per_km TEXT NOT NULL,
      image_url TEXT NOT NULL,
      features TEXT[] NOT NULL DEFAULT '{}',
      ac_available BOOLEAN NOT NULL DEFAULT TRUE,
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS pages (
      id SERIAL PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Route' CHECK (category IN ('City', 'Route', 'Service', 'Landing Page')),
      short_description TEXT NOT NULL,
      main_heading TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      featured_image TEXT NOT NULL DEFAULT '/images/city_transfer.jpg',
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      seo_keywords TEXT NOT NULL DEFAULT '',
      display_order INTEGER NOT NULL DEFAULT 0,
      is_published BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS nav_items (
      id SERIAL PRIMARY KEY,
      label TEXT NOT NULL,
      href TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0,
      is_visible BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS leads (
      id SERIAL PRIMARY KEY,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL DEFAULT '',
      customer_phone TEXT NOT NULL,
      form_type TEXT NOT NULL,
      submitted_data JSONB NOT NULL DEFAULT '{}'::jsonb,
      source_page TEXT NOT NULL DEFAULT '/',
      status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Follow-up Required', 'Converted', 'Not Interested', 'Closed')),
      admin_notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
    CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_vehicles_pub_type ON vehicles(type, is_published, display_order);
    CREATE INDEX IF NOT EXISTS idx_blogs_status_created ON blogs(status, created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_pages_pub_order ON pages(is_published, display_order);
    CREATE INDEX IF NOT EXISTS idx_gallery_pub_order ON gallery_images(is_published, display_order);

    CREATE TABLE IF NOT EXISTS email_settings (
      id INTEGER PRIMARY KEY DEFAULT 1,
      smtp_host TEXT NOT NULL DEFAULT '',
      smtp_port INTEGER NOT NULL DEFAULT 587,
      smtp_secure BOOLEAN NOT NULL DEFAULT FALSE,
      smtp_user TEXT NOT NULL DEFAULT '',
      smtp_pass TEXT NOT NULL DEFAULT '',
      from_email TEXT NOT NULL DEFAULT '',
      from_name TEXT NOT NULL DEFAULT 'AST Solutions',
      admin_notification_email TEXT NOT NULL DEFAULT '',
      enable_admin_email BOOLEAN NOT NULL DEFAULT TRUE,
      enable_customer_email BOOLEAN NOT NULL DEFAULT TRUE,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS email_logs (
      id SERIAL PRIMARY KEY,
      lead_id INTEGER REFERENCES leads(id) ON DELETE CASCADE,
      recipient_email TEXT NOT NULL,
      email_type TEXT NOT NULL CHECK (email_type IN ('admin_notification', 'customer_confirmation', 'test')),
      subject TEXT NOT NULL,
      delivery_status TEXT NOT NULL CHECK (delivery_status IN ('sent', 'failed', 'skipped')),
      retry_count INTEGER NOT NULL DEFAULT 0,
      error_message TEXT NOT NULL DEFAULT '',
      sent_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  // Seed initial admin user if none exists
  const adminCount = await query<{ count: string }>("SELECT COUNT(*) FROM admin_users");
  if (parseInt(adminCount.rows[0]?.count || "0", 10) === 0) {
    const email = (process.env.ADMIN_EMAIL || "admin@astsolutions.com").toLowerCase();
    const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";
    const hash = await hashPassword(password);
    await query(
      "INSERT INTO admin_users (email, password_hash, name) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING",
      [email, hash, "AST Admin"]
    );
  }

  // Seed website settings if empty
  const settingsCount = await query<{ count: string }>("SELECT COUNT(*) FROM website_settings");
  if (parseInt(settingsCount.rows[0]?.count || "0", 10) === 0) {
    await query(
      `INSERT INTO website_settings (id, company_name, founder_name, primary_phone, secondary_phone, whatsapp_number, email, branch_email, head_address, branch_address)
       VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (id) DO NOTHING`,
      [
        SITE_CONFIG.name,
        SITE_CONFIG.founder,
        SITE_CONFIG.primaryPhone,
        SITE_CONFIG.secondaryPhone,
        SITE_CONFIG.whatsappNumber,
        SITE_CONFIG.emails.head,
        SITE_CONFIG.emails.branchRaw,
        SITE_CONFIG.offices.head.address,
        SITE_CONFIG.offices.branch.address,
      ]
    );
  }

  // Seed blogs if empty
  const blogsCount = await query<{ count: string }>("SELECT COUNT(*) FROM blogs");
  if (parseInt(blogsCount.rows[0]?.count || "0", 10) === 0) {
    for (const b of BLOGS) {
      await query(
        `INSERT INTO blogs (slug, title, short_description, content, featured_image, author, status)
         VALUES ($1, $2, $3, $4, $5, $6, 'published') ON CONFLICT (slug) DO NOTHING`,
        [b.slug, b.title, b.excerpt, b.content.join("\n\n"), b.image, b.author]
      );
    }
  }

  // Seed vehicles if empty
  const vehiclesCount = await query<{ count: string }>("SELECT COUNT(*) FROM vehicles");
  if (parseInt(vehiclesCount.rows[0]?.count || "0", 10) === 0) {
    for (let i = 0; i < VEHICLES.length; i++) {
      const v = VEHICLES[i];
      await query(
        `INSERT INTO vehicles (type, slug, name, category, short_description, full_description, seating_capacity, luggage_capacity, price_per_km, image_url, features, display_order, is_published)
         VALUES ($1, $2, $3, $4, $5, $5, $6, $7, $8, $9, $10, $11, TRUE) ON CONFLICT (slug) DO NOTHING`,
        [
          v.type,
          v.slug,
          v.title,
          v.category,
          v.description,
          v.passengers,
          v.bags,
          v.price,
          v.image,
          v.features,
          i,
        ]
      );
    }
  }

  // Seed pages (services & routes) if empty
  const pagesCount = await query<{ count: string }>("SELECT COUNT(*) FROM pages");
  if (parseInt(pagesCount.rows[0]?.count || "0", 10) === 0) {
    for (let i = 0; i < ALL_SERVICES.length; i++) {
      const s = ALL_SERVICES[i];
      await query(
        `INSERT INTO pages (slug, title, category, short_description, main_heading, featured_image, display_order, is_published)
         VALUES ($1, $2, 'Service', $3, $2, $4, $5, TRUE) ON CONFLICT (slug) DO NOTHING`,
        [s.slug, s.title, s.shortDesc, s.heroImage, i]
      );
    }
  }

  // Seed nav items if empty
  const navCount = await query<{ count: string }>("SELECT COUNT(*) FROM nav_items");
  if (parseInt(navCount.rows[0]?.count || "0", 10) === 0) {
    const defaults = [
      ["Home", "/"],
      ["About", "/about"],
      ["Cars", "/cars"],
      ["Tempo", "/tempo"],
      ["Urbania", "/urbania"],
      ["Services", "/services"],
      ["Gallery", "/gallery"],
      ["Blogs", "/blogs"],
      ["Contact", "/contact"],
    ];
    for (let i = 0; i < defaults.length; i++) {
      await query(
        "INSERT INTO nav_items (label, href, display_order, is_visible) VALUES ($1, $2, $3, TRUE)",
        [defaults[i][0], defaults[i][1], i]
      );
    }
  }

  // Seed gallery_images if empty
  const galleryCount = await query<{ count: string }>("SELECT COUNT(*) FROM gallery_images");
  if (parseInt(galleryCount.rows[0]?.count || "0", 10) === 0) {
    const manifest = getGalleryManifest();
    for (let i = 0; i < manifest.length; i++) {
      const img = manifest[i];
      await query(
        `INSERT INTO gallery_images (title, description, category, image_url, display_order, is_published)
         VALUES ($1, $2, 'Fleet', $3, $4, TRUE)`,
        [img.alt, img.alt, img.src, i]
      );
    }
  }

  // Seed email settings if empty
  const emailCount = await query<{ count: string }>("SELECT COUNT(*) FROM email_settings");
  if (parseInt(emailCount.rows[0]?.count || "0", 10) === 0) {
    await query(
      `INSERT INTO email_settings (id, smtp_host, smtp_port, smtp_secure, smtp_user, smtp_pass, from_email, from_name, admin_notification_email)
       VALUES (1, $1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING`,
      [
        process.env.SMTP_HOST || "",
        parseInt(process.env.SMTP_PORT || "587", 10),
        process.env.SMTP_SECURE === "true",
        process.env.SMTP_USER || "",
        process.env.SMTP_PASS || "",
        process.env.SMTP_FROM_EMAIL || "",
        process.env.SMTP_FROM_NAME || "AST Solutions",
        process.env.ADMIN_NOTIFICATION_EMAIL || SITE_CONFIG.emails.head,
      ]
    );
  }

  schemaInitialized = true;
  return true;
}
