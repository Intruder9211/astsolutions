import { ROUTES, RouteItem } from "./routes";
import { whatsappLink } from "./site-config";

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  heroImage: string;
  category: string;
  whatsappUrl: string;
}

const CORE_SERVICES: ServiceItem[] = [
  {
    slug: "local-outstation-cab-service",
    title: "Local & Outstation Cab Service",
    shortDesc: "City rides, intercity trips and point-to-point transfers with verified drivers.",
    heroImage: "/images/city_transfer.jpg",
    category: "Cab Service",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about Local & Outstation Cab Service"),
  },
  {
    slug: "tempo-traveller-urbania",
    title: "Tempo Traveller & Urbania",
    shortDesc: "Comfortable vehicles for family tours, pilgrimages, corporate trips and group travel.",
    heroImage: "/images/gallery/46.webp",
    category: "Group Travel",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about Tempo Traveller & Urbania"),
  },
  {
    slug: "airport-railway-transfers",
    title: "Airport & Railway Transfers",
    shortDesc: "On-time airport and railway station pickup & drop services with professional drivers.",
    heroImage: "/images/airport_concierge.jpg",
    category: "Airport Transfer",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about Airport & Railway Transfers"),
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    shortDesc: "Dedicated business travel solutions with monthly billing and customized plans.",
    heroImage: "/images/corporate_travel.jpg",
    category: "Corporate",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about Corporate Travel"),
  },
  {
    slug: "wedding-event-cars",
    title: "Wedding & Event Cars",
    shortDesc: "Premium luxury cars and fleets for weddings, receptions and special occasions.",
    heroImage: "/images/wedding_fleet.jpg",
    category: "Events",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about Wedding & Event Cars"),
  },
  {
    slug: "12-seater-traveller",
    title: "12 Seater Tempo Traveller",
    shortDesc: "Spacious 12-seater AC Tempo Traveller for family tours, hill stations, and group trips.",
    heroImage: "/images/2.png",
    category: "Tempo Traveller",
    whatsappUrl: whatsappLink("Hello AST Solutions, I would like to inquire about 12 Seater Tempo Traveller"),
  },
];

function getHeroImageForRoute(route: RouteItem): string {
  if (route.vehicleType === "Bus / Mini Bus") return "/images/4.png";
  if (route.vehicleType === "Tempo Traveller") {
    if (route.title.includes("12")) return "/images/2.png";
    if (route.title.includes("16") || route.title.includes("15")) return "/images/3.png";
    return "/images/1.png";
  }
  return "/images/gallery/9.webp";
}

function formatTitleCase(text: string): string {
  return text.replace(/\bAc\b/g, "AC");
}

export const ALL_SERVICES: ServiceItem[] = [
  ...CORE_SERVICES,
  ...ROUTES.map((r) => {
    const cleanTitle = formatTitleCase(r.title);
    return {
      slug: r.slug,
      title: cleanTitle,
      shortDesc: `Reliable ${cleanTitle} with verified chauffeurs, GPS-secured rides, and transparent pricing across ${r.city}.`,
      heroImage: getHeroImageForRoute(r),
      category: r.vehicleType,
      whatsappUrl: whatsappLink(`Hello AST Solutions, I would like to inquire about ${cleanTitle}`),
    };
  }),
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return ALL_SERVICES.find((s) => s.slug === slug);
}

export function getRelatedServices(currentSlug: string, count = 3): ServiceItem[] {
  return ALL_SERVICES.filter((s) => s.slug !== currentSlug).slice(0, count);
}
