import { clientFeatures, type HttpsUrl } from "./clientConfirmations";
import { conferenceBrochure } from "./conferenceBrochure";

export type SectionId =
  | "home"
  | "about"
  | "speakers"
  | "programme"
  | "registration"
  | "sponsors"
  | "venue"
  | "contact";

export type AssetPlaceholder = {
  label: string;
  dimensions: `${number} × ${number}`;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type DownloadDocument = {
  label: string;
  path: `/${string}.pdf` | null;
  pending: string;
};

type Partner = {
  acronym: string;
  name: string;
  logo: AssetPlaceholder;
};

type Conference = {
  title: string;
  siteUrl: string | null;
  themeLead: string;
  theme: string;
  dates: { label: string; start: string; end: string };
  venue: {
    name: string;
    street: string;
    location: string;
    travel: readonly { label: string; detail: string }[];
    accommodation: readonly { id: string; name: string; contactHref?: HttpsUrl | `mailto:${string}` | `tel:${string}` }[];
    mapUrl: string | null;
  };
  navigation: readonly { id: SectionId; label: string }[];
  contactAction: { label: string; href: `#${SectionId}` };
  registration: {
    label: string;
    url: string | null;
    countdownTarget: string;
    pending: string;
  };
  brochure: DownloadDocument;
  showMmcApproval: boolean;
  showCountdown: boolean;
  mmcAnnouncement: string;
  assets: Record<"hospitalLogo" | "conferenceLogo" | "heroBanner" | "venueVisual" | "map", AssetPlaceholder>;
  partners: readonly Partner[];
};

export const conference: Conference = {
  title: conferenceBrochure.shortTitle,
  siteUrl: clientFeatures.siteUrl,
  themeLead: conferenceBrochure.themeLead,
  theme: conferenceBrochure.subject,
  dates: conferenceBrochure.dates,
  venue: {
    name: conferenceBrochure.organizer.name,
    street: conferenceBrochure.venue.street,
    location: conferenceBrochure.venue.location,
    travel: [
      { label: "From the airport", detail: conferenceBrochure.venue.airport },
      { label: "Transport options", detail: conferenceBrochure.venue.transport.join(" · ") },
    ],
    // TODO: Add approved hotels and map link.
    accommodation: [
      { id: "nearby", name: "[Nearby hotel option]" },
      { id: "budget", name: "[Budget accommodation option]" },
      { id: "group", name: "[Group stay option]" },
    ],
    mapUrl: null,
  },
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "speakers", label: "Speakers" },
    { id: "programme", label: "Programme" },
    { id: "registration", label: "Registration" },
    { id: "sponsors", label: "Sponsors" },
    { id: "venue", label: "Venue" },
    { id: "contact", label: "Contact" },
  ],
  contactAction: { label: "Contact Us", href: "#contact" },
  registration: {
    label: "Register Now",
    url: clientFeatures.registrationPortalUrl,
    // TODO: Confirm the countdown target.
    countdownTarget: "2027-01-23T00:00:00+05:30",
    pending: "Registration link coming soon.",
  },
  brochure: {
    label: "Download Brochure",
    // TODO: Place the approved PDF under public/ and add its root-relative path.
    path: null,
    pending: "Conference brochure PDF coming soon.",
  },
  showMmcApproval: false,
  showCountdown: false,
  mmcAnnouncement: "MMC approved • 4 CME points",
  assets: {
    // TODO: Replace these placeholders with approved client assets.
    hospitalLogo: {
      label: "Bhaktivedanta Hospital & Research Institute",
      dimensions: "4480 × 827",
      src: "/image/logo.png",
      alt: "Bhaktivedanta Hospital & Research Institute",
      width: 4480,
      height: 827,
    },
    conferenceLogo: { label: "[IPSICON 2027 Logo Placeholder]", dimensions: "480 × 180" },
    heroBanner: { label: "[Hero Banner / Conference Visual Placeholder]", dimensions: "1200 × 540" },
    venueVisual: { label: "[Venue / Campus Visual Placeholder]", dimensions: "960 × 640" },
    map: { label: "[Venue Map Placeholder]", dimensions: "720 × 420" },
  },
  // TODO: Replace the academic partner logo placeholders with approved client assets.
  partners: conferenceBrochure.partners.map((partner) => ({
    ...partner,
    logo: { label: `[${partner.acronym} Logo Placeholder]`, dimensions: "240 × 160" },
  })),
};

