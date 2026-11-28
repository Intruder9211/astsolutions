import { whatsappLink } from "./site-config";

export type VehicleCategory = "car" | "tempo" | "urbania";

export interface Vehicle {
  id: string;
  slug: string;
  type: VehicleCategory;
  category: string;
  title: string;
  price: string;
  passengers: string;
  bags: string;
  description: string;
  features: string[];
  image: string;
  whatsappText: string;
  whatsappUrl: string;
  todoNote?: string;
}

export const VEHICLES: Vehicle[] = [
  // 6 Cars
  {
    id: "car-001",
    slug: "swift-dzire",
    type: "car",
    category: "SEDAN / COMPACT",
    title: "SWIFT DZIRE",
    price: "₹11 / KM",
    passengers: "4 Passengers",
    bags: "2 Large Bags",
    description:
      "All vehicles are commercially licensed, GPS tracked, fully air-conditioned, and maintained to the highest hygiene standards.",
    features: ["4 Passengers", "2 Large Bags", "AC"],
    image: "/images/gallery/1.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Maruti Suzuki Swift Dzire",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Maruti Suzuki Swift Dzire"),
  },
  {
    id: "car-002",
    slug: "ertiga",
    type: "car",
    category: "MUV / FAMILY CAR",
    title: "ERTIGA",
    price: "₹14 / KM",
    passengers: "6 Passengers",
    bags: "3 Bags",
    description:
      "The perfect family MUV designed for comfort and space, offering a smooth highway ride and flexible 3rd-row seating for all your trips.",
    features: ["6 Passengers", "3 Bags", "Rear AC"],
    image: "/images/gallery/8.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Maruti Suzuki Ertiga",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Maruti Suzuki Ertiga"),
  },
  {
    id: "car-003",
    slug: "innova-crysta",
    type: "car",
    category: "LUXURY SUV",
    title: "INNOVA CRYSTA",
    price: "₹19 / KM",
    passengers: "7 Passengers",
    bags: "4 Bags",
    description:
      "Experience top luxury comfort with premium suspension, captain leather seats, and tri-zone climate control for an unmatched journey.",
    features: ["7 Passengers", "4 Bags", "Captain Seats"],
    image: "/images/gallery/9.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Toyota Innova Crysta",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Toyota Innova Crysta"),
  },
  {
    id: "car-004",
    slug: "innova-classic",
    type: "car",
    category: "PREMIUM MUV",
    title: "INNOVA (CLASSIC)",
    price: "₹17 / KM",
    passengers: "7 Passengers",
    bags: "3 Bags",
    description:
      "Highly reliable for long-distance travel, offering spacious boot space, dual AC, and driven by experienced chauffeurs.",
    features: ["7 Passengers", "3 Bags", "Dual AC"],
    image: "/images/gallery/10.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Toyota Innova (Classic)",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Toyota Innova (Classic)"),
  },
  {
    id: "car-005",
    slug: "etios",
    type: "car",
    category: "COMFORT SEDAN",
    title: "ETIOS",
    price: "₹11 / KM",
    passengers: "4 Passengers",
    bags: "3 Bags",
    description:
      "A comfort sedan with an extra-large boot and great fuel efficiency. Enjoy a clean cabin and a smooth city suspension.",
    features: ["4 Passengers", "3 Bags", "Clean Cabin"],
    image: "/images/gallery/3.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Toyota Etios",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Toyota Etios"),
  },
  {
    id: "car-006",
    slug: "tavera",
    type: "car",
    category: "STANDARD MPV",
    title: "TAVERA",
    price: "₹15 / KM",
    passengers: "8-9 Pax",
    bags: "4 Bags",
    description:
      "A budget-friendly option great for groups, featuring high ground clearance and rugged capabilities for hill driving.",
    features: ["8-9 Pax", "4 Bags", "Hill Ready"],
    image: "/images/gallery/12.webp",
    whatsappText: "Hello AST Cab, I would like to inquire about Chevrolet Tavera",
    whatsappUrl: whatsappLink("Hello AST Cab, I would like to inquire about Chevrolet Tavera"),
  },

  // 5 Tempo Travellers
  {
    id: "tempo-001",
    slug: "9-seater-maharaja",
    type: "tempo",
    category: "9 PASSENGERS + 1 DRIVER",
    title: "9 SEATER MAHARAJA",
    price: "₹24 / KM",
    passengers: "9 Passengers",
    bags: "8+ Bags",
    description:
      "Ultra-luxury 1x1 Maharaja captain seats with massive legroom, ideal for VIP delegates or intimate family vacations. Driver Allowance: ₹600 / Day",
    features: ["Pushback Reclining Seats", "Dual AC", "Charging Points"],
    image: "/images/1.png",
    whatsappText: "Hello AST Cab, I want to inquire about the 9 Seater Maharaja Luxury",
    whatsappUrl: whatsappLink("Hello AST Cab, I want to inquire about the 9 Seater Maharaja Luxury"),
  },
  {
    id: "tempo-002",
    slug: "12-seater-tempo",
    type: "tempo",
    category: "12 PASSENGERS + 1 DRIVER",
    title: "12 SEATER TEMPO",
    price: "₹26 / KM",
    passengers: "12 Passengers",
    bags: "10+ Bags",
    description:
      "The most popular choice for weekend trips, family pilgrimages, and hill station tours like Shimla & Manali. Driver Allowance: ₹600 / Day",
    features: ["Pushback Reclining Seats", "Dual AC", "Charging Points"],
    image: "/images/2.png",
    whatsappText: "Hello AST Cab, I want to inquire about the 12 Seater Tempo Traveller",
    whatsappUrl: whatsappLink("Hello AST Cab, I want to inquire about the 12 Seater Tempo Traveller"),
  },
  {
    id: "tempo-003",
    slug: "16-seater-ac-tempo",
    type: "tempo",
    category: "16 PASSENGERS + 1 DRIVER",
    title: "16 SEATER AC TEMPO",
    price: "₹28 / KM",
    passengers: "16 Passengers",
    bags: "14+ Bags",
    description:
      "Spacious 2x1 seating layout with top roof carrier for excess luggage and dual high-capacity AC cooling. Driver Allowance: ₹700 / Day",
    features: ["Pushback Reclining Seats", "Dual AC", "Charging Points"],
    image: "/images/3.png",
    whatsappText: "Hello AST Cab, I want to inquire about the 16 Seater AC Tempo Traveller",
    whatsappUrl: whatsappLink("Hello AST Cab, I want to inquire about the 16 Seater AC Tempo Traveller"),
  },
  {
    id: "tempo-004",
    slug: "20-seater-ac-tempo",
    type: "tempo",
    category: "20 PASSENGERS + 1 DRIVER",
    title: "20 SEATER AC TEMPO",
    price: "₹32 / KM",
    passengers: "20 Passengers",
    bags: "18+ Bags",
    description:
      "Ideal for wedding guest logistics, school picnics, and large group pilgrimage yatras across India. Driver Allowance: ₹800 / Day",
    features: ["Pushback Reclining Seats", "Dual AC", "Charging Points"],
    image: "/images/4.png",
    whatsappText: "Hello AST Cab, I want to inquire about the 20 Seater AC Tempo Traveller",
    whatsappUrl: whatsappLink("Hello AST Cab, I want to inquire about the 20 Seater AC Tempo Traveller"),
    todoNote: "TODO: Provide a distinct photo for 20-seater (currently shares /images/4.png with 26-seater).",
  },
  {
    id: "tempo-005",
    slug: "26-seater-tempo",
    type: "tempo",
    category: "26 PASSENGERS + 1 DRIVER",
    title: "26 SEATER TEMPO",
    price: "₹36 / KM",
    passengers: "26 Passengers",
    bags: "22+ Bags",
    description:
      "Maximum capacity mini-bus coach with comfortable pushback seats, music system, and large boot. Driver Allowance: ₹800 / Day",
    features: ["Pushback Reclining Seats", "Dual AC", "Charging Points"],
    image: "/images/4.png",
    whatsappText: "Hello AST Cab, I want to inquire about the 26 Seater Tempo Traveller",
    whatsappUrl: whatsappLink("Hello AST Cab, I want to inquire about the 26 Seater Tempo Traveller"),
    todoNote: "TODO: Provide a distinct photo for 26-seater (currently shares /images/4.png with 20-seater).",
  },

  // 3 Urbania Coaches
  {
    id: "urbania-001",
    slug: "10-seater-ultra-luxury-urbania",
    type: "urbania",
    category: "10 PASSENGERS + 1 CHAUFFEUR",
    title: "10 SEATER ULTRA-LUXURY",
    price: "₹40 / KM",
    passengers: "10 Passengers",
    bags: "10+ Bags",
    description:
      "Executive captain recliners, custom ambient starlight ceiling, extra leg space, and massive boot for heavy international luggage. Driver Allowance: ₹800 / Day",
    features: ["Aircraft AC Louvers", "Panoramic Tinted Glass", "Starlight Ceiling"],
    image: "/images/1_1.png",
    whatsappText: "Hello AST Cab, I am interested in 10 Seater Ultra-Luxury Urbania",
    whatsappUrl: whatsappLink("Hello AST Cab, I am interested in 10 Seater Ultra-Luxury Urbania"),
  },
  {
    id: "urbania-002",
    slug: "13-seater-vip-urbania",
    type: "urbania",
    category: "13 PASSENGERS + 1 CHAUFFEUR",
    title: "13 SEATER VIP URBANIA",
    price: "₹38 / KM",
    passengers: "13 Passengers",
    bags: "12+ Bags",
    description:
      "The balanced sweet spot for corporate business groups, overseas delegates, and family vacation tours. Driver Allowance: ₹800 / Day",
    features: ["Aircraft AC Louvers", "Panoramic Tinted Glass", "VIP Comfort"],
    image: "/images/2_1.png",
    whatsappText: "Hello AST Cab, I am interested in 13 Seater VIP Urbania",
    whatsappUrl: whatsappLink("Hello AST Cab, I am interested in 13 Seater VIP Urbania"),
  },
  {
    id: "urbania-003",
    slug: "17-seater-executive-urbania",
    type: "urbania",
    category: "16-17 PASSENGERS + 1 CHAUFFEUR",
    title: "17 SEATER EXECUTIVE",
    price: "₹35 / KM",
    passengers: "16-17 Passengers",
    bags: "15+ Bags",
    description:
      "Maximum capacity without losing luxury. Aircraft overhead AC louvers, reading lights, and premium leatherette seats. Driver Allowance: ₹800 / Day",
    features: ["Aircraft AC Louvers", "Panoramic Tinted Glass", "Leatherette Seats"],
    image: "/images/3_1.png",
    whatsappText: "Hello AST Cab, I am interested in 17 Seater Executive Urbania",
    whatsappUrl: whatsappLink("Hello AST Cab, I am interested in 17 Seater Executive Urbania"),
  },
];

export const CARS = VEHICLES.filter((v) => v.type === "car");
export const TEMPOS = VEHICLES.filter((v) => v.type === "tempo");
export const URBANIAS = VEHICLES.filter((v) => v.type === "urbania");
