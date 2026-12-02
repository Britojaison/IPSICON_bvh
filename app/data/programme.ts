import { conferenceBrochure } from "./conferenceBrochure";

export const programmeTracks = {
  plenary: "Plenary & Keynotes",
  symposia: "Scientific Symposia",
  workshops: "Workshops",
} as const;

export type ProgrammeTrack = keyof typeof programmeTracks;

export interface ProgrammeDay {
  id: "day-1" | "day-2";
  dayLabel: string;
  dateLabel: string;
  sessions: readonly SessionItem[];
  agendaPending?: boolean;
}

export interface SessionItem {
  id: string;
  timeSlot: string;
  title: string;
  track: ProgrammeTrack;
  hallOrFormat: string;
  speakers: readonly string[];
  summary: string;
}

export interface WorkshopItem {
  id: string;
  title: string;
  scheduleNote: string;
  facilitator: string;
  affiliation: string;
  placeholderLabel: string;
  dimensions: { width: number; height: number };
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const dayOneDate = dateFormatter.format(new Date(conferenceBrochure.dates.start));
const dayTwoDate = dateFormatter.format(new Date(conferenceBrochure.dates.end));

// TODO: Replace workshop and hall placeholders with approved client assets.
export const scientificHall = {
  placeholderLabel: "[Scientific Hall / Panel Placeholder]",
  dimensions: { width: 600, height: 360 },
};

export const workshops: readonly WorkshopItem[] = conferenceBrochure.workshops.items.map((workshop) => ({
  ...workshop,
  scheduleNote: `${dayOneDate} · ${conferenceBrochure.workshops.time}`,
  placeholderLabel: "[Workshop / Session Visual Placeholder]",
  dimensions: { width: 1200, height: 540 },
}));

export const programmeDays: readonly ProgrammeDay[] = [
  {
    id: "day-1",
    dayLabel: "Day 1",
    dateLabel: dayOneDate,
    sessions: workshops.map((workshop) => ({
      id: workshop.id,
      title: workshop.title,
      timeSlot: conferenceBrochure.workshops.time,
      track: "workshops",
      hallOrFormat: "Pre-conference workshop",
      speakers: [workshop.facilitator],
      summary: workshop.affiliation,
    })),
  },
  {
    id: "day-2",
    dayLabel: "Day 2",
    dateLabel: dayTwoDate,
    // TODO: Add the approved 24 January programme with session times and rooms.
    agendaPending: true,
    sessions: [],
  },
];
