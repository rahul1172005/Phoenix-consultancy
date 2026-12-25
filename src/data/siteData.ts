export interface HeroSlide {
  id: string;
  variant: 'photo' | 'scholarship' | 'counselling';
  eyebrow?: string;
  headlineTop: string;
  headlineHighlight: string;
  subcopy: string;
  ctaLabel: string;
  ctaTo: string;
  image: string;
}

export interface StudyHub {
  id: string;
  regionLabel: string;
  cities: {
    name: string;
    collegesCount: string;
    highlight: string;
    filterCity: string;
  }[];
  image: string;
  imageCaption: string;
}

export interface CounsellorItem {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  image: string;
  experience: string;
}

export interface WrittenReview {
  id: string;
  name: string;
  program: string;
  text: string;
  year: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'match',
    variant: 'photo',
    headlineTop: 'Find your perfect',
    headlineHighlight: 'Tamil Nadu college.',
    subcopy:
      'Get a personalised shortlist of top engineering, medical, arts & science, law, and management colleges across Tamil Nadu built around your cutoff, budget, and career goals.',
    ctaLabel: 'Chat to an expert',
    ctaTo: '/contact',
    image: '/images/hero-counselling.jpg',
  },
  {
    id: 'scholarship',
    variant: 'scholarship',
    headlineTop: "Don't let fees",
    headlineHighlight: 'decide where you study.',
    subcopy:
      '180+ merit & first-graduate scholarships unlocked across leading Tamil Nadu universities. Our advisors help you claim every fee waiver you deserve.',
    ctaLabel: 'Explore colleges',
    ctaTo: '/colleges',
    image: '/images/student-scholarship.jpg',
  },
  {
    id: 'tnea',
    variant: 'counselling',
    eyebrow: '2026 Admissions Desk Open',
    headlineTop: 'Priority TNEA & NEET',
    headlineHighlight: 'Choice Filling Guidance.',
    subcopy:
      'Book a free 1-on-1 session with Phoenix Education Consultancy mentors to lock your dream seat in Chennai, Coimbatore, Trichy, Vellore, or Madurai.',
    ctaLabel: 'Apply to colleges',
    ctaTo: '/colleges',
    image: '/images/campus-coimbatore.jpg',
  },
];

export const TRUST_STATS = [
  { label: 'Trusted Since 2012' },
  { label: '45+ Premier TN Colleges' },
  { label: '4.9/5.0 (12k+ Student Reviews)' },
  { label: 'Over 45,000+ Seats Guided' },
];

export const STUDY_HUBS: StudyHub[] = [
  {
    id: 'chennai',
    regionLabel: 'CHENNAI',
    image: '/images/campus-chennai.jpg',
    imageCaption: 'Chennai — India’s Engineering & Healthcare Capital',
    cities: [
      { name: 'IIT Madras & Anna University Zone', collegesCount: '14 Premier Campuses', highlight: 'Guindy, Adyar, Chromepet', filterCity: 'Chennai' },
      { name: 'OMR & ECR Tech Corridor', collegesCount: '12+ Deemed & Autonomous', highlight: 'SSN, Sathyabama, Hindustan, Crescent', filterCity: 'Chennai' },
      { name: 'Heritage Arts & Medical Hub', collegesCount: 'Loyola, MCC, MMC, Stella Maris', highlight: 'Nungambakkam, Tambaram, Egmore', filterCity: 'Chennai' },
    ],
  },
  {
    id: 'coimbatore',
    regionLabel: 'COIMBATORE',
    image: '/images/campus-coimbatore.jpg',
    imageCaption: 'Coimbatore — South India’s Industrial Education Hub',
    cities: [
      { name: 'PSG & Peelamedu Innovation Belt', collegesCount: 'PSG Tech, CIT, PSGRKCW', highlight: 'Top core & IT placement corridor', filterCity: 'Coimbatore' },
      { name: 'Ettimadai & Saravanampatti Campuses', collegesCount: 'Amrita, KCT, Karunya', highlight: 'Green residential & global campuses', filterCity: 'Coimbatore' },
      { name: 'State University & Agri Zone', collegesCount: 'Bharathiar Univ, TNAU, GCT', highlight: 'Research, Science & Agriculture', filterCity: 'Coimbatore' },
    ],
  },
  {
    id: 'trichy',
    regionLabel: 'TRICHY & THANJAVUR',
    image: '/images/campus-heritage.jpg',
    imageCaption: 'Central Tamil Nadu — National Institutes & Heritage Colleges',
    cities: [
      { name: 'Tiruchirappalli Academic Hub', collegesCount: 'NIT Trichy, IIM Trichy', highlight: 'Institutes of National Importance', filterCity: 'Tiruchirappalli' },
      { name: 'Historic Autonomous Colleges', collegesCount: 'Bishop Heber, BDU', highlight: 'Arts, Science & Research legacy', filterCity: 'Tiruchirappalli' },
      { name: 'Thanjavur University Belt', collegesCount: 'SASTRA Deemed University', highlight: 'Engineering, Law & Sciences', filterCity: 'Thanjavur' },
    ],
  },
  {
    id: 'vellore',
    regionLabel: 'VELLORE',
    image: '/images/campus-chennai.jpg',
    imageCaption: 'Vellore — Globally Ranked Tech & Medical Destination',
    cities: [
      { name: 'VIT Vellore Global Campus', collegesCount: '372-acre Tech Ecosystem', highlight: 'B.Tech, M.Tech, Design, Law', filterCity: 'Vellore' },
      { name: 'Christian Medical College (CMC)', collegesCount: 'Top 3 Medical in India', highlight: 'MBBS, Nursing, Allied Health', filterCity: 'Vellore' },
    ],
  },
  {
    id: 'madurai',
    regionLabel: 'MADURAI & SOUTH TN',
    image: '/images/campus-heritage.jpg',
    imageCaption: 'Madurai & Southern TN — Heritage, Engineering & Research',
    cities: [
      { name: 'Madurai Education District', collegesCount: 'TCE, MKU', highlight: 'Aided Engineering & Research', filterCity: 'Madurai' },
      { name: 'Sivakasi & Virudhunagar Belt', collegesCount: 'Mepco Schlenk, Kalasalingam', highlight: 'NAAC A++ & Research Centres', filterCity: 'Virudhunagar' },
      { name: 'Chidambaram & Tirunelveli', collegesCount: 'Annamalai Univ, MS University', highlight: 'Multi-disciplinary State Campuses', filterCity: 'Chidambaram' },
    ],
  },
];

export const COUNSELLORS: CounsellorItem[] = [
  {
    id: 'c1',
    name: 'Kavya Subramanian',
    role: 'SENIOR ADMISSIONS COUNSELLOR, CHENNAI',
    city: 'Chennai',
    quote:
      'I help every student turn their Class 12 marks into the strongest possible college shortlist in Tamil Nadu.',
    image: '/images/counsellor-1.jpg',
    experience: '11+ years, TNEA & Deemed Universities',
  },
  {
    id: 'c2',
    name: 'Arvindhan Rajasekaran',
    role: 'MEDICAL & ALLIED HEALTH LEAD, COIMBATORE',
    city: 'Coimbatore',
    quote:
      'From NEET rank prediction to final document verification, we stay beside families at every counselling round.',
    image: '/images/counsellor-2.jpg',
    experience: '14+ years, NEET, CMC & SRIHER Admissions',
  },
  {
    id: 'c3',
    name: 'Deepika Natarajan',
    role: 'ARTS, SCIENCE & SCHOLARSHIP ADVISOR, TRICHY',
    city: 'Tiruchirappalli',
    quote:
      'Choosing between Loyola, MCC, PSGRKCW, or Bishop Heber becomes effortless when we match faculty, fees, and campus culture.',
    image: '/images/counsellor-1.jpg',
    experience: '8+ years, Merit & First-Graduate Desk',
  },
  {
    id: 'c4',
    name: 'Suresh Krishnan',
    role: 'ENGINEERING & PLACEMENT SPECIALIST, MADURAI',
    city: 'Madurai',
    quote:
      'We compare 5-year placement data, branch demand, and ROI — never just brochures — so you choose with full confidence.',
    image: '/images/counsellor-2.jpg',
    experience: '12+ years, PSG, SSN, VIT & SRM Specialist',
  },
];

export const WRITTEN_REVIEWS: WrittenReview[] = [
  {
    id: 'r1',
    name: 'Priyadharshini M.',
    program: 'B.E. ECE — SSN College of Engineering, Chennai',
    year: '2026 Batch',
    text: 'I was completely overwhelmed comparing TNEA cutoffs, management seats, and deemed university exams. Phoenix Education Consultancy built a crystal-clear comparison sheet covering fees, placements, and hostel life across 8 colleges. I am now thriving at SSN with zero regrets.',
  },
  {
    id: 'r2',
    name: 'Karthikeyan S.',
    program: 'B.Tech Mechanical — NIT Tiruchirappalli',
    year: '2025 Batch',
    text: 'From JoSAA mock seat allocation guidance to final physical reporting at Trichy, the counsellors answered every single doubt — even late evenings. Honest, transparent, and deeply knowledgeable about Tamil Nadu campuses.',
  },
  {
    id: 'r3',
    name: 'Aishwarya R.',
    program: 'B.Com (Honours) — Stella Maris College, Chennai',
    year: '2026 Batch',
    text: 'Applying to multiple autonomous arts and science colleges simultaneously is stressful. Their portal and one-on-one team helped me track deadlines for Loyola, Stella Maris, Ethiraj, and MCC effortlessly.',
  },
  {
    id: 'r4',
    name: 'Mohammed Irfan',
    program: 'B.A. LL.B (Hons) — SASTRA Deemed University, Thanjavur',
    year: '2025 Batch',
    text: 'Phoenix helped me look beyond just engineering and discover SASTRA’s nationally ranked Law School. The scholarship briefing alone made our visit to their office priceless.',
  },
];

export const OFFICES = [
  {
    city: 'Chennai (Headquarters)',
    address: 'No. 42, Khader Nawaz Khan Road, Nungambakkam, Chennai – 600006',
    phone: '+91 44 4892 3100',
    email: 'chennai@phoenixconsultancy.in',
    hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
  },
  {
    city: 'Coimbatore',
    address: 'Level 3, Race Course Business Hub, Avinashi Road, Coimbatore – 641018',
    phone: '+91 422 401 7720',
    email: 'coimbatore@phoenixconsultancy.in',
    hours: 'Mon – Sat: 9:30 AM – 6:30 PM',
  },
  {
    city: 'Tiruchirappalli',
    address: '18, Williams Road, Cantonment, Tiruchirappalli – 620001',
    phone: '+91 431 400 9410',
    email: 'trichy@phoenixconsultancy.in',
    hours: 'Mon – Sat: 10:00 AM – 6:30 PM',
  },
  {
    city: 'Madurai',
    address: '2nd Floor, KK Nagar Main Road, Near Anna Bus Stand, Madurai – 625020',
    phone: '+91 452 421 5580',
    email: 'madurai@phoenixconsultancy.in',
    hours: 'Mon – Sat: 10:00 AM – 6:30 PM',
  },
];
