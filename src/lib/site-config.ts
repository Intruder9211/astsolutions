export const SITE_CONFIG = {
  name: "AST Solutions",
  legalName: "AST Solutions",
  founder: "Mr. Shrawan Kumar",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://astsolutions-nine.vercel.app",
  primaryPhone: "+91-9717806764",
  primaryPhoneHref: "tel:+919717806764",
  secondaryPhone: "+91-9717102985",
  secondaryPhoneHref: "tel:+919717102985",
  landlineBranch: "+91-011-44789804",
  landlineBranchHref: "tel:01144789804",
  landlineHead: "0120-2821236",
  landlineHeadHref: "tel:01202821236",
  whatsappNumber: "919717806764",
  emails: {
    head: "promotions.ast@gmail.com",
    // TODO: Confirm valid email address with owner; "info.astcabdelhi.com" is malformed (missing @)
    branchRaw: "info.astcabdelhi.com",
  },
  offices: {
    branch: {
      title: "Branch Office",
      address: "Shop No. 15, Ground Floor, Masoodpur, Vasant Kunj, Delhi",
      phones: [
        { label: "+91-9717102985", href: "tel:+919717102985" },
        { label: "+91-011-44789804", href: "tel:01144789804" },
      ],
      email: "info.astcabdelhi.com", // rendered as plain text (malformed)
      mapsUrl: "https://maps.google.com/?q=Masoodpur+Vasant+Kunj+New+Delhi",
    },
    head: {
      title: "Head Office",
      address: "Shop No. 06, Anshul Satyam Building, Rajnagar, Ghaziabad",
      phones: [
        { label: "+91-9717806764", href: "tel:+919717806764" },
        { label: "0120-2821236", href: "tel:01202821236" },
      ],
      email: "promotions.ast@gmail.com",
      mapsUrl: "https://maps.google.com/?q=Rajnagar+Ghaziabad+Uttar+Pradesh",
    },
  },
  stats: [
    { value: 500, suffix: "+", label: "Premium Vehicles" },
    { value: 26, suffix: "+", label: "Years of Excellence" },
    { value: 92, suffix: "%", label: "Under 15m Pickups" },
    { value: 100, suffix: "%", label: "GPS Secured Rides" },
  ],
  serviceAreas: ["Delhi NCR", "Ghaziabad", "Noida", "Gurgaon"],
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/people/AST-Cab-Service/61571248317348/" },
    { name: "Instagram", href: "https://www.instagram.com/astcab_delhi/?hl=en" },
    { name: "X", href: "https://x.com/ASTGzb" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/ast-p-ltd/" },
    { name: "YouTube", href: "https://www.youtube.com/@ASTDelhi/videos" },
  ],
  copyright: "© 2026 AST Solutions. All Rights Reserved | Designed by AST Technologies",
} as const;

/**
 * Single helper for all WhatsApp inquiry links.
 * Uses encodeURIComponent so "&", spaces, and special characters never truncate messages.
 */
export function whatsappLink(text: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
