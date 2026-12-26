import { CLOUDINARY_BASE } from "@/lib/constants";

export type VenueCategory = "food-drinks" | "beach-clubs" | "nightlife" | "experiences";
export type PublicationStatus = "published" | "draft" | "pending";
export type VerificationStatus = "verified" | "unverified" | "demo";

export interface MediaSlot {
  hero?: string;
  gallery?: string[];
  logo?: string;
  avatar?: string;
}

export type ActivityType =
  | "cocktail-masterclass"
  | "brunch"
  | "bbq"
  | "private-boat"
  | "boat-party"
  | "jet-ski"
  | "nightlife-package"
  | "beach-club-day"
  | "stag-package"
  | "hen-package"
  | "birthday-group"
  | "sunset-cruise"
  | "water-sports"
  | "cultural-tour"
  | "wellness";

export interface SupplierSlot {
  activityType: ActivityType;
  label: string;
  description: string;
  category: VenueCategory;
  groupFriendly: boolean;
  minParticipants?: number;
  maxParticipants?: number;
  duration?: string;
  seasonalAvailability?: string;
  status: "available" | "reserved" | "coming-soon";
}

export const ACTIVITY_TYPES: { id: ActivityType; label: string; category: VenueCategory }[] = [
  { id: "cocktail-masterclass", label: "Cocktail Masterclass", category: "food-drinks" },
  { id: "brunch", label: "Brunch Experience", category: "food-drinks" },
  { id: "bbq", label: "BBQ & Grill", category: "food-drinks" },
  { id: "private-boat", label: "Private Boat Charter", category: "experiences" },
  { id: "boat-party", label: "Boat Party", category: "experiences" },
  { id: "jet-ski", label: "Jet Ski", category: "experiences" },
  { id: "nightlife-package", label: "Nightlife Package", category: "nightlife" },
  { id: "beach-club-day", label: "Beach Club Day Pass", category: "beach-clubs" },
  { id: "stag-package", label: "Stag Weekend", category: "experiences" },
  { id: "hen-package", label: "Hen Weekend", category: "experiences" },
  { id: "birthday-group", label: "Birthday Group", category: "experiences" },
  { id: "sunset-cruise", label: "Sunset Cruise", category: "experiences" },
  { id: "water-sports", label: "Water Sports", category: "experiences" },
  { id: "cultural-tour", label: "Cultural Tour", category: "experiences" },
  { id: "wellness", label: "Wellness & Spa", category: "experiences" },
];

export interface PreviewVenue {
  slug: string;
  name: string;
  category: VenueCategory;
  tagline: string;
  description: string;
  location: string;
  image: string;
  media?: MediaSlot;
  tags: string[];
  featured?: boolean;
  editorial?: boolean;
  groupFriendly?: boolean;
  groupTypes?: string[];
  status?: PublicationStatus;
  verification?: VerificationStatus;
  requestable?: boolean;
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
  { id: "all" as const, label: "All" },
  { id: "beach-clubs" as const, label: "Beach & Sea" },
  { id: "food-drinks" as const, label: "Food & Drinks" },
  { id: "nightlife" as const, label: "Nightlife" },
  { id: "experiences" as const, label: "Experiences" },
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

export function img(publicId: string, w = 800, h?: number, cloudName?: string): string {
  const transforms = h
    ? `w_${w},h_${h},c_fill,q_auto,f_auto`
    : `w_${w},q_auto,f_auto`;
  const base = cloudName
    ? `https://res.cloudinary.com/${cloudName}/image/upload`
    : CLOUDINARY_BASE;
  return `${base}/${transforms}/${publicId}`;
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

export const GROUP_TYPES = [
  { id: "stag", label: "Stag Party" },
  { id: "hen", label: "Hen Party" },
  { id: "birthday", label: "Birthday" },
  { id: "friends", label: "Friends Holiday" },
  { id: "private", label: "Private Group" },
] as const;

export type GroupType = (typeof GROUP_TYPES)[number]["id"];

export interface HiddenGem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  cloudName?: string;
  collection: "beaches" | "mountains" | "sunsets" | "palma" | "restaurants";
}

export const HIDDEN_GEMS: HiddenGem[] = [
  {
    slug: "calo-des-moro",
    name: "Calo des Moro",
    tagline: "A secluded turquoise cove",
    description:
      "One of Mallorca's most beautiful hidden beaches, tucked between dramatic cliffs with crystal-clear turquoise water. Arrive early for the best spots.",
    image: "v1797797707/DC645AB5-246C-40DD-A069-2916400F193E-48BB5C06-315D-4BC0-938F-70EA2CFE45D1_gglckw.jpg",
    cloudName: "dqje367sj",
    collection: "beaches",
  },
  {
    slug: "sa-calobra",
    name: "Sa Calobra",
    tagline: "Where the mountains meet the sea",
    description:
      "A remote beach at the mouth of the Torrent de Pareis gorge, reached by one of the most spectacular drives in Europe.",
    image: "v1797797558/IMG_7345_vneuah.jpg",
    cloudName: "dqje367sj",
    collection: "mountains",
  },
  {
    slug: "cap-de-formentor",
    name: "Cap de Formentor",
    tagline: "The meeting point of the winds",
    description:
      "The dramatic northernmost point of Mallorca offers breathtaking cliff views, a historic lighthouse, and unforgettable sunsets.",
    image: "v1797797584/IMG_2397_sc6aem.jpg",
    cloudName: "dqje367sj",
    collection: "sunsets",
  },
  {
    slug: "santa-catalina",
    name: "Santa Catalina",
    tagline: "Palma's vibrant local quarter",
    description:
      "A colorful neighborhood in Palma filled with independent restaurants, rooftop bars, and a genuine local atmosphere away from the tourist crowds.",
    image: "v1797797628/IMG_3190_bsfqjj.jpg",
    cloudName: "dqje367sj",
    collection: "palma",
  },
];

export function getHiddenGems(): HiddenGem[] {
  return HIDDEN_GEMS;
}

export interface Collection {
  id: string;
  name: string;
  image: string;
}

export const COLLECTIONS: Collection[] = [
  {
    id: "hidden-beaches",
    name: "Hidden Beaches",
    image: "v1774300401/36_slsjr4.png",
  },
  {
    id: "mountain",
    name: "Mountain Spots",
    image: "v1774372350/IMG_0865_2_e1vrii.heic",
  },
  {
    id: "sunset",
    name: "Sunset Spots",
    image: "v1774372685/25C5332F-2027-4A9D-A685-912D9C01EAF7_lh7dna.jpg",
  },
  {
    id: "palma",
    name: "Palma City",
    image: "v1774300268/52_tfltdz.jpg",
  },
  {
    id: "restaurants",
    name: "Restaurants",
    image: "v1774300331/__-_2026-02-28T111918.026_syiynn.jpg",
  },
];

export interface Partner {
  name: string;
  logo: string;
}

export const PARTNERS: Partner[] = [
  { name: "MCP", logo: "v1774302013/44_ynjvv7.png" },
  { name: "Sea Moments", logo: "v1774302017/45_t8pli3.png" },
  { name: "Panama Jack", logo: "v1774302013/40_uhkdnr.png" },
  { name: "Red Lion", logo: "v1774302013/41_aar27l.png" },
  { name: "BCM", logo: "v1774302013/42_yb023k.png" },
  { name: "Gringos", logo: "v1774302013/39_il5qvv.png" },
  { name: "Social Club", logo: "v1774302014/43_vwzc9y.png" },
];

export interface ExpenseEntry {
  id: string;
  description: string;
  amountCents: number;
  payer: string;
  participants: string[];
  date: string;
}

export interface ExpenseState {
  members: string[];
  expenses: ExpenseEntry[];
  currency: "EUR";
}

export function calculateBalances(state: ExpenseState): Map<string, number> {
  const balances = new Map<string, number>();
  for (const m of state.members) balances.set(m, 0);

  for (const exp of state.expenses) {
    const n = exp.participants.length;
    if (n === 0) continue;
    const share = Math.floor(exp.amountCents / n);
    const remainder = exp.amountCents - share * n;

    balances.set(exp.payer, (balances.get(exp.payer) ?? 0) + exp.amountCents);

    for (let i = 0; i < n; i++) {
      const p = exp.participants[i];
      const owed = share + (i < remainder ? 1 : 0);
      balances.set(p, (balances.get(p) ?? 0) - owed);
    }
  }
  return balances;
}

export function formatCents(cents: number): string {
  const abs = Math.abs(cents);
  const euros = Math.floor(abs / 100);
  const rest = abs % 100;
  const sign = cents < 0 ? "-" : "";
  return `${sign}${euros}.${String(rest).padStart(2, "0")}`;
}
