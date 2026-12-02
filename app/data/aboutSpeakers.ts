import { conference, type AssetPlaceholder } from "./conference";
import { conferenceBrochure } from "./conferenceBrochure";

export const profileTabs = [
  { id: "committee", label: "Organizing Committee" },
  { id: "international", label: "International Speakers" },
  { id: "national", label: "National Speakers" },
] as const;

type ProfileCategory = (typeof profileTabs)[number]["id"];

export interface ProfileMember {
  id: string;
  name: string;
  affiliation: string;
  role: string;
  category: ProfileCategory;
  placeholderLabel: string;
  dimensions: { width: number; height: number };
}

export interface AboutContent {
  heading: string;
  introduction: string;
  dates: string;
  host: { name: string; location: string };
  welcome: {
    heading: string;
    message: string;
    attribution: string;
    portrait: AssetPlaceholder;
  };
}

export const aboutContent: AboutContent = {
  heading: "About IPSICON 2027",
  introduction: conferenceBrochure.introduction,
  dates: conference.dates.label,
  host: { name: conference.venue.name, location: conference.venue.location },
  welcome: {
    heading: "Organizing Committee Welcome Message",
    message: conferenceBrochure.welcome.message,
    attribution: `${conferenceBrochure.welcome.name} · ${conferenceBrochure.welcome.role}`,
    // TODO: Add the approved Chief Patron portrait.
    portrait: { label: "[Committee / Welcome Portrait Placeholder]", dimensions: "480 × 540" },
  },
};

const portraitDimensions = { width: 240, height: 240 };
const placeholderLabels: Record<ProfileCategory, string> = {
  committee: "[Organising Committee Photo Placeholder]",
  international: "[International Speaker Portrait Placeholder]",
  national: "[National Speaker Portrait Placeholder]",
};

// TODO: Replace portrait placeholders with client-approved images.
export const profileMembers: readonly ProfileMember[] = profileTabs.flatMap(({ id }) =>
  conferenceBrochure[id].map((profile) => ({
    ...profile,
    category: id,
    placeholderLabel: placeholderLabels[id],
    dimensions: portraitDimensions,
  })),
);
