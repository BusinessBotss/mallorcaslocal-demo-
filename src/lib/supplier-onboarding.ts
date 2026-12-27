import type { VenueCategory, ActivityType, PublicationStatus } from "./preview-data";

/**
 * Internal supplier onboarding record.
 * Private commercial fields (retailPrice, deposit, supplierPayment,
 * commission, authorizedDiscounts, cancellationConditions,
 * agreementStatus) must NEVER appear in public client bundles.
 * Only the PublicSupplierProfile subset is used in frontend rendering.
 */

export interface SupplierOnboardingRecord {
  // Public fields (safe for client bundle)
  businessName: string;
  category: VenueCategory;
  activityTypes: ActivityType[];
  location: string;
  website?: string;
  logoUrl?: string;
  photographs: string[];
  activityDescriptions: { activityType: ActivityType; description: string }[];
  groupCapacity?: number;
  minParticipants?: number;
  duration?: string;
  seasonalAvailability?: string;
  publicationStatus: PublicationStatus;

  // Private commercial fields (server-side only)
  retailPriceCents?: number;
  depositCents?: number;
  supplierPaymentCents?: number;
  commissionPercent?: number;
  authorizedDiscounts?: string;
  cancellationConditions?: string;
  agreementStatus: "prospect" | "in-discussion" | "agreed" | "signed" | "active";
  agreementDate?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  notes?: string;
}

export type PublicSupplierProfile = Pick<
  SupplierOnboardingRecord,
  | "businessName"
  | "category"
  | "activityTypes"
  | "location"
  | "website"
  | "logoUrl"
  | "photographs"
  | "activityDescriptions"
  | "groupCapacity"
  | "minParticipants"
  | "duration"
  | "seasonalAvailability"
  | "publicationStatus"
>;

export function toPublicProfile(record: SupplierOnboardingRecord): PublicSupplierProfile {
  return {
    businessName: record.businessName,
    category: record.category,
    activityTypes: record.activityTypes,
    location: record.location,
    website: record.website,
    logoUrl: record.logoUrl,
    photographs: record.photographs,
    activityDescriptions: record.activityDescriptions,
    groupCapacity: record.groupCapacity,
    minParticipants: record.minParticipants,
    duration: record.duration,
    seasonalAvailability: record.seasonalAvailability,
    publicationStatus: record.publicationStatus,
  };
}

export function createBlankOnboarding(businessName: string, category: VenueCategory): SupplierOnboardingRecord {
  return {
    businessName,
    category,
    activityTypes: [],
    location: "Magaluf",
    photographs: [],
    activityDescriptions: [],
    publicationStatus: "draft",
    agreementStatus: "prospect",
  };
}
