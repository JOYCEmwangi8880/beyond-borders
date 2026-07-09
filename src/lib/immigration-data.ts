export type VisaType = "tourist" | "student" | "work" | "family";

export interface Country {
  slug: string;
  name: string;
  flag: string;
  tagline: string;
  image: string;
  processingTime: string;
  currency: string;
  highlights: string[];
}

export const COUNTRIES: Country[] = [
  {
    slug: "canada",
    name: "Canada",
    flag: "🇨🇦",
    tagline: "Opportunity across every province",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80",
    processingTime: "4–12 weeks",
    currency: "CAD",
    highlights: ["IRCC online portal", "Biometrics required", "Express Entry pathways"],
  },
  {
    slug: "germany",
    name: "Germany",
    flag: "🇩🇪",
    tagline: "Europe's economic heartland",
    image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1200&q=80",
    processingTime: "6–12 weeks",
    currency: "EUR",
    highlights: ["Schengen access", "Blockstudienplatz proof", "APS certificate (select)"],
  },
  {
    slug: "australia",
    name: "Australia",
    flag: "🇦🇺",
    tagline: "Sun-soaked skilled migration",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80",
    processingTime: "4–10 weeks",
    currency: "AUD",
    highlights: ["ImmiAccount online", "Points-tested streams", "Health & character checks"],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    flag: "🇨🇭",
    tagline: "Precision, alpine, prestigious",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    processingTime: "8–12 weeks",
    currency: "CHF",
    highlights: ["Canton-specific rules", "Proof of accommodation", "Financial guarantees"],
  },
  {
    slug: "ireland",
    name: "Ireland",
    flag: "🇮🇪",
    tagline: "Welcoming, English-speaking Europe",
    image: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=1200&q=80",
    processingTime: "4–8 weeks",
    currency: "EUR",
    highlights: ["AVATS online form", "Letter of acceptance (student)", "Proof of funds"],
  },
  {
    slug: "new-zealand",
    name: "New Zealand",
    flag: "🇳🇿",
    tagline: "Lifestyle at the edge of the world",
    image: "https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=1200&q=80",
    processingTime: "3–8 weeks",
    currency: "NZD",
    highlights: ["Immigration Online", "Medical & X-ray (some)", "Character declarations"],
  },
];

export const VISA_TYPES: { slug: VisaType; label: string; description: string; icon: string }[] = [
  { slug: "tourist", label: "Tourist / Visitor", description: "Short-stay travel, family visits, tourism.", icon: "✈️" },
  { slug: "student", label: "Student", description: "Study permits, university enrolment, language schools.", icon: "🎓" },
  { slug: "work", label: "Work", description: "Employer-sponsored, skilled worker, working holiday.", icon: "💼" },
  { slug: "family", label: "Family / Partner", description: "Spouse, dependent, partner and family reunification.", icon: "🏡" },
];

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  category: "identity" | "financial" | "purpose" | "supporting";
  premium?: boolean;
}

export const BASE_CHECKLIST: ChecklistItem[] = [
  { id: "passport", title: "Valid passport (6+ months validity)", description: "Clear color scan of the bio-data page.", category: "identity" },
  { id: "photo", title: "Biometric photo", description: "Recent passport-style photo meeting country specs.", category: "identity" },
  { id: "form", title: "Completed application form", description: "The official form from the destination country's portal.", category: "identity" },
  { id: "bank", title: "Bank statements (last 6 months)", description: "Show consistent balance and income flow.", category: "financial" },
  { id: "funds", title: "Proof of sufficient funds", description: "Country-specific minimum threshold.", category: "financial" },
  { id: "employment", title: "Employment / income proof", description: "Employer letter, pay slips, or tax returns.", category: "financial" },
  { id: "travel", title: "Travel itinerary", description: "Flight reservation and accommodation booking.", category: "purpose", premium: true },
  { id: "insurance", title: "Travel / health insurance", description: "Minimum coverage as required by destination.", category: "purpose", premium: true },
  { id: "cover", title: "Cover letter", description: "Clear statement of purpose and travel plan.", category: "purpose", premium: true },
  { id: "ties", title: "Proof of ties to home country", description: "Property, family, employment continuity.", category: "supporting", premium: true },
  { id: "sponsor", title: "Sponsor / invitation letter", description: "Where applicable — signed and dated.", category: "supporting", premium: true },
  { id: "translations", title: "Certified translations", description: "For any document not in destination language / English.", category: "supporting", premium: true },
];

export const VISA_SPECIFIC: Record<VisaType, ChecklistItem[]> = {
  tourist: [
    { id: "return-ticket", title: "Return flight reservation", description: "Confirmed onward or return ticket.", category: "purpose" },
    { id: "hotel", title: "Hotel bookings", description: "Full itinerary of accommodation.", category: "purpose" },
  ],
  student: [
    { id: "acceptance", title: "Letter of Acceptance", description: "From a recognized institution.", category: "purpose" },
    { id: "transcripts", title: "Academic transcripts", description: "Certified copies of prior education.", category: "supporting" },
    { id: "language", title: "Language test results", description: "IELTS, TOEFL, TestDaF, etc.", category: "supporting", premium: true },
  ],
  work: [
    { id: "offer", title: "Employment offer / contract", description: "Signed employer offer letter.", category: "purpose" },
    { id: "lmia", title: "Work authorization (LMIA / sponsorship)", description: "Government approval where required.", category: "purpose", premium: true },
    { id: "cv", title: "Detailed CV / resume", description: "Chronological, matches offer.", category: "supporting" },
  ],
  family: [
    { id: "relationship", title: "Proof of relationship", description: "Marriage certificate, birth certificates, photos.", category: "purpose" },
    { id: "sponsor-status", title: "Sponsor legal status", description: "Sponsor's residence / citizenship proof.", category: "purpose" },
    { id: "communication", title: "Communication history", description: "Messages, call logs, joint records.", category: "supporting", premium: true },
  ],
};

export const TIMELINE_STEPS = [
  { week: "Week 1–2", title: "Research & Eligibility", desc: "Confirm visa type, read official requirements, print the pack." },
  { week: "Week 2–4", title: "Gather Documents", desc: "Collect identity, financial and purpose documents." },
  { week: "Week 4–5", title: "Fill Application", desc: "Complete the official form carefully; double-check every field." },
  { week: "Week 5–6", title: "Book Appointment", desc: "Biometrics / interview at consulate or VFS center." },
  { week: "Week 6+", title: "Submit & Track", desc: "Submit application, keep receipts, track status online." },
];

export const INTERVIEW_TIPS = [
  { q: "Why this country?", a: "Answer with specific, personal reasons tied to your visa purpose." },
  { q: "How will you fund your stay?", a: "Reference the exact figures on your bank statements and sponsors." },
  { q: "What are your ties to home?", a: "Family, property, ongoing employment or studies you'll return to." },
  { q: "What is your travel plan?", a: "Walk through your itinerary chronologically with dates and cities." },
  { q: "Who will you meet?", a: "If visiting family or a host, know their full name, address and relationship." },
];
