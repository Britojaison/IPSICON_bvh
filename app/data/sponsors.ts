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

// TODO: Confirm package names, investments, branding entitlements and how many partners each tier can accommodate.
const tiers: readonly SponsorshipTier[] = [
  {
    id: "platinum",
    name: "Principal / Platinum Partner",
    tagline: "Principal branding across the conference.",
    investmentNote: "[Investment TBC]",
    highlighted: true,
    benefits: ["[Principal logo placement on event materials]", "[Main hall branding]", "[Exhibition allocation]"],
    logoSlotCount: 1,
  },
  {
    id: "gold",
    name: "Gold Partner",
    tagline: "Visibility across selected conference materials and spaces.",
    investmentNote: "[Investment TBC]",
    highlighted: false,
    benefits: ["[Logo placement on selected event materials]", "[On-site partner signage]", "[Delegate passes]"],
    logoSlotCount: 1,
  },
  {
    id: "silver",
    name: "Silver / Session Partner",
    tagline: "Recognition associated with a scientific session.",
    investmentNote: "[Investment TBC]",
    highlighted: false,
    benefits: ["[Session branding]", "[Acknowledgement in the programme]", "[Delegate passes]"],
    logoSlotCount: 2,
  },
  {
    id: "exhibition",
    name: "Exhibition Stall",
    tagline: "On-site space for your team to meet delegates.",
    investmentNote: "[Stall fee TBC]",
    highlighted: false,
    benefits: ["[Stall footprint and setup]", "[Exhibitor passes]", "[Power and signage specifications]"],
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
    "Explore how institutions and industry partners can support IPSICON 2027. Opportunities include conference branding, session partnerships and exhibition space. Package details and investments are pending confirmation.",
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
    pending: "Sponsorship brochure PDF coming soon.",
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
