import { conference } from "./conference";
import { conferenceBrochure } from "./conferenceBrochure";

export const profileTabs = [
  { id: "committee", label: "Organizing Committee" },
  { id: "international", label: "International Speakers" },
  { id: "national", label: "National Speakers" },
] as const;

export type ProfileCategory = (typeof profileTabs)[number]["id"];

export interface ProfileMember {
  id: string;
  name: string;
  role: string;
  groupLabel: string;
  affiliation: string;
  category: ProfileCategory;
  placeholderLabel: string;
  dimensions: { width: number; height: number };
  photoUrl?: string;
}

export interface AboutOverview {
  heading: string;
  paragraphs: readonly string[];
  cmeNote: string;
  dates: string;
  host: { name: string; location: string };
  welcome: {
    heading: string;
    paragraphs: readonly string[];
    attribution: string;
  };
}

export const aboutOverview: AboutOverview = {
  heading: "About IPSICON 2027",
  paragraphs: [
    "IPSICON 2027 (Global Conference 2027 on Integrating Psychosocial and Spiritual Interventions in Healthcare) is an interdisciplinary platform bringing together clinicians, researchers, mental health professionals, spiritual care providers, academicians, healthcare leaders, and policy advocates.",
    "Hosted by Bhaktivedanta Hospital & Research Institute in collaboration with the Indian Academy of Health Psychology (IAHP) and the Indian Association of Palliative Care (IAPC), the conference advances holistic, patient-centered care through keynotes, scientific sessions, workshops, and panel discussions.",
  ],
  cmeNote: conferenceBrochure.cmeNote,
  dates: conference.dates.label,
  host: { name: conference.venue.name, location: conference.venue.location },
  welcome: {
    heading: "Welcome Message from the Organizing Committee",
    paragraphs: [
      "On behalf of the Organizing Committee of the Global Conference on Integrating Psychosocial and Spiritual Interventions in Healthcare (IPSICON 2027), we warmly invite you to join us on 23rd and 24th January 2027 in Mumbai. Centered on the focal theme 'Reimagining Psychosocial and Spiritual Interventions in Holistic Clinical Care', the conference brings together clinicians, researchers, mental health professionals, spiritual care providers, and academicians to advance evidence-based, patient-centered holistic care.",
      "Over two days, participants will engage in keynote addresses, pre-conference workshops, panel discussions, and oral paper presentations designed to foster interdisciplinary dialogue, research collaboration, and clinical capacity building.",
    ],
    attribution:
      "We look forward to welcoming you to Mumbai for an inspiring academic experience. Dr. Ajay Sankhe, Chief Patron, IPSICON 2027 · Director & Founder Member, Bhaktivedanta Hospital & Research Institute",
  },
};

const portraitDimensions = { width: 200, height: 200 };

// TODO: Replace all portrait placeholders with client-supplied portraits.
export const organizingCommittee: readonly ProfileMember[] = [
  {
    id: "ajay-sankhe",
    name: "Dr. Ajay Sankhe",
    role: "Chief Patron",
    groupLabel: "Chief Patron",
    affiliation: "Director & Founder Member",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr. Ajay Sankhe.jpg",
  },
  {
    id: "anand-kumar",
    name: "Prof. Anand Kumar",
    role: "Advisor",
    groupLabel: "Advisor",
    affiliation: "President, Indian Academy of Health Psychology (IAHP)",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Professor Anand Kumar.jpg",
  },
  {
    id: "hrishikesh-mafatlal",
    name: "Mr. Hrishikesh Mafatlal",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Chairman",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Hrishikesh.jpg",
  },
  {
    id: "praveen-muley",
    name: "Mr. Praveen Muley",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Additional Director of Non-Clinical Services",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Praveen Muley.jpg",
  },
  {
    id: "devendra-save",
    name: "Dr. Devendra Save",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Consultant Psychiatrist",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Devendra Save.jpg",
  },
  {
    id: "vishnu-agarwal",
    name: "Dr. Vishnu Agarwal",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Onco Surgery Consultant & Head",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/De Vishnu Agarwal.jpg",
  },
  {
    id: "vg-shanbhag",
    name: "Dr. V. G. Shanbhag",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Trustee, Deputy Director (Spiritual & Palliative Care)",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr V G Shanbhag.jpg",
  },
  {
    id: "siva-prasad-gourbathini",
    name: "Dr. Siva Prasad Gourbathini",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Deputy Director, Medical Services",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr. Siva Prasad.JPG",
  },
  {
    id: "sandeep-patil",
    name: "Dr. Sandeep Patil",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Cardiology Consultant & Head",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Sandeep Patil.jpg",
  },
  {
    id: "nirmal-raut",
    name: "Dr. Nirmal Raut",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Consultant Medical Oncologist",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Nirmal Raut.jpg",
  },
  {
    id: "vijay-gawali-patron",
    name: "Dr. Vijay K Gawali",
    role: "Patron / Director & Scientific Chairperson",
    groupLabel: "Patrons / Directors · Scientific Chairpersons",
    affiliation: "Head Clinical Research & Academics, Medical Superintendent - Centres of Excellence, NABH Assessor - EC & Clinical Trials Accreditation",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Vijay Kr Gawali.jpg",
  },
  {
    id: "surendran-veeraiah",
    name: "Dr. Surendran Veeraiah",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Professor & HOD Dept. of Psycho-Oncology & RCTC Cancer Institute, Chennai",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Surendran Veeraih.jpg",
  },
  {
    id: "sujay-prabhugaonkar",
    name: "Dr. Sujay Prabhugaonkar",
    role: "Patron / Director",
    groupLabel: "Patrons / Directors",
    affiliation: "Psychiatrist, Bhaktivedanta Hospital & Research Institute, Mumbai",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    // TODO: Supply portrait for Dr. Sujay Prabhugaonkar in public/Speacker/
  },
  {
    id: "suraj-bhagde",
    name: "Dr. Suraj Bhagde",
    role: "Scientific Chairperson",
    groupLabel: "Scientific Chairpersons",
    affiliation: "Core Group Member, HOD - Ophthalmology & Medical Coordinator, Swami Shraddhanand Hospital",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Suraj Bhagde.jpg",
  },
  {
    id: "rekha-wagani",
    name: "Dr. Rekha Wagani",
    role: "Scientific Chairperson",
    groupLabel: "Scientific Chairpersons",
    affiliation: "Clinical Psychologist, Researcher, PhD Psychology",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Dr Rekha Wagani.jpg",
  },
  {
    id: "achyut-sankhe",
    name: "Mr. Achyut Sankhe",
    role: "Organizing Secretary",
    groupLabel: "Organizing Secretary",
    affiliation: "Business and Operations Excellence Consultant, Centre of Excellence",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Achyut Sankhe.jpg",
  },
  {
    id: "ajay-gadari",
    name: "Mr. Ajay Gadari",
    role: "Finance Secretary",
    groupLabel: "Finance Secretary",
    affiliation: "Finance",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Mr. Ajay Gadhri.jpg",
  },
  {
    id: "aleya-sanyal",
    name: "Dr. Aleya Sanyal",
    role: "Convener",
    groupLabel: "Conveners",
    affiliation: "Counselor, Oncology Centre of Excellence",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Aleya Sanyal.jpg",
  },
  {
    id: "papiya-sanyal",
    name: "Dr. Papiya Sanyal",
    role: "Convener",
    groupLabel: "Conveners",
    affiliation: "Counselor, Cardiac Centre of Excellence",
    category: "committee",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
    photoUrl: "/Speacker/Papiya Sanyal.jpg",
  },
];

// TODO: Replace all international speaker portrait placeholders with client-supplied portraits.
export const internationalSpeakers: readonly ProfileMember[] = [
  {
    id: "christina-puchalski",
    name: "Dr. Christina Puchalski",
    role: "MD, MS, OCDS, FACP, FAAHPM",
    groupLabel: "International Speaker",
    affiliation: "Founder & Executive Director, GWish; Eugene Meyer Endowed Professor of Medicine, The George Washington University, Washington DC, USA",
    category: "international",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
  },
  {
    id: "prasanna-tadi",
    name: "Dr. Prasanna Tadi",
    role: "Stroke & Vascular Neurologist, ABPN Diplomate; FAAN, FAHA",
    groupLabel: "International Speaker",
    affiliation: "Florida, USA; Co-Founder, PeerPulse Coaching",
    category: "international",
    placeholderLabel: "[Portrait Placeholder]",
    dimensions: portraitDimensions,
  },
];

// TODO: Replace all national speaker portrait placeholders with client-supplied portraits.
export const nationalSpeakers: readonly ProfileMember[] = conferenceBrochure.national.map((speaker) => ({
  ...speaker,
  groupLabel: "National Speaker",
  category: "national",
  placeholderLabel: "[Portrait Placeholder]",
  dimensions: portraitDimensions,
}));

export const profileMembers: readonly ProfileMember[] = [
  ...organizingCommittee,
  ...internationalSpeakers,
  ...nationalSpeakers,
];
