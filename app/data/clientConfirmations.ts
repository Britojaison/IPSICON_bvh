import { conferenceBrochure } from "./conferenceBrochure";

export type ConfirmationStatus = "pending-confirmation" | "confirmed-external" | "deferred";
export type HttpsUrl = `https://${string}`;

type Decision<Approved> = {
  label: string;
  options: readonly string[];
  defaultBehaviorNote: string;
  openDecision: string;
} & (
  | { status: Exclude<ConfirmationStatus, "confirmed-external">; approved?: never }
  | { status: "confirmed-external"; approved: Approved }
);

type AcknowledgementChannel = "email" | "SMS" | "WhatsApp";

export type ClientConfirmationConfig = {
  registration: Decision<{ portalUrl: HttpsUrl }>;
  payment: Decision<{ method: "existing-qr" } | { method: "external-payment-page"; url: HttpsUrl }>;
  acknowledgement: Decision<{ channels: readonly [AcknowledgementChannel, ...AcknowledgementChannel[]] }>;
  workshopSelection: Decision<{ mode: "one-of-three-in-portal" }>;
  abstracts: Decision<{ method: "email"; email: `${string}@${string}` } | { method: "external-portal"; url: HttpsUrl }>;
  sponsorship: Decision<{ method: "brochure"; path: `/${string}.pdf` } | { method: "external-form"; url: HttpsUrl }>;
  accommodation: Decision<{ mode: "information-only" | "include-hotel-links" }>;
  contentManagement: Decision<{ mode: "source-managed" | "external-cms" }>;
  galleryManagement: Decision<{ mode: "client-supplied" | "external-gallery-management" }>;
  hosting: Decision<{ arrangement: "hospital-hosted" | "separate-hosting"; siteUrl: HttpsUrl }>;
};

export const clientConfirmations: ClientConfirmationConfig = {
  registration: {
    label: "Registration mechanism",
    options: ["External registration portal", "Custom registration form"],
    status: "confirmed-external",
    approved: {
      portalUrl:
        "https://forms.cloud.microsoft/pages/responsepage.aspx?id=AUILBLq_PU6TKzMv0OLt8PJKMrykvghKmPNAt6C8zjBUOEdUUjVJSE5KU0tKT1BUUk9LRjNYNlpLTy4u&origin=QRCode&route=shorturl",
    },
    defaultBehaviorNote: "Register Now opens the official Microsoft Forms registration portal.",
    openDecision: "External Microsoft Forms registration portal confirmed.",
  },
  payment: {
    label: "Payment",
    options: ["QR code for an existing payment facility", "Payment gateway integration"],
    status: "confirmed-external",
    approved: { method: "existing-qr" },
    defaultBehaviorNote: "The registration section shows a labeled QR placeholder.",
    // TODO: Add the approved standalone QR asset when the site is cleared to display images.
    openDecision: "The brochure specifies QR registration and payment. The site is awaiting the approved QR asset.",
  },
  acknowledgement: {
    label: "Registration acknowledgement",
    options: ["Automated email", "Automated SMS", "Automated WhatsApp message"],
    status: "pending-confirmation",
    defaultBehaviorNote: "Registration guidance asks delegates to keep their confirmation once issued.",
    // TODO: Confirm which approved channels the external registration provider will operate.
    openDecision: "Choose the acknowledgement channels and confirm which provider sends each message.",
  },
  workshopSelection: {
    label: "Workshop selection",
    options: ["Select one of the three workshops during registration"],
    status: "pending-confirmation",
    defaultBehaviorNote: "The programme lists the workshops and links delegates to registration.",
    // TODO: Confirm that the portal will accept exactly one choice and manage workshop capacity.
    openDecision: "Confirm when delegates choose a workshop and how the registration provider allocates seats.",
  },
  abstracts: {
    label: "Abstract submission",
    options: ["Email-based submission", "Online abstract submission facility"],
    status: "confirmed-external",
    approved: { method: "email", email: conferenceBrochure.abstracts.email },
    defaultBehaviorNote: "The call for abstracts shows a pending notice.",
    openDecision: "The revised brochure confirms email submission and the 15 December 2026 deadline.",
  },
  sponsorship: {
    label: "Sponsorship enquiry",
    options: ["Downloadable sponsorship brochure", "Sponsorship enquiry form"],
    status: "pending-confirmation",
    defaultBehaviorNote: "Sponsorship enquiries point to Contact, and the brochure has a pending state.",
    // TODO: Supply the approved PDF under public/ or confirm the external sponsorship form URL.
    openDecision: "Choose the brochure or enquiry form and provide the approved document or form destination.",
  },
  accommodation: {
    label: "Accommodation",
    options: ["Display hotel information only", "Include hotel booking or contact links"],
    status: "pending-confirmation",
    defaultBehaviorNote: "The venue section lists accommodation placeholders.",
    // TODO: Confirm the hotel list and any approved booking or contact links.
    openDecision: "Confirm which hotels to list and whether to publish their booking or contact links.",
  },
  contentManagement: {
    label: "Content management",
    options: ["Maintain typed site content", "Admin panel or CMS for speakers, schedules, fees, accommodation and gallery"],
    status: "pending-confirmation",
    defaultBehaviorNote: "The site reads content from typed files under app/data.",
    // TODO: Confirm publishing roles and whether a CMS or admin panel needs a separate scope.
    openDecision: "Confirm who edits and publishes conference content and whether they need a CMS.",
  },
  galleryManagement: {
    label: "Gallery management",
    options: ["Client supplies approved photos and videos", "Admin-managed gallery"],
    status: "pending-confirmation",
    defaultBehaviorNote: "The photo and video galleries render labeled placeholder frames.",
    // TODO: Confirm who manages media and supply approved photos, videos and accessible captions.
    openDecision: "Choose the media handoff or admin workflow and identify who approves gallery updates.",
  },
  hosting: {
    label: "Hosting and domain",
    options: ["Hospital domain or subdomain on existing hosting", "Separate domain and hosting arrangements"],
    status: "pending-confirmation",
    defaultBehaviorNote: "Canonical and Open Graph URL fields wait for the approved public URL.",
    // TODO: Confirm the hosting owner and public HTTPS URL before setting canonical metadata.
    openDecision: "Choose the hosting arrangement and confirm ownership of the public domain and deployment.",
  },
};

export function resolveClientFeatures(config: ClientConfirmationConfig) {
  const portalUrl = config.registration.approved?.portalUrl ?? null;
  const payment = config.payment.approved;
  const abstracts = config.abstracts.approved;
  const sponsorship = config.sponsorship.approved;

  return {
    registrationPortalUrl: portalUrl,
    showPaymentQr: config.payment.status !== "deferred" && payment?.method !== "external-payment-page",
    paymentPageUrl: payment?.method === "external-payment-page" ? payment.url : null,
    acknowledgementChannels: portalUrl ? config.acknowledgement.approved?.channels ?? [] : [],
    workshopSelectionInPortal: Boolean(portalUrl && config.workshopSelection.approved),
    abstractSubmission: abstracts ?? null,
    sponsorshipBrochurePath: sponsorship?.method === "brochure" ? sponsorship.path : null,
    sponsorshipEnquiryUrl: sponsorship?.method === "external-form" ? sponsorship.url : null,
    showHotelLinks: config.accommodation.approved?.mode === "include-hotel-links",
    siteUrl: config.hosting.approved?.siteUrl ?? null,
  };
}

export const clientFeatures = resolveClientFeatures(clientConfirmations);
