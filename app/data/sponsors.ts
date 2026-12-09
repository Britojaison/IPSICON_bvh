import { conference, type DownloadDocument } from "./conference";
import { clientFeatures } from "./clientConfirmations";

type VisualDimensions = { width: number; height: number };

export interface SponsorshipTier {
  id: string;
  name: string;
  tagline: string;
  investmentNote: string;
  highlighted: boolean;
  benefits: readonly string[];
  logoSlotCount: number;
}

export interface SponsorLogoSlot {
  id: string;
  tierName: string;
  partnerNamePlaceholder: string;
  placeholderLabel: string;
  dimensions: VisualDimensions;
}

export interface SponsorshipInfo {
  overview: string;
  event: {
    name: string;
    dates: string;
    venue: string;
    location: string;
    academicPartners: readonly string[];
  };
  brochure: DownloadDocument;
  tiers: readonly SponsorshipTier[];
  logoSlots: readonly SponsorLogoSlot[];
  exhibition: {
    title: string;
    description: string;
    placeholderLabel: string;
    dimensions: VisualDimensions;
  };
}

// TODO: Confirm final branding entitlements and partner allocations per tier.
const tiers: readonly SponsorshipTier[] = [
  {
    id: "platinum",
    name: "Platinum",
    tagline: "Principal branding across the conference.",
    investmentNote: "INR 3–5 lakhs",
    highlighted: true,
    benefits: ["Premium exhibition space", "Logo in brochure & hall screens", "Extensive social media promotion"],
    logoSlotCount: 1,
  },
  {
    id: "gold",
    name: "Gold",
    tagline: "High-visibility branding across conference spaces.",
    investmentNote: "INR 1–3 lakhs",
    highlighted: false,
    benefits: ["Prime stall", "Logo in brochure", "Social media promotion"],
    logoSlotCount: 1,
  },
  {
    id: "silver",
    name: "Silver",
    tagline: "Recognition associated with a scientific session.",
    investmentNote: "INR 50,000–1 lakh",
    highlighted: false,
    benefits: ["Standard stall", "Logo in brochure", "Social media promotion"],
    logoSlotCount: 2,
  },
  {
    id: "bronze",
    name: "Bronze",
    tagline: "Exhibition & supporter recognition on-site.",
    investmentNote: "INR 25,000–50,000",
    highlighted: false,
    benefits: ["Branding benefits based on amount and availability"],
    logoSlotCount: 0,
  },
];

// TODO: Replace each logo slot with the confirmed partner name and approved logo.
const logoSlots = tiers.flatMap(({ id, name, logoSlotCount }) =>
  Array.from({ length: logoSlotCount }, (_, index): SponsorLogoSlot => ({
    id: `${id}-${index + 1}`,
    tierName: name,
    partnerNamePlaceholder: "[Partner name]",
    placeholderLabel: "[Sponsor Logo Placeholder]",
    dimensions: { width: 240, height: 120 },
  })),
);

export const sponsorshipInfo: SponsorshipInfo = {
  overview:
    "Your sponsorship supports the advancement of psychosocial and spiritual interventions in holistic clinical care and innovation while providing your brand with prime visibility and valuable engagement across platforms.",
  event: {
    name: conference.title,
    dates: conference.dates.label,
    venue: conference.venue.name,
    location: conference.venue.location,
    academicPartners: conference.partners.map(({ acronym }) => acronym),
  },
  brochure: {
    label: "Download Sponsorship Brochure",
    path: clientFeatures.sponsorshipBrochurePath,
    pending: "[Download Sponsorship Brochure CTA Placeholder: PDF coming soon (TODO: upload finalized PDF)]",
  },
  tiers,
  logoSlots,
  exhibition: {
    title: "Exhibition & branding",
    // TODO: Confirm the exhibition layout, stall specifications and approved preview asset.
    description: "Stall location, dimensions and branding specifications will be shared when the exhibition layout is confirmed.",
    placeholderLabel: "[Exhibition Stall / Branding Placeholder]",
    dimensions: { width: 600, height: 320 },
  },
};
