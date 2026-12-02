import { conference, type SectionId } from "./conference";
import { conferenceBrochure } from "./conferenceBrochure";

type VisualDimensions = { width: number; height: number };

export interface SecretariatContact {
  organisation: string;
  venueAddress: string;
  email: string | null;
  emailPlaceholder: string;
  phone: string | null;
  phonePlaceholder: string;
  deskHours: string;
  socialLinksPlaceholder: string;
}

export interface GalleryItem {
  id: string;
  captionPlaceholder: string;
  categoryTag: string;
  placeholderLabel: string;
  dimensions: VisualDimensions;
}

export interface FooterColumn {
  heading: string;
  links: readonly { label: string; href: `#${SectionId}` }[];
}

export const secretariat: SecretariatContact = {
  organisation: conference.venue.name,
  // TODO: Confirm the secretariat’s desk hours and social profiles.
  venueAddress: `${conference.venue.street}, ${conference.venue.location}`,
  email: conferenceBrochure.contact.email,
  emailPlaceholder: "ipsicon@example.invalid",
  phone: conferenceBrochure.contact.phone,
  phonePlaceholder: "+1 (202) 555-0147",
  deskHours: "[Desk hours to be confirmed]",
  socialLinksPlaceholder: "[Social links to be confirmed]",
};

const email = secretariat.email ?? secretariat.emailPlaceholder;
const phone = secretariat.phone ?? secretariat.phonePlaceholder;

export const secretariatChannels = [
  {
    id: "email",
    label: "Email",
    text: secretariat.email ? email : `${email} (placeholder)`,
    href: `mailto:${email}`,
  },
  {
    id: "phone",
    label: "Phone",
    text: secretariat.phone ? phone : `${phone} (placeholder)`,
    href: `tel:${phone.replace(/[^\d+]/g, "")}`,
  },
  {
    id: "additional-phone",
    label: "Alternate phone",
    text: conferenceBrochure.contact.additionalPhone,
    href: `tel:${conferenceBrochure.contact.additionalPhone.replace(/[^\d+]/g, "")}`,
  },
] as const;

export const enquiryTopics = [
  "General enquiry",
  "Registration",
  "Programme",
  "Abstracts",
  "Sponsorship",
  "Accommodation",
] as const;

const galleryPhoto = {
  placeholderLabel: "[Gallery Photo Placeholder]",
  dimensions: { width: 480, height: 320 },
};

// TODO: Add approved gallery photos from 23–24 January 2027 with final captions and alternative text.
export const galleryItems: readonly GalleryItem[] = [
  { id: "campus", categoryTag: "Campus", captionPlaceholder: "[Hospital campus caption]", ...galleryPhoto },
  { id: "programme", categoryTag: "Programme", captionPlaceholder: "[Scientific session caption]", ...galleryPhoto },
  { id: "workshops", categoryTag: "Workshops", captionPlaceholder: "[Workshop activity caption]", ...galleryPhoto },
  { id: "exhibition", categoryTag: "Exhibition", captionPlaceholder: "[Exhibition area caption]", ...galleryPhoto },
  { id: "partners", categoryTag: "Academic partners", captionPlaceholder: "[Academic partners caption]", ...galleryPhoto },
  { id: "committee", categoryTag: "Conference team", captionPlaceholder: "[Organizing committee caption]", ...galleryPhoto },
];

const galleryVideo = {
  placeholderLabel: "[Gallery Video Placeholder]",
  dimensions: { width: 480, height: 320 },
};

// TODO: Add approved videos from 23–24 January 2027 with accessible captions and transcripts.
export const videoGalleryItems: readonly GalleryItem[] = [
  { id: "conference-highlights", categoryTag: "Conference highlights", captionPlaceholder: "[Conference highlights video caption]", ...galleryVideo },
  { id: "workshop-highlights", categoryTag: "Workshops", captionPlaceholder: "[Workshop video caption]", ...galleryVideo },
];

export const footerColumns = {
  quickLinks: {
    heading: "Quick links",
    links: conference.navigation.map(({ id, label }) => ({ label, href: `#${id}` })),
  },
  contact: {
    heading: "Conference contact",
    links: [
      { label: "Contact the secretariat", href: "#contact" },
      { label: "Venue & travel", href: "#venue" },
    ],
  },
} satisfies Record<"quickLinks" | "contact", FooterColumn>;

export const footerInfo = {
  title: conference.title,
  dates: conference.dates.label,
  academicPartners: conference.partners.map(({ acronym }) => acronym),
  logo: conference.assets.hospitalLogo,
  // TODO: Confirm the final footer ownership and publication notice.
  copyright: "© 2027 IPSICON Organizing Committee.",
  disclaimer: "Programme and event details are subject to confirmation.",
};
