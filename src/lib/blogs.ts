export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  content: string[];
  // TODO: Replace temporary fleet photos with dedicated editorial photography (see /VERIFY.md)
}

export const BLOGS: BlogPost[] = [
  {
    slug: "tempo-traveler-group-trips",
    title: "Why Tempo Travelers Are Perfect for Group Trips",
    date: "10 Oct 2026",
    readTime: "4 min read",
    author: "AST Solutions",
    image: "/images/gallery/46.webp",
    excerpt:
      "Discover the unparalleled comfort and convenience of booking a Tempo Traveler for your next family vacation or corporate outing. From spacious seating to ample luggage room, here is everything you need to know.",
    content: [
      "Discover the unparalleled comfort and convenience of booking a Tempo Traveler for your next family vacation or corporate outing. From spacious seating to ample luggage room, here is everything you need to know.",
      "Tempo travelers provide a unique combination of personal space and group togetherness. Whether you're navigating winding hill station roads or cruising down the highway, they offer safety, entertainment systems, and luxurious reclining seats.",
      "Instead of splitting into multiple cars and coordinating stops, everyone travels together in one climate-controlled cabin with dedicated luggage space and an experienced highway chauffeur.",
    ],
  },
  {
    slug: "weekend-getaways-from-delhi",
    title: "Top 5 Weekend Getaways from Delhi by Tempo Traveler",
    date: "12 Oct 2026",
    readTime: "5 min read",
    author: "AST Solutions",
    image: "/images/gallery/34.webp",
    excerpt:
      "Planning a quick escape from the city? Explore these top 5 destinations that are perfect for a weekend trip in a comfortable Tempo Traveler. Perfect for large groups and families.",
    content: [
      "Planning a quick escape from the city? Explore these top 5 destinations that are perfect for a weekend trip in a comfortable Tempo Traveler.",
      "1. Jaipur - The Pink City. 2. Agra - The City of Taj. 3. Rishikesh - For adventure seekers. 4. Manali - For snow lovers. 5. Shimla - The Queen of Hills.",
      "Traveling in a group makes these trips exponentially more fun and budget-friendly! With pushback reclining seats and dual AC, the journey becomes part of the celebration.",
    ],
  },
  {
    slug: "choosing-right-tempo-traveler",
    title: "How to Choose the Right Tempo Traveler Size",
    date: "15 Oct 2026",
    readTime: "4 min read",
    author: "AST Solutions",
    image: "/images/gallery/32.webp",
    excerpt:
      "9-seater, 12-seater, or 16-seater? Choosing the right size can make or break your group trip. Learn the differences and pick the best one for your travel needs.",
    content: [
      "9-seater, 12-seater, or 16-seater? Choosing the right size can make or break your group trip. Learn the differences and pick the best one for your travel needs.",
      "For small families, a 9-seater Maharaja Tempo Traveler offers ultra-luxury seats with generous legroom. For medium groups, a 12-seater is ideal for weekend getaways and hill stations.",
      "If you're traveling with extended family or a corporate group, a 16-seater ensures everyone travels together without feeling cramped, with ample roof-carrier and boot space for luggage.",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOGS.find((b) => b.slug === slug);
}
