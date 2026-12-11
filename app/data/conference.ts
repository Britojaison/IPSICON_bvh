import { clientFeatures, type HttpsUrl } from "./clientConfirmations";
import { conferenceBrochure } from "./conferenceBrochure";

export type SectionId =
  | "ipsicon-2027"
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
  navigation: readonly { href: string; label: string }[];
  contactAction: { label: string; href: `#${SectionId}` };
  registration: {
    label: string;
    url: string | null;
    countdownTarget: string;
    pending: string;
  };
  brochure: DownloadDocument;
  isMmcApproved: boolean;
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
    { href: "#about", label: "About" },
    { href: "#programme", label: "Themes & Workshops" },
    { href: "#speakers", label: "Speakers" },
    { href: "#programme-schedule", label: "Programme" },
    { href: "#registration", label: "Registration" },
    { href: "#venue", label: "Venue" },
    { href: "#contact", label: "Contact" },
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
    path: "/Bouchure/Global_Conference_2027_Brochure_revised (2) (1).pdf",
    pending: "Conference brochure PDF coming soon.",
  },
  // TODO: Set isMmcApproved to true once official MMC approval is confirmed.
  isMmcApproved: false,
  showCountdown: false,
  mmcAnnouncement: "The Conference is MMC approved and carries 4 CME points",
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
    heroBanner: {
      label: "Bhaktivedanta Hospital & Research Institute Hero Banner",
      dimensions: "1920 × 600",
      src: "/Banner/Hospital Building Image.jpg.jpeg",
      alt: "Bhaktivedanta Hospital & Research Institute campus building",
      width: 1920,
      height: 600,
    },
    venueVisual: {
      label: "Venue / Campus Visual",
      dimensions: "720 × 360",
      src: "/image/photo.jpg",
      alt: "Temporary venue placeholder photo",
      width: 720,
      height: 360,
    },
    map: { label: "[Venue Map Placeholder]", dimensions: "720 × 420" },
  },
  // TODO: Replace temporary logo.jpg with approved academic partner logos.
  partners: conferenceBrochure.partners.map((partner) => ({
    ...partner,
    logo: {
      label: `${partner.acronym} Logo`,
      dimensions: "350 × 350",
      src: "/image/logo.jpg",
      alt: `${partner.name} (${partner.acronym}) temporary logo`,
      width: 350,
      height: 350,
    },
  })),
};

