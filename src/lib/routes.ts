export interface RouteItem {
  title: string;
  slug: string;
  capacityGroup: "6-9 Seater" | "10-12 Seater" | "13-15 Seater";
  city: "Delhi" | "Ghaziabad" | "Bangalore" | "Chennai" | "Chandigarh" | "Jaipur" | "Rishikesh" | "Pan India";
  vehicleType: "Tempo Traveller" | "Innova / Car" | "Bus / Mini Bus";
}

export const RAW_ROUTES = [
  "6 Seater Tempo Traveller on Rent",
  "6 Seater Traveller in Delhi",
  "7 Seater Car Booking in Delhi",
  "7 Seater Car for Rent in Delhi",
  "7 Seater Car on Rent in Delhi",
  "7 Seater Innova on Rent",
  "7 Seater Luxury Tempo Traveller",
  "7 Seater Tempo Traveller in Delhi",
  "8 Seater Car Rental in Delhi",
  "8 Seater Taxi on Rent",
  "8 Seater Innova on Rent in Delhi",
  "8 Seater Luxury Tempo Traveller on Rent",
  "9 Seater Cab in Ghaziabad",
  "9 Seater Car Booking in Delhi",
  "9 Seater Car for Rent in Bangalore",
  "9 Seater Car Taxi in Chennai",
  "10 Seater Cab Booking in Delhi",
  "10 Seater Mini Bus for Rent",
  "10 Seater Tempo Traveller on Rent in Delhi",
  "10 Seater Bus Rental in Delhi",
  "11 Seater Mini Bus Hire",
  "11 Seater Tempo Traveller on Rent",
  "11 Seater Bus on Rent",
  "11 Seater Car Rental",
  "12 Seater AC Tempo Traveller",
  "12 Seater Bus Rent",
  "12 Seater Cab in Ghaziabad",
  "12 Seater Car Booking",
  "12 Seater Tempo Traveller in Chandigarh",
  "12 Seater Tempo Traveller Delhi to Rishikesh",
  "12 Seater Tempo Traveller Hire in Jaipur",
  "12 Seater Tempo Traveller Near Me",
  "13 Seater Tempo Traveller",
  "13 Seater Traveller Booking",
  "13 Seater Traveller on Rent",
  "14 Seat Traveller on Rent",
  "14 Seater Bus on Rent",
  "14 Seater Car for Rent in Delhi",
  "14 Seater Tempo Traveller on Rent",
  "15 Seater Bus in Ghaziabad",
  "15 Seater Bus on Rent",
  "15 Seater Force Traveller on Rent",
  "15 Seater Luxury Tempo Traveller on Rent",
  "15 Seater Tempo Traveller on Rent in Delhi",
] as const;

export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function inferCapacityGroup(title: string): RouteItem["capacityGroup"] {
  const match = title.match(/^(\d+)/);
  const num = match ? parseInt(match[1], 10) : 9;
  if (num <= 9) return "6-9 Seater";
  if (num <= 12) return "10-12 Seater";
  return "13-15 Seater";
}

function inferCity(title: string): RouteItem["city"] {
  const lower = title.toLowerCase();
  if (lower.includes("rishikesh")) return "Rishikesh";
  if (lower.includes("ghaziabad")) return "Ghaziabad";
  if (lower.includes("bangalore")) return "Bangalore";
  if (lower.includes("chennai")) return "Chennai";
  if (lower.includes("chandigarh")) return "Chandigarh";
  if (lower.includes("jaipur")) return "Jaipur";
  if (lower.includes("delhi")) return "Delhi";
  return "Pan India";
}

function inferVehicleType(title: string): RouteItem["vehicleType"] {
  const lower = title.toLowerCase();
  if (lower.includes("bus")) return "Bus / Mini Bus";
  if (lower.includes("traveller") || lower.includes("traveler")) return "Tempo Traveller";
  return "Innova / Car";
}

export const ROUTES: RouteItem[] = RAW_ROUTES.map((title) => ({
  title,
  slug: toSlug(title),
  capacityGroup: inferCapacityGroup(title),
  city: inferCity(title),
  vehicleType: inferVehicleType(title),
}));
