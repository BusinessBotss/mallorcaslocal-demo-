import { CLOUDINARY_BASE } from "@/lib/constants";

export interface PreviewVenue {
  slug: string;
  name: string;
  category: "food-drinks" | "beach-clubs" | "nightlife" | "experiences";
  tagline: string;
  description: string;
  location: string;
  image: string;
  tags: string[];
  featured?: boolean;
  editorial?: boolean;
  groupFriendly?: boolean;
}

export const VENUES: PreviewVenue[] = [
  {
    slug: "jet-ski-tour",
    name: "Jet Ski Tour",
    category: "experiences",
    tagline: "Ride the Mediterranean waves",
    description:
      "Experience the thrill of jet skiing along Mallorca's stunning coastline. Multiple routes available from beginner-friendly to advanced adventures.",
    location: "Magaluf",
    image: "v1774107976/5_d0638s.png",
    tags: ["water-sports", "adventure", "outdoor"],
    featured: true,
    groupFriendly: true,
  },
  {
    slug: "boat-rental",
    name: "Boat Rental",
    category: "experiences",
    tagline: "Your own private boat adventure",
    description:
      "Rent a boat and explore Mallorca's hidden coves, crystal-clear waters, and dramatic coastline at your own pace.",
    location: "Magaluf",
    image: "v1774300395/8_gf0yft.png",
    tags: ["water-sports", "rental", "outdoor"],
    featured: true,
    groupFriendly: true,
  },
  {
    slug: "barbuda-beach",
    name: "Barbuda Beach",
    category: "beach-clubs",
    tagline: "Mediterranean beachfront dining & vibes",
    description:
      "A stunning beachfront venue offering Mediterranean cuisine with panoramic sea views. Perfect for sunset cocktails and long lunches.",
    location: "Magaluf",
    image: "v1774302220/Screenshot_2026-03-23_at_22.43.25_i6psxa.png",
    tags: ["beachfront", "dining", "cocktails"],
    featured: true,
    groupFriendly: true,
  },
  {
    slug: "beach-club-folies",
    name: "Beach Club Folies",
    category: "beach-clubs",
    tagline: "Premium beach club experience",
    description:
      "An exclusive beach club offering premium service, curated music, and an unbeatable beachfront atmosphere.",
    location: "Magaluf",
    image: "v1774300401/15_rvbkq8.png",
    tags: ["premium", "music", "cocktails"],
    groupFriendly: true,
  },
  {
    slug: "bcm-nightlife",
    name: "BCM Nightlife",
    category: "nightlife",
    tagline: "Mallorca's legendary mega-club",
    description:
      "One of Europe's largest nightclubs, BCM has been the heart of Magaluf nightlife for decades with world-class DJs and unforgettable nights.",
    location: "Magaluf",
    image: "v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png",
    tags: ["club", "dj", "nightlife"],
    featured: true,
    groupFriendly: true,
  },
  {
    slug: "social-club",
    name: "Social Club",
    category: "nightlife",
    tagline: "Where locals meet and the night begins",
    description:
      "A vibrant social hub with great cocktails, live events, and a welcoming atmosphere that brings people together.",
    location: "Magaluf",
    image: "v1774107977/4_ykfzz0.png",
    tags: ["bar", "social", "cocktails"],
    groupFriendly: true,
  },
  {
    slug: "panama-jack",
    name: "Panama Jack",
    category: "food-drinks",
    tagline: "Tropical flavors in a relaxed setting",
    description:
      "A laid-back venue serving tropical-inspired cuisine and creative cocktails in a warm, inviting atmosphere.",
    location: "Magaluf",
    image: "v1774372179/1-scaled.jpg_ag1v3h.webp",
    tags: ["restaurant", "cocktails", "casual"],
    editorial: true,
  },
  {
    slug: "red-lion",
    name: "Red Lion",
    category: "food-drinks",
    tagline: "Classic pub atmosphere with a Mallorca twist",
    description:
      "A well-loved local meeting point combining classic pub comfort with live sports and great food.",
    location: "Magaluf",
    image: "v1774372174/IMG_5686_i8hxqh.jpg",
    tags: ["pub", "sports", "food"],
    editorial: true,
  },
  {
    slug: "gringos-bingos",
    name: "Gringos Bingos",
    category: "nightlife",
    tagline: "The wildest night out in Magaluf",
    description:
      "An iconic Magaluf entertainment experience with live shows, games, and an electric party atmosphere.",
    location: "Magaluf",
    image: "v1774372793/e1_wytmwc.webp",
    tags: ["entertainment", "shows", "nightlife"],
    groupFriendly: true,
  },
  {
    slug: "sunsets-heatwave-boat",
    name: "Sunsets Heatwave Boat",
    category: "experiences",
    tagline: "Sunset boat parties on the Mediterranean",
    description:
      "The ultimate sunset experience — cruise along Mallorca's coastline with music, drinks, and unforgettable views.",
    location: "Magaluf",
    image: "v1774107981/6_iivrjt.png",
    tags: ["boat", "sunset", "party"],
    featured: true,
    groupFriendly: true,
  },
  {
    slug: "tabana",
    name: "Tabana",
    category: "nightlife",
    tagline: "Upscale nightlife in the heart of Magaluf",
    description:
      "A premium nightlife venue offering a sophisticated atmosphere, top DJs, and an exclusive experience.",
    location: "Magaluf",
    image: "v1774300400/13_ztcm3p.png",
    tags: ["club", "premium", "nightlife"],
    groupFriendly: true,
  },
  {
    slug: "shisha-lounge",
    name: "Shisha Lounge",
    category: "food-drinks",
    tagline: "Relax with premium shisha and cocktails",
    description:
      "A relaxed, atmospheric lounge offering premium shisha, creative cocktails, and a chill Mediterranean vibe.",
    location: "Magaluf",
    image: "v1774107980/10_gojczo.png",
    tags: ["lounge", "shisha", "cocktails"],
  },
  {
    slug: "mcp-club-pass",
    name: "MCP Club Pass",
    category: "nightlife",
    tagline: "Your all-access pass to Magaluf nightlife",
    description:
      "An all-inclusive nightlife pass providing access to multiple venues and exclusive deals across Magaluf's best spots.",
    location: "Magaluf",
    image: "v1774365725/IMG_5725_hssktr.jpg",
    tags: ["pass", "nightlife", "all-access"],
    groupFriendly: true,
  },
];

export const CATEGORIES = [
  { id: "all" as const, label: "All", icon: "✦" },
  { id: "beach-clubs" as const, label: "Beach & Sea", icon: "☀" },
  { id: "food-drinks" as const, label: "Food & Drinks", icon: "🍽" },
  { id: "nightlife" as const, label: "Nightlife", icon: "🌙" },
  { id: "experiences" as const, label: "Experiences", icon: "⚡" },
];

export const DISCOVERY_INTENTS = [
  {
    id: "beach-clubs",
    label: "Beach & Sea",
    image: "v1774302220/Screenshot_2026-03-23_at_22.43.25_i6psxa.png",
  },
  {
    id: "food-drinks",
    label: "Food & Drinks",
    image: "v1774372179/1-scaled.jpg_ag1v3h.webp",
  },
  {
    id: "nightlife",
    label: "Nightlife",
    image: "v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png",
  },
  {
    id: "experiences",
    label: "Experiences",
    image: "v1774107976/5_d0638s.png",
  },
];

export function img(publicId: string, w = 800, h?: number): string {
  const transforms = h
    ? `w_${w},h_${h},c_fill,q_auto,f_auto`
    : `w_${w},q_auto,f_auto`;
  return `${CLOUDINARY_BASE}/${transforms}/${publicId}`;
}

export function getVenuesByCategory(category: string): PreviewVenue[] {
  if (category === "all") return VENUES;
  return VENUES.filter((v) => v.category === category);
}

export function getFeatured(): PreviewVenue[] {
  return VENUES.filter((v) => v.featured);
}

export function getGroupFriendly(): PreviewVenue[] {
  return VENUES.filter((v) => v.groupFriendly);
}

export function getVenue(slug: string): PreviewVenue | undefined {
  return VENUES.find((v) => v.slug === slug);
}
