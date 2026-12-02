type BrochureProfile = {
  id: string;
  name: string;
  role: string;
  affiliation: string;
};

export const conferenceBrochure = {
  title: "Global Conference 2027 on Integrating Psychosocial and Spiritual Interventions in Healthcare (IPSICON-2027)",
  shortTitle: "IPSICON 2027",
  themeLead: "Global Conference 2027 on",
  subject: "Integrating Psychosocial and Spiritual Interventions in Healthcare",
  focalTheme: "Reimagining Psychosocial and Spiritual Interventions in Holistic Clinical Care",
  dates: {
    label: "23–24 January 2027",
    start: "2027-01-23",
    end: "2027-01-24",
    workshops: "23 January 2027 · Pre-conference workshops",
    conference: "24 January 2027 · Conference",
  },
  organizer: {
    name: "Bhaktivedanta Hospital & Research Institute",
    website: "https://www.bhaktivedantahospital.com",
    city: "Mumbai",
  },
  partners: [
    { acronym: "IAHP", name: "Indian Academy of Health Psychology" },
    { acronym: "IAPC", name: "Indian Association of Palliative Care" },
  ],
  cmeNote: "CME credit points have been applied for.",
  introduction: "IPSICON 2027 brings clinicians, researchers, mental health professionals, spiritual care providers, and healthcare leaders together to explore evidence-based, patient-centred care. Keynotes, scientific sessions, workshops, and panel discussions focus on integrating psychosocial and spiritual interventions into clinical practice.",
  welcome: {
    name: "Dr. Ajay Sankhe",
    role: "Chief Patron, IPSICON 2027 · Director & Founder Member",
    message: "On behalf of the IPSICON 2027 Organizing Committee, I extend my heartfelt invitation to join us at this landmark event. Your presence and contributions will undoubtedly enrich the academic rigor, interdisciplinary exchange, and collective vision of IPSICON 2027. We look forward to welcoming you to Mumbai for an inspiring and memorable conference experience.",
  },
  // TODO: Add approved portraits. The scientific chair and patron listed twice in the brochure share one profile.
  committee: [
    { id: "ajay-sankhe", name: "Dr. Ajay Sankhe", role: "Chief Patron", affiliation: "Director & Founder Member" },
    { id: "anand-kumar", name: "Prof. Anand Kumar", role: "Advisor", affiliation: "President, Indian Academy of Health Psychology (IAHP)" },
    { id: "hrishikesh-mafatlal", name: "Mr. Hrishikesh Mafatlal", role: "Director / Patron", affiliation: "Chairman" },
    { id: "praveen-muley", name: "Mr. Praveen Muley", role: "Director / Patron", affiliation: "Additional Director of Non-Clinical Services" },
    { id: "devendra-save", name: "Dr. Devendra Save", role: "Director / Patron", affiliation: "Consultant Psychiatrist" },
    { id: "vishnu-agarwal", name: "Dr. Vishnu Agarwal", role: "Director / Patron", affiliation: "Onco Surgery Consultant & Head" },
    { id: "vg-shanbhag", name: "Dr. V. G. Shanbhag", role: "Director / Patron", affiliation: "Trustee and Deputy Director, Spiritual & Palliative Care" },
    { id: "siva-prasad-gourbathini", name: "Dr. Siva Prasad Gourbathini", role: "Director / Patron", affiliation: "Deputy Director, Medical Services" },
    { id: "sandeep-patil", name: "Dr. Sandeep Patil", role: "Director / Patron", affiliation: "Cardiology Consultant & Head" },
    { id: "nirmal-raut", name: "Dr. Nirmal Raut", role: "Director / Patron", affiliation: "Consultant Medical Oncologist" },
    { id: "vijay-gawali", name: "Dr. Vijay K Gawali", role: "Director / Patron and Scientific Chairperson", affiliation: "Head, Clinical Research & Academics; Medical Superintendent, Centres of Excellence; NABH Assessor for EC & Clinical Trials Accreditation" },
    { id: "surendran-veeraiah", name: "Dr. Surendran Veeraiah", role: "Director / Patron", affiliation: "Professor & HOD, Department of Psycho-Oncology & RCTC, Cancer Institute, Chennai" },
    { id: "sujay-prabhugaonkar", name: "Dr. Sujay Prabhugaonkar", role: "Director / Patron", affiliation: "Psychiatrist, Bhaktivedanta Hospital & Research Institute, Mumbai" },
    { id: "suraj-bhagde", name: "Dr. Suraj Bhagde", role: "Scientific Chairperson", affiliation: "Core Group Member, HOD of Ophthalmology & Medical Coordinator, Swami Shraddhanand Hospital" },
    { id: "rekha-wagani", name: "Dr. Rekha Wagani", role: "Scientific Chairperson", affiliation: "Clinical Psychologist and Researcher, PhD Psychology" },
    { id: "achyut-sankhe", name: "Mr. Achyut Sankhe", role: "Organizing Secretary", affiliation: "Business and Operations Excellence Consultant, Centre of Excellence" },
    { id: "ajay-gadari", name: "Mr. Ajay Gadari", role: "Finance Secretary", affiliation: "Finance" },
    { id: "aleya-sanyal", name: "Dr. Aleya Sanyal", role: "Convener", affiliation: "Counselor, Oncology Centre of Excellence" },
    { id: "papiya-sanyal", name: "Dr. Papiya Sanyal", role: "Convener", affiliation: "Counselor, Cardiac Centre of Excellence" },
  ] satisfies BrochureProfile[],
  international: [
    { id: "christina-puchalski", name: "Dr. Christina Puchalski", role: "MD, MS, OCDS, FACP, FAAHPM", affiliation: "Founder & Executive Director, GWish; Eugene Meyer Endowed Professor of Medicine, The George Washington University, Washington DC, USA" },
    { id: "prasanna-tadi", name: "Dr. Prasanna Tadi", role: "Stroke & Vascular Neurologist, ABPN Diplomate; FAAN, FAHA", affiliation: "Co-Founder, PeerPulse Coaching, Florida, USA" },
  ] satisfies BrochureProfile[],
  national: [
    { id: "geeta-joshi", name: "Prof. (Dr.) Geeta Joshi", role: "President", affiliation: "Indian Association of Palliative Care (IAPC), Gujarat" },
    { id: "jayita-deodhar", name: "Dr. Jayita Deodhar", role: "Treasurer, Board of Directors, International Psycho-Oncology Society (IPOS)", affiliation: "Professor, Department of Palliative Medicine, Tata Memorial Hospital, Mumbai" },
    { id: "ganesh-ramakrishnan", name: "Prof. Ganesh Ramakrishnan", role: "Founding Director, BharatGen", affiliation: "Bank of Baroda Chair Professor in Digital Entrepreneurship, Computer Science and Engineering, Indian Institute of Technology Bombay" },
    { id: "rajesh-ranjan", name: "Dr. Rajesh Ranjan", role: "Chairman, Board of Governors", affiliation: "Cardiologist, Sabah Al Ahmad Cardiac Centre, Kuwait" },
    { id: "kamayani-mathur", name: "Sr. Prof. (Dr.) Kamayani Vikram Mathur", role: "Former Director and Head", affiliation: "Department of Psychology, Gujarat University, Ahmedabad" },
    { id: "sanghamitra-sau-sengupta", name: "Dr. Sanghamitra Sau Sengupta", role: "Registered Medical Practitioner; Senior Health Psychologist & Psychotherapist", affiliation: "Founder, Sri Healthcare – Research International (SHRI), Mumbai" },
    { id: "sagar-mundada", name: "Dr. Sagar Mundada", role: "Consulting Psychiatrist & De-addiction Specialist", affiliation: "Head of Mental Health, Healthspring" },
    { id: "savita-goswami", name: "Dr. Savita Goswami", role: "Clinical Psychologist and Psycho-Oncologist", affiliation: "Tata Memorial Hospital, Mumbai" },
    { id: "amool-singh", name: "Prof. (Dr.) Amool R. Singh", role: "Professor & Head, Department of Clinical Psychology", affiliation: "RINPAS, Kanke, Ranchi, Jharkhand, India" },
    { id: "sanghamitra-bora", name: "Dr. Sanghamitra Bora", role: "Honorary Secretary, IAPC; Senior Consultant, Palliative Medicine", affiliation: "Director, Arujivn Healthcare Foundation, Guwahati" },
    { id: "ashwin-mathur", name: "Dr. Ashwin Mathur", role: "Professor and Head, Department of Palliative Medicine", affiliation: "SMS Medical College, Jaipur, Rajasthan" },
    { id: "keshav-sharma", name: "Ms. Keshav Sharma", role: "Director, Psychosocial Counseling", affiliation: "CanSupport, New Delhi" },
  ] satisfies BrochureProfile[],
  subThemes: [
    "Biopsychosocial and Spiritual Models in Healthcare",
    "Neurobiology and Mechanisms Underlying Healing",
    "Psychosocial and Spiritual Interventions in Clinical Care and Chronic Illness",
    "Advances in Health Psychology for Holistic Healthcare",
    "Chronic Pain Management and Integrative Supportive Care",
    "Geriatric Mental Healthcare, Spiritual Well-Being, and Healthy Aging",
    "Measurement and Outcomes: From Patient-Reported Outcomes to Biomarkers",
    "Integration into Clinical Pathways, Patient Navigation, and Health Systems",
    "Digital Innovations and Artificial Intelligence in Psychosocial and Spiritual Care",
    "Ethical, Cultural, Equity, and Policy Dimensions of Integrative Care",
    "Training and Capacity Building for Interdisciplinary Healthcare Teams",
    "Access, Financing, and Sustainability of Psychosocial and Spiritual Care",
  ],
  workshops: {
    time: "2 pm–5 pm (3 hours)",
    indianFee: 2000,
    internationalFee: 2400,
    items: [
      { id: "competency-based-practice", title: "Developing Psycho-Spiritual Interventionists for Clinical Practice: A Competency-Based Approach", facilitator: "Dr. Rekha Wagani", affiliation: "Researcher in Indian Psychology, Health & Wellbeing, Mumbai" },
      { id: "theory-to-evidence", title: "Designing & Evaluating Psycho-Spiritual Interventions: From Theory to Evidence", facilitator: "Ms. Keshav Sharma", affiliation: "Director, Psychosocial Counseling, CanSupport, New Delhi" },
      { id: "research-methodology", title: "Research Methodology in Psychosocial & Spiritual Health", facilitator: "Dr. Vijay Kumar Gawali", affiliation: "Head, Clinical Research & Academics; Medical Superintendent, Centres of Excellence; NABH Assessor for EC & Clinical Trials Accreditation, BVH, Mumbai" },
    ],
    notes: [
      "Registration fees are non-refundable once submitted.",
      "Kit bags are unavailable for spot registrations and accompanying persons.",
      "Workshop selections are final and cannot be changed or exchanged.",
      "Rates include applicable taxes and charges.",
    ],
  },
  abstracts: {
    deadline: "15 December 2026",
    email: "ipsicon.conference@bhaktivedantahospital.com",
    requirements: [
      "Submit original, unpublished academic work in English as a Microsoft Word file (.doc or .docx). PDF files are not accepted.",
      "Use A4 paper and double spacing. The abstract must be no more than 250 words.",
      "At the top of the file, use 14-point Times New Roman for the paper title, author names, institutional affiliations, and corresponding author’s email.",
      "Use 12-point Times New Roman for the main text. Include Background, Objectives, Methods, Results, and Conclusions where applicable, followed by at least three keywords.",
      "The Scientific Committee peer-reviews submissions and notifies authors by email. At least one author of an accepted abstract must register.",
      "Accepted abstracts are scheduled for oral PowerPoint presentation. Certificates are issued only to registered authors and co-authors.",
    ],
  },
  registration: {
    feePeriods: ["Early bird · 20 October 2026", "Up to 14 December 2026", "From 15 December 2026"],
    fees: [
      { id: "students", category: "Research Scholars & Students", amounts: [3000, 4500, 6000] },
      { id: "professional", category: "Professional Delegate", amounts: [4500, 6000, 8000] },
      { id: "accompanying", category: "Accompanying Person", amounts: [4000, 4000, 4000] },
      { id: "invited", category: "Invited Speaker", amounts: [5000, 6500, 8500] },
      { id: "international", category: "International Delegates", amounts: [9000, 12000, 16000] },
    ],
    inclusions: [
      "Conference kit with bag, notepad, pen and ID card. Kit bags are unavailable for spot registrations and accompanying persons.",
      "Breakfast, lunch and evening tea on the conference day.",
      "Cultural Fiesta followed by a welcome dinner on 23 January 2027.",
      "Access to the inaugural function, scientific sessions and valedictory function.",
    ],
    exclusions: "Fees are per person and exclude travel, accommodation and local transport.",
    studentProof: "Students must provide a bonafide certificate, valid ID card, or fee receipt from their department or institute.",
    bank: {
      accountName: "SHRI CHAITANYA HEALTH AND CARE TRUST",
      currentAccount: "924010017182810",
      branch: "Axis Bank, Mira Road, 401107, Mumbai (MH), India",
      ifsc: "UTIB0000573",
    },
  },
  venue: {
    street: "Srishti Complex, Sector 1, Bhaktivedanta Swami Marg",
    location: "Mira Road East, Thane, Maharashtra 401107",
    airport: "Approximately 20–23 km (45–90 minutes) from Chhatrapati Shivaji Maharaj International Airport (BOM).",
    transport: ["App-based cabs and prepaid taxis", "Local train"],
  },
  contact: {
    email: "ipsicon.conference@bhaktivedantahospital.com",
    phone: "+91 9324892918",
    additionalPhone: "+91 9323079726",
  },
} as const;

export function formatBrochureFee(amount: number) {
  return `INR ${amount.toLocaleString("en-IN")}`;
}
