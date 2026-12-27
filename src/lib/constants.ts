export const WHATSAPP_NUMBER = "34644075065";

export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function whatsappLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const SITE_NAME = "Mallorca as Local";

export const SITE_DESCRIPTION = "Discover Mallorca like a local — curated experiences, hidden gems, and insider recommendations";

export const CLOUDINARY_CLOUD = "dxhef6dju";

export const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload`;

export function cloudinaryUrl(
  publicId: string,
  transforms?: string
): string {
  const t = transforms || "f_auto,q_auto,w_800";
  return `${CLOUDINARY_BASE}/${t}/${publicId}`;
}

export const CATEGORIES = [
  "food-drinks",
  "beach-clubs",
  "nightlife",
  "experiences",
  "explore",
  "events",
] as const;
