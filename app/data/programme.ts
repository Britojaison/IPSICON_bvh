import { conferenceBrochure, formatBrochureFee } from "./conferenceBrochure";

export const programmeTracks = {
  plenary: "Plenary & Keynotes",
  symposia: "Scientific Symposia",
  workshops: "Workshops",
  general: "Ceremonies & Breaks",
} as const;

export type ProgrammeTrack = keyof typeof programmeTracks;

export interface SubTrackItem {
  label: string;
  title: string;
  chairOrMeta?: string;
  details: readonly string[];
}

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
  subTracks?: readonly SubTrackItem[];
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

const dayOneDate = "23rd January 2027";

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
    dayLabel: "Day 1: 23rd January 2027",
    dateLabel: "Pre-Conference Workshops",
    sessions: workshops.map((workshop) => ({
      id: workshop.id,
      title: workshop.title,
      timeSlot: conferenceBrochure.workshops.time,
      track: "workshops",
      hallOrFormat: `Pre-Conference Workshop · Indian: ${formatBrochureFee(conferenceBrochure.workshops.indianFee)} | International: ${formatBrochureFee(conferenceBrochure.workshops.internationalFee)}`,
      speakers: [workshop.facilitator],
      summary: workshop.affiliation,
    })),
  },
  {
    id: "day-2",
    dayLabel: "Day 2: 24th January 2027",
    dateLabel: "Main Conference",
    sessions: [
      {
        id: "breakfast-registration",
        timeSlot: "8:00 am – 9:00 am",
        title: "Breakfast & Registration",
        track: "general",
        hallOrFormat: "Conference Venue",
        speakers: ["Registration Desk & Hospitality"],
        summary: "Delegate badge collection, conference kit distribution, and morning breakfast.",
      },
      {
        id: "inaugural-ceremony",
        timeSlot: "9:00 am – 10:15 am",
        title: "Inaugural Ceremony",
        track: "general",
        hallOrFormat: "Conference Full Auditorium",
        speakers: [
          "Dr. Srividya Janani Iyer (MC)",
          "Dr. Ajay Sankhe (Chief Patron)",
          "Prof. (Dr.) Anand Kumar (Guest of Honour)",
          "Dr. Manoj Bhatawdekar (Chief Guest)",
        ],
        summary: "Formal opening of IPSICON 2027 featuring dignitary addresses, souvenir release, and felicitation.",
        subTracks: [
          {
            label: "9:00 – 9:05 am",
            title: "Welcome of Dignitaries by Angavastram",
            details: ["Ceremonial welcome of Chief Guest, Guest of Honour, and Patrons."],
          },
          {
            label: "9:05 – 9:15 am",
            title: "Lighting of the Lamp & Sikshashtakam",
            details: ["Traditional lamp lighting and invocation."],
          },
          {
            label: "9:15 – 9:25 am",
            title: "Welcome Address",
            details: ["Dr. Srividya Janani Iyer, Master of Ceremonies (MC)."],
          },
          {
            label: "9:25 – 9:40 am",
            title: 'Chief Patron Address: "Advent of Psychosocial and Spiritual Care in India: A New Era in Holistic Healthcare"',
            details: ["Dr. Ajay Sankhe, Chief Patron, IPSICON 2027."],
          },
          {
            label: "9:40 – 9:45 am",
            title: "Release of Souvenir",
            details: ["Official release of the IPSICON 2027 Conference Souvenir."],
          },
          {
            label: "9:45 – 9:50 am",
            title: "Felicitation of Dignitaries",
            details: ["Honouring distinguished guests and academic partners."],
          },
          {
            label: "9:50 – 10:00 am",
            title: "Guest of Honour Address",
            details: ["Prof. (Dr.) Anand Kumar, President, Indian Academy of Health Psychology (IAHP)."],
          },
          {
            label: "10:00 – 10:10 am",
            title: "Chief Guest Address",
            details: ["Dr. Manoj Bhatawdekar, Senior Psychiatrist, Mumbai."],
          },
          {
            label: "10:10 – 10:20 am",
            title: "Vote of Thanks & National Anthem",
            details: ["Vote of Thanks (10:10–10:15 am) followed by National Anthem (10:15–10:20 am)."],
          },
        ],
      },
      {
        id: "inaugural-plenary",
        timeSlot: "10:20 am – 10:45 am",
        title: "Inaugural Plenary Lecture: Neurobiology and Mechanisms of Psychosocial and Spiritual Healing — How the Body Heals: Brain, Body, and the Science of Recovery",
        track: "plenary",
        hallOrFormat: "Conference Full Auditorium",
        speakers: ["Dr. Prasanna Tadi (Stroke & Vascular Neurologist, Florida, USA; Co-Founder, PeerPulse Coaching)"],
        summary: "Exploring the neurobiological pathways linking psychosocial support, spiritual care, and physiological recovery.",
      },
      {
        id: "tea-break-morning",
        timeSlot: "10:45 am – 11:00 am",
        title: "Tea Break",
        track: "general",
        hallOrFormat: "Exhibition & Networking Area",
        speakers: ["Refreshments & Partner Stalls"],
        summary: "Morning tea and networking with delegates, faculty, and exhibitors.",
      },
      {
        id: "scientific-session-1",
        timeSlot: "11:00 am – 12:00 pm",
        title: "Scientific Session 1 (3 Parallel Tracks)",
        track: "symposia",
        hallOrFormat: "Parallel Tracks A, B & C",
        speakers: ["Invited Faculty, Chairpersons & Track Coordinators"],
        summary: "Three concurrent tracks examining biopsychosocial-spiritual frameworks, health psychology, and geriatric/caregiver well-being.",
        subTracks: [
          {
            label: "Track A",
            title: "Biopsychosocial and Spiritual Models in Healthcare",
            // TODO: Populate exact individual speaker names, chairpersons, and coordinators from IPSICON 2027 Conference Schedule.pdf
            details: ["Parallel symposium on integrative clinical models bridging biological, psychological, social, and spiritual care."],
          },
          {
            label: "Track B",
            title: "Advances in Health Psychology for Holistic Healthcare",
            details: ["Parallel symposium highlighting evidence-based health psychology interventions in clinical settings."],
          },
          {
            label: "Track C",
            title: "Geriatric & Caregiver Well-Being",
            details: ["Parallel symposium addressing healthy aging, caregiver resilience, and supportive care."],
          },
        ],
      },
      {
        id: "scientific-session-2",
        timeSlot: "12:00 pm – 1:00 pm",
        title: "Scientific Session 2: Clinical Interventions and Capacity Building (3 Parallel Tracks)",
        track: "symposia",
        hallOrFormat: "Parallel Tracks A, B & C",
        speakers: ["Invited Faculty, Chairpersons & Track Coordinators"],
        summary: "Three concurrent tracks focused on workforce training, clinical interventions, and chronic illness supportive care.",
        subTracks: [
          {
            label: "Track A",
            title: "Training & Capacity Building for Interdisciplinary Teams",
            details: ["Developing competencies and collaborative workflows across medicine, psychology, and spiritual care."],
          },
          {
            label: "Track B",
            title: "Psychosocial and Spiritual Interventions in Clinical Care",
            details: ["Practical clinical protocols for integrating psycho-spiritual care into patient pathways."],
          },
          {
            label: "Track C",
            title: "Chronic Illness Management & Integrative Supportive Care",
            details: ["Long-term supportive care models for oncology, cardiology, and chronic conditions."],
          },
        ],
      },
      {
        id: "lunch-break",
        timeSlot: "1:00 pm – 2:00 pm",
        title: "Lunch Break",
        track: "general",
        hallOrFormat: "Dining & Exhibition Area",
        speakers: ["Networking Lunch"],
        summary: "Mid-day lunch and exhibition visit.",
      },
      {
        id: "scientific-session-3",
        timeSlot: "2:00 pm – 3:00 pm",
        title: "Scientific Session 3: Advancing Evidence and Outcomes in Integrative Healthcare",
        track: "symposia",
        hallOrFormat: "3 Parallel Tracks & Panel Discussion",
        speakers: ["Invited Speakers & Panelists"],
        summary: "Measurement, clinical outcomes, and a dedicated panel discussion on scaling integrative care.",
        subTracks: [
          {
            label: "Parallel Tracks",
            title: "3 Concurrent Tracks on Evidence & Outcomes",
            details: ["Presentations on patient-reported outcomes, biomarkers, and clinical pathway evaluation."],
          },
          {
            label: "Panel Discussion",
            title: "Integrating Psychosocial & Spiritual Care: Challenges, Opportunities & Way Forward",
            details: ["Interdisciplinary panel examining implementation barriers, policy alignment, and next steps."],
          },
        ],
      },
      {
        id: "scientific-session-4",
        timeSlot: "3:00 pm – 3:40 pm",
        title: "Scientific Session 4: Emerging Frontiers in Healing: Digital Innovations, Ethics and Policy",
        track: "symposia",
        hallOrFormat: "Parallel Tracks A, B & C",
        speakers: ["Invited Faculty"],
        summary: "Three concurrent tracks exploring digital tools, financing models, and ethical governance.",
        subTracks: [
          {
            label: "Track A",
            title: "AI in Healthcare",
            details: ["Digital innovations and artificial intelligence supporting psychosocial and spiritual care."],
          },
          {
            label: "Track B",
            title: "Access, Financing & Sustainability",
            details: ["Models for equitable access, institutional financing, and long-term program sustainability."],
          },
          {
            label: "Track C",
            title: "Ethical, Cultural, Equity & Policy Dimensions",
            details: ["Cultural sensitivity, ethics, health equity, and policy integration in holistic care."],
          },
        ],
      },
      {
        id: "oral-paper-presentations",
        timeSlot: "3:40 pm – 4:40 pm",
        title: "Oral Paper Presentations (Tracks A, B & C)",
        track: "symposia",
        hallOrFormat: "3 Parallel Oral Presentation Tracks",
        speakers: [
          "Prof. Ganesh Ramakrishnan",
          "Dr. Sanghamitra Bora",
          "Prof. Amool R Singh",
          "Prof. Vismita Paliwal",
          "Prof. Ananta Giri",
          "Prof. Kamayani Mathur",
        ],
        summary: "Peer-reviewed oral paper presentations evaluated across three concurrent academic tracks.",
        subTracks: [
          {
            label: "Track A",
            title: "Oral Paper Presentations — Track A",
            chairOrMeta: "Chairperson: Prof. Ganesh Ramakrishnan · Evaluator: Dr. Sanghamitra Bora",
            details: ["Selected original research and clinical paper presentations."],
          },
          {
            label: "Track B",
            title: "Oral Paper Presentations — Track B",
            chairOrMeta: "Chairperson: Prof. Amool R Singh · Evaluator: Prof. Vismita Paliwal",
            details: ["Selected original research and clinical paper presentations."],
          },
          {
            label: "Track C",
            title: "Oral Paper Presentations — Track C",
            chairOrMeta: "Chairperson: Prof. Ananta Giri · Evaluator: Prof. Kamayani Mathur",
            details: ["Selected original research and clinical paper presentations."],
          },
        ],
      },
      {
        id: "tea-break-evening",
        timeSlot: "4:40 pm – 5:00 pm",
        title: "Tea Break",
        track: "general",
        hallOrFormat: "Exhibition & Networking Area",
        speakers: ["Evening Refreshments"],
        summary: "Afternoon tea break prior to the International Keynote Lecture.",
      },
      {
        id: "international-keynote",
        timeSlot: "5:00 pm – 5:30 pm",
        title: "International Keynote Lecture: Advancing Global Standards in Spiritual Care",
        track: "plenary",
        hallOrFormat: "Conference Full Auditorium",
        speakers: [
          "Dr. Christina Puchalski (Founder & Executive Director, GWish; Professor of Medicine, The George Washington University, Washington DC)",
          "Chairperson: Dr. Prasanna Tadi",
        ],
        summary: "Keynote address on global standards, clinical education, and interprofessional spiritual care.",
      },
      {
        id: "valedictory-function",
        timeSlot: "5:40 pm – 6:15 pm",
        title: "Valedictory Function",
        track: "general",
        hallOrFormat: "Conference Full Auditorium",
        speakers: ["Dr. Vijay Kumar Gawali (Patron, IPSICON 2027)"],
        summary: "Closing synthesis, memento presentations, and formal vote of thanks.",
        subTracks: [
          {
            label: "5:40 – 5:55 pm",
            title: "Conference Highlights & Take-Home Messages",
            details: ["Summary of key scientific insights and clinical takeaways from IPSICON 2027."],
          },
          {
            label: "5:55 – 6:05 pm",
            title: "Presentation of Mementos",
            details: ["Acknowledgement of chairs, evaluators, speakers, and organizing contributors."],
          },
          {
            label: "6:05 – 6:15 pm",
            title: "Vote of Thanks",
            details: ["Delivered by Dr. Vijay Kumar Gawali, Patron, IPSICON 2027."],
          },
        ],
      },
      {
        id: "gala-dinner",
        timeSlot: "7:30 pm – 9:30 pm",
        title: "Gala Dinner & Networking",
        track: "general",
        hallOrFormat: "Conference Dining Venue",
        speakers: ["All Registered Delegates, Faculty & Guests"],
        summary: "Evening gala dinner and interdisciplinary networking.",
      },
    ],
  },
];
