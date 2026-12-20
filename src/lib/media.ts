import type { Locale } from "@/lib/i18n/config";
import type { VenueCategory } from "@/types";

const CLOUDINARY_CLOUD = "dxhef6dju";
const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload`;

export const PLACEHOLDER_IMAGE = `${CLOUDINARY_BASE}/f_auto,q_auto,w_800/mallorca/placeholder`;

export interface MediaItem {
  id: string;
  src: string;
  alt: Record<Locale, string>;
  aspectRatio: string;
  focalPoint?: { x: number; y: number };
  category?: VenueCategory;
  venueSlug?: string;
  gallery?: string;
  priority?: number;
  status: "published" | "draft";
}

interface CloudinaryOptions {
  width?: number;
  height?: number;
  format?: string;
  quality?: string;
}

export function cloudinaryUrl(
  publicId: string,
  options?: CloudinaryOptions
): string {
  const parts: string[] = [];
  parts.push(`f_${options?.format ?? "auto"}`);
  parts.push(`q_${options?.quality ?? "auto"}`);
  if (options?.width) parts.push(`w_${options.width}`);
  if (options?.height) parts.push(`h_${options.height}`);
  return `${CLOUDINARY_BASE}/${parts.join(",")}/${publicId}`;
}

const mediaRegistry: MediaItem[] = [];

export function registerMedia(items: MediaItem[]): void {
  for (const item of items) {
    const idx = mediaRegistry.findIndex((m) => m.id === item.id);
    if (idx >= 0) {
      mediaRegistry[idx] = item;
    } else {
      mediaRegistry.push(item);
    }
  }
}

export function getVenueImages(slug: string): MediaItem[] {
  return mediaRegistry.filter(
    (item) => item.venueSlug === slug && item.status === "published"
  );
}

export function getGalleryImages(gallery: string): MediaItem[] {
  return mediaRegistry.filter(
    (item) => item.gallery === gallery && item.status === "published"
  );
}

export function getAllMedia(): ReadonlyArray<MediaItem> {
  return mediaRegistry;
}
