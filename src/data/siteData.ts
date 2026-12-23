export type PageRoute =
  | 'home'
  | 'services'
  | 'about'
  | 'approach'
  | 'insights'
  | 'article'
  | 'contact';

export interface ArticleData {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaway: string;
}

/**
 * Single source of truth for phone & WhatsApp contact.
 */
export const CONTACT_PHONE = '+91 99984 08449';
export const WHATSAPP_NUMBER = CONTACT_PHONE.replace(/\D/g, '');
export const PHONE_TEL_HREF = `tel:${CONTACT_PHONE.replace(/\s+/g, '')}`;

/**
 * Single configuration object for office hours (India Standard Time).
 * Mon–Sat 10:00 AM – 7:00 PM, Sunday closed.
 */
export const OFFICE_HOURS = {
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  openHour: 10,
  openMinute: 0,
  closeHour: 19,
  closeMinute: 0,
  openDays: [1, 2, 3, 4, 5, 6] as readonly number[], // Mon (1) .. Sat (6)
  summary: 'Mon – Sat · 10:00 AM – 7:00 PM',
  sundayNote: 'Sunday Closed',
  schedule: [
    { day: 'Monday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Tuesday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Wednesday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Thursday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Friday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Saturday', hours: '10:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ],
} as const;

/**
 * Optional track-record figures. Kept hidden in UI while null.
 */
export const EXPERIENCE_STATS: { years: number | null; visas: number | null } = {
  years: null,
  visas: null,
};

export const MAP_COORDS = {
  lat: 22.3208799,
  lng: 73.1997087,
} as const;

const ADDRESS_LINE_1 = '402 Vinayak Square, behind Srushti Avenue, Pani Tanki Rd';
const ADDRESS_LINE_2 = 'Amrapali Complex, Karelibaug, Vadodara, Gujarat';
const FULL_ADDRESS = `${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}`;

export const BUSINESS = {
  shortName: 'Rudra Overseas',
  subtitle: 'CONSULTANT',
  fullName: 'Rudra Overseas Consultant',
  category: 'Overseas Education Consultant',
  city: 'Vadodara',
  state: 'Gujarat',
  neighborhood: 'Karelibaug · Vadodara',
  addressLine1: ADDRESS_LINE_1,
  addressLine2: ADDRESS_LINE_2,
  fullAddress: FULL_ADDRESS,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${MAP_COORDS.lat},${MAP_COORDS.lng}`,
  mapsPlaceUrl:
    'https://www.google.com/maps/place/Rudra+Overseas+Consultant/@22.3208848,73.1971338,17z',
  mapsEmbedUrl: `https://www.google.com/maps?q=${MAP_COORDS.lat},${MAP_COORDS.lng}&z=17&output=embed`,
  phoneDisplay: CONTACT_PHONE,
  whatsappNumber: WHATSAPP_NUMBER,
  telHref: PHONE_TEL_HREF,
  hoursSummary: OFFICE_HOURS.summary,
  hoursTable: OFFICE_HOURS.schedule,
};

export const DESTINATIONS = ['UK', 'USA', 'Canada', 'Australia'] as const;

export const DESTINATION_LABELS: Record<(typeof DESTINATIONS)[number], string> = {
  UK: 'United Kingdom (UK)',
  USA: 'United States (USA)',
  Canada: 'Canada',
  Australia: 'Australia',
};

export const SERVICES_CARDS = [
  {
    number: '01.',
    id: 'counselling',
    title: 'Study Abroad Counselling',
    description:
      'One-on-one profile evaluation in Vadodara to match your academic background, budget, and career goals with the right country and intake.',
    tags: ['Profile review', 'Country fit', 'Intake planning'],
    theme: 'sand' as const,
  },
  {
    number: '02.',
    id: 'admissions',
    title: 'University Admissions',
    description:
      'Structured shortlisting, SOP and LOR guidance, and timely application submissions across UK, USA, Canada, and Australia.',
    tags: ['Shortlisting', 'SOP & LOR', 'Applications'],
    theme: 'ink' as const,
  },
  {
    number: '03.',
    id: 'visa',
    title: 'Visa Assistance',
    description:
      'End-to-end student visa file preparation, financial documentation checklists, and interview readiness with clear step-by-step tracking.',
    tags: ['File review', 'Financial docs', 'Interview prep'],
    theme: 'info' as const,
  },
  {
    number: '04.',
    id: 'ielts',
    title: 'IELTS / Exam Guidance',
    description:
      'Focused preparation planning for IELTS and required entrance tests so your scores meet target university and visa thresholds.',
    tags: ['IELTS prep', 'Score strategy', 'Test timelines'],
    theme: 'wood' as const,
  },
];

export const PRACTICES_DETAIL = [
  {
    sectionCode: '(02) PRACTICE 01',
    id: 'counselling',
    titlePrefix: 'Study Abroad',
    titleItalic: 'Counselling',
    description:
      'Clear, practical counselling for Vadodara students and families — comparing UK, USA, Canada, and Australia side by side before you commit.',
    image: '/images/process-counselling.jpg',
    imageAlt: 'Study abroad counsellor reviewing options with a student at a desk',
    dark: false,
    items: [
      {
        num: '01',
        title: 'Academic & career profile assessment',
        detail:
          'We review your academic transcripts, stream preferences, and career plans to map realistic study options.',
      },
      {
        num: '02',
        title: 'Country & intake comparison',
        detail:
          'Compare course structures, tuition ranges, living costs, and intake timelines across UK, USA, Canada, and Australia.',
      },
      {
        num: '03',
        title: 'Budget & timeline planning',
        detail:
          'Plan test dates, application windows, and funding steps in sequence so nothing is rushed at the last minute.',
      },
      {
        num: '04',
        title: 'Parent & family guidance sessions',
        detail:
          'In-person counselling at our Karelibaug office so students and parents have complete clarity together.',
      },
    ],
    outcomes: ['Clear country shortlist', 'Intake calendar', 'Transparent roadmap'],
  },
  {
    sectionCode: '(03) PRACTICE 02',
    id: 'admissions',
    titlePrefix: 'University',
    titleItalic: 'Admissions',
    description:
      'Hands-on assistance from course shortlisting to offer acceptance — keeping every document accurate and submitted on schedule.',
    image: '/images/process-admissions.jpg',
    imageAlt: 'Student submitting prepared university application folder across desk',
    dark: true,
    items: [
      {
        num: '01',
        title: 'Course & university shortlisting',
        detail:
          'Balanced shortlists aligned with your academic scores, test readiness, and post-study goals across UK, USA, Canada, and Australia.',
      },
      {
        num: '02',
        title: 'SOP, LOR & resume structuring',
        detail:
          'Guidance on drafting clear, authentic Statements of Purpose, recommendation briefs, and academic CVs.',
      },
      {
        num: '03',
        title: 'Application filing & tracking',
        detail:
          'Careful verification of transcripts, identity records, and portal submissions with regular follow-ups.',
      },
      {
        num: '04',
        title: 'Offer review & next steps',
        detail:
          'Support with conditional-to-unconditional offer requirements, deposit timelines, and enrolment confirmations.',
      },
    ],
    outcomes: ['Complete application pack', 'On-time submissions', 'Offer clarity'],
  },
  {
    sectionCode: '(04) PRACTICE 03',
    id: 'visa',
    titlePrefix: 'Visa',
    titleItalic: 'Assistance',
    description:
      'Thorough documentation checks and filing support tailored to student visa requirements for the UK, USA, Canada, and Australia.',
    image: '/images/process-visa.jpg',
    imageAlt: 'Student with passport and luggage ready for departure at airport terminal',
    dark: false,
    items: [
      {
        num: '01',
        title: 'Country-specific document checklists',
        detail:
          'Structured checklists covering offer letters, confirmation documents, academic records, and identity proofs.',
      },
      {
        num: '02',
        title: 'Financial & sponsor file verification',
        detail:
          'Careful review of bank statements, education loan letters, and sponsor documentation to prevent avoidable gaps.',
      },
      {
        num: '03',
        title: 'Visa form & appointment support',
        detail:
          'Accurate visa application filing, fee guidance, and biometrics or embassy appointment preparation.',
      },
      {
        num: '04',
        title: 'Credibility & visa interview prep',
        detail:
          'Mock interview sessions focused on explaining your course choice, funding, and study plans clearly.',
      },
    ],
    outcomes: ['Verified document file', 'Interview readiness', 'Pre-departure checklist'],
  },
  {
    sectionCode: '(05) PRACTICE 04',
    id: 'ielts',
    titlePrefix: 'IELTS / Exam',
    titleItalic: 'Guidance',
    description:
      'Targeted exam preparation guidance so you hit the language and entrance requirements for your chosen destination.',
    image: '/images/process-ielts.jpg',
    imageAlt: 'Student studying for IELTS and overseas entrance exams with notebook and laptop',
    dark: true,
    items: [
      {
        num: '01',
        title: 'Diagnostic assessment & score goal',
        detail:
          'Understand the band or score requirements for your target courses across UK, USA, Canada, and Australia.',
      },
      {
        num: '02',
        title: 'Module-by-module IELTS guidance',
        detail:
          'Structured practice across Listening, Reading, Writing, and Speaking with feedback on common scoring gaps.',
      },
      {
        num: '03',
        title: 'Study schedule & mock reviews',
        detail:
          'Timed practice plans tailored around college exams or work schedules in Vadodara.',
      },
      {
        num: '04',
        title: 'Test booking & score alignment',
        detail:
          'Coordinate exam dates with application deadlines so scores arrive well ahead of conditional offer cut-offs.',
      },
    ],
    outcomes: ['Target band clarity', 'Focused module practice', 'Aligned test dates'],
  },
];

export const OFFICE_GALLERY = [
  {
    src: '/images/office-reception.jpg',
    alt: 'Reception area of Rudra Overseas Consultant office in Karelibaug, Vadodara',
    caption: 'Reception',
  },
  {
    src: '/images/office-cabin.jpg',
    alt: 'Private student counselling cabin at Rudra Overseas Consultant',
    caption: 'Counselling cabin',
  },
  {
    src: '/images/office-plaque.jpg',
    alt: 'Rudra Overseas Consultant illuminated office signboard',
    caption: 'Our signboard',
  },
  {
    src: '/images/office-lounge.jpg',
    alt: 'Student and parent waiting lounge with world map wall',
    caption: 'Lounge',
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    badge: 'Step 01',
    title: 'Free Initial Counselling',
    description:
      'Meet our Vadodara desk to evaluate your academic profile, preferred destination, and IELTS or exam readiness.',
    features: [
      'Academic & background review',
      'UK, USA, Canada & Australia comparison',
      'Clear intake & exam timeline',
    ],
    cta: 'Book free consultation',
    featured: false,
  },
  {
    badge: 'End-to-End',
    pill: 'COMPLETE GUIDANCE',
    title: 'Admissions to Visa Track',
    description:
      'Full guidance covering IELTS/exam planning, university admissions, financial checklists, and student visa filing.',
    features: [
      'Everything in Free Counselling',
      'University shortlisting & SOP/LOR support',
      'Complete application & offer tracking',
      'Student visa file & interview prep',
    ],
    cta: 'Book a free consultation',
    featured: true,
  },
  {
    badge: 'Focused Support',
    title: 'IELTS & Visa Readiness',
    description:
      'Dedicated preparation for students who need focused IELTS/exam guidance or structured student visa file assistance.',
    features: [
      'Targeted IELTS / exam study plan',
      'Financial & visa document checklist',
      'Mock visa interview preparation',
    ],
    cta: 'Discuss your plan',
    featured: false,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01 — COUNSELLING',
    num: '01',
    sub: 'First Session',
    title: 'Profile & Country Review',
    desc: 'Free study abroad counselling in Karelibaug, Vadodara to match your goals with UK, USA, Canada, or Australia.',
    image: '/images/process-counselling.jpg',
    imageAlt: 'One-on-one study abroad counselling session with world map backdrop',
    offsetClass: 'lg:mt-24',
    gets: ['Profile evaluation', 'Country comparison', 'Intake timeline'],
  },
  {
    step: '02 — EXAMS',
    num: '02',
    sub: 'Test Prep',
    title: 'IELTS & Exam Guidance',
    desc: 'Structured IELTS and exam preparation aligned with target university score requirements and deadlines.',
    image: '/images/process-ielts.jpg',
    imageAlt: 'Student preparing IELTS notes and practice tests',
    offsetClass: 'lg:mt-16',
    gets: ['Target score plan', 'Section practice', 'Test date scheduling'],
  },
  {
    step: '03 — ADMISSIONS',
    num: '03',
    sub: 'Applications',
    title: 'Admissions & Offers',
    desc: 'Shortlisting courses, refining SOPs and LORs, submitting applications, and managing offer requirements.',
    image: '/images/process-admissions.jpg',
    imageAlt: 'Reviewing and submitting completed university admission documents',
    offsetClass: 'lg:mt-8',
    gets: ['Course shortlist', 'SOP & LOR review', 'Offer follow-up'],
  },
  {
    step: '04 — VISA',
    num: '04',
    sub: 'Filing & Departure',
    title: 'Visa & Pre-Departure',
    desc: 'Complete visa file review, financial document checks, interview practice, and pre-departure readiness.',
    image: '/images/process-visa.jpg',
    imageAlt: 'Approved student ready for international departure with passport',
    offsetClass: 'lg:mt-0',
    gets: ['Document checklist', 'Visa filing support', 'Pre-departure briefing'],
  },
];

export const FAQS = [
  {
    q: 'Where is Rudra Overseas Consultant located and what are your hours?',
    a: `We are located at ${FULL_ADDRESS}. Our office is open ${OFFICE_HOURS.summary} (${OFFICE_HOURS.sundayNote}).`,
  },
  {
    q: 'Which countries do you assist students with?',
    a: 'We guide students from Vadodara and across Gujarat for higher education in the UK, USA, Canada, and Australia.',
  },
  {
    q: 'What services are included in your study abroad support?',
    a: 'We provide study abroad counselling, university admissions support, student visa assistance, and IELTS/exam guidance.',
  },
  {
    q: 'How can I book a free consultation?',
    a: `Use the "Book a free consultation" form on our website to send your details directly on WhatsApp (${CONTACT_PHONE}), or visit our Karelibaug office during working hours.`,
  },
  {
    q: 'Do you help with IELTS and exam preparation alongside admissions?',
    a: 'Yes. We provide IELTS and exam guidance aligned with your target country and university application timeline so your scores are ready on time.',
  },
];

export const ARTICLES: ArticleData[] = [
  {
    slug: 'choosing-between-uk-usa-canada-australia',
    category: 'Counselling',
    readTime: '5 min read',
    title: 'Comparing UK, USA, Canada, and Australia for Vadodara students',
    excerpt:
      'Key factors to weigh before picking a destination: course duration, intake calendars, language requirements, and family budget planning.',
    image: '/images/process-counselling.jpg',
    author: 'Rudra Overseas Consultant',
    authorRole: 'Study Abroad Counselling · Vadodara',
    keyTakeaway:
      'Start by comparing course length, entry criteria, and total living budget across destinations rather than relying on a single assumption.',
    sections: [
      {
        heading: 'Matching course structure to your academic goals',
        paragraphs: [
          'Undergraduate and postgraduate structures vary across the UK, USA, Canada, and Australia. Comparing curriculum flexibility, duration, and practical modules early helps narrow down your shortlist.',
          'At our Karelibaug office, we walk students and parents through realistic admission pathways across all four destinations before applications open.',
        ],
      },
      {
        heading: 'Planning intakes and exam timelines together',
        paragraphs: [
          'Each country follows distinct application windows. Aligning your IELTS or entrance exam dates 6 to 9 months before your preferred intake keeps options open.',
        ],
      },
    ],
  },
  {
    slug: 'ielts-preparation-around-college-schedules',
    category: 'IELTS / Exams',
    readTime: '4 min read',
    title: 'Planning IELTS preparation alongside college or work in Vadodara',
    excerpt:
      'How to balance Listening, Reading, Writing, and Speaking practice so your scores are ready ahead of university application deadlines.',
    image: '/images/process-ielts.jpg',
    author: 'Rudra Overseas Consultant',
    authorRole: 'IELTS & Exam Guidance · Vadodara',
    keyTakeaway:
      'Consistent daily practice targeted at your weakest module is far more effective than cramming full mock tests right before exam day.',
    sections: [
      {
        heading: 'Diagnosing your starting level first',
        paragraphs: [
          'Before booking a test date, check the overall and sectional band requirements for your target courses across the UK, USA, Canada, or Australia.',
          'Focusing early on Writing structure and Speaking fluency prevents repeated test attempts.',
        ],
      },
      {
        heading: 'Syncing scores with conditional offers',
        paragraphs: [
          'Having valid test scores ready ahead of priority deadlines streamlines both admissions review and subsequent visa filing.',
        ],
      },
    ],
  },
  {
    slug: 'student-visa-documentation-checklist-essentials',
    category: 'Visa Assistance',
    readTime: '5 min read',
    title: 'Preparing clean student visa documentation without last-minute stress',
    excerpt:
      'Why early verification of academic transcripts, sponsor financials, and offer letters makes student visa filing smoother.',
    image: '/images/process-visa.jpg',
    author: 'Rudra Overseas Consultant',
    authorRole: 'Visa Assistance · Vadodara',
    keyTakeaway:
      'Most visa filing delays come from inconsistent financial formats or missing supporting proofs — organizing your folder early prevents rushed corrections.',
    sections: [
      {
        heading: 'Organizing academic and identity records',
        paragraphs: [
          'Keep consistent spellings across passports, mark sheets, degree certificates, and offer letters well before your visa window begins.',
        ],
      },
      {
        heading: 'Financial readiness and interview clarity',
        paragraphs: [
          'Understanding country-specific financial proof requirements and practicing clear answers about your course choice helps you approach your visa step with confidence.',
        ],
      },
    ],
  },
];
