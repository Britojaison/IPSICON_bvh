import { conference, type AssetPlaceholder } from "./conference";
import { conferenceBrochure } from "./conferenceBrochure";

export type RegistrationTier = (typeof conferenceBrochure.registration.fees)[number];

export const registrationInfo = {
  overview: "Compare the brochure’s delegate fees and see what registration includes. Pre-conference workshops are priced separately.",
  event: {
    name: conference.title,
    dates: conference.dates.label,
    venue: conference.venue.name,
    location: conference.venue.location,
    academicPartners: conference.partners.map(({ acronym }) => acronym),
  },
  portal: { url: conference.registration.url, pending: conference.registration.pending },
  paymentQr: {
    // TODO: Replace this frame with the client-approved registration QR code.
    visual: { label: "[Registration QR Code Placeholder]", dimensions: "220 × 220" } satisfies AssetPlaceholder,
    pending: "The registration QR code will appear here when available.",
  },
  ...conferenceBrochure.registration,
  abstracts: conferenceBrochure.abstracts,
};
