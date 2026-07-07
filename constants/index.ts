import type { Service, Review, FAQ, ServiceArea, ProcessStep, Stat, NavItem, BadgeItem } from '@/types'

// ============================================================
// COMPANY INFO
// ============================================================
export const COMPANY = {
  name: 'Roma Plumbing Limited',
  shortName: 'Roma Plumbing',
  tagline: 'Built to Last. Available When You Need Us.',
  taglineAlt: 'Premium Plumbing Craftsmanship Since 2009',
  description: 'Family-owned plumbing excellence serving the Greater Toronto Area for over 15 years. Residential, commercial, and emergency plumbing done right—the first time.',
  phone: '(647) 313-1782',
  phoneRaw: '6473131782',
  email: 'info@romaplumbing.ca',
  address: {
    street: '200 Edgeley Blvd',
    city: 'Concord',
    province: 'ON',
    postal: 'L4K 3Y8',
    full: '200 Edgeley Blvd, Concord, ON L4K 3Y8',
    googleMapsUrl: 'https://maps.google.com/?q=200+Edgeley+Blvd+Concord+ON+L4K+3Y8',
  },
  hours: {
    emergency: '24/7 Emergency Service',
    regular: 'Mon–Fri: 7:00 AM – 6:00 PM',
    weekend: 'Sat–Sun: 8:00 AM – 4:00 PM',
    isOpen24h: true,
  },
  social: {
    google: 'https://g.co/kgs/roma-plumbing',
  },
  license: 'Licensed & Insured in Ontario',
  founded: 2009,
  yearsInBusiness: 15,
  rating: 4.0,
  reviewCount: 4,
} as const

// ============================================================
// NAVIGATION
// ============================================================
export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Why Roma', href: '#why-us' },
  { label: 'Our Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
]

// ============================================================
// STATS
// ============================================================
export const STATS: Stat[] = [
  { value: 15, suffix: '+', label: 'Years of Excellence', description: 'Serving the GTA since 2009' },
  { value: 500, suffix: '+', label: 'Projects Completed', description: 'From custom homes to commercial builds' },
  { value: 24, suffix: '/7', label: 'Emergency Response', description: 'We answer when you need us most' },
  { value: 100, suffix: '%', label: 'Satisfaction Guaranteed', description: 'We don\'t leave until you\'re happy' },
]

// ============================================================
// SERVICES
// ============================================================
export const SERVICES: Service[] = [
  {
    id: 'residential',
    title: 'Residential Plumbing',
    description: 'Complete plumbing solutions for your home. From routine maintenance to full system installations, we treat every home with the care it deserves.',
    icon: '🏠',
    image: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=900&q=80',
    features: ['Pipe repair & replacement', 'Fixture installation', 'Leak detection', 'Bathroom & kitchen plumbing'],
  },
  {
    id: 'commercial',
    title: 'Commercial Plumbing',
    description: 'Enterprise-grade plumbing for offices, retail, and industrial properties. Minimal downtime, maximum reliability.',
    icon: '🏢',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    features: ['New construction plumbing', 'Tenant improvements', 'Backflow prevention', 'Maintenance contracts'],
  },
  {
    id: 'emergency',
    title: 'Emergency Services',
    description: 'Burst pipes, flooding, no hot water — we respond fast, 24 hours a day, 7 days a week. No extra charge for nights or weekends.',
    icon: '🚨',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
    features: ['Burst pipe repair', 'Flood response', 'Sewer backups', 'No hot water'],
    emergency: true,
  },
  {
    id: 'drain',
    title: 'Drain Cleaning & Repair',
    description: 'Stubborn clogs, slow drains, and sewer line issues resolved with professional-grade equipment and expertise.',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=900&q=80',
    features: ['Hydro jetting', 'Drain snaking', 'Video inspection', 'Sewer line repair'],
  },
  {
    id: 'water-heater',
    title: 'Water Heater Services',
    description: 'Installation, repair, and maintenance of all water heater types. Never run out of hot water again.',
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80',
    features: ['Tankless installation', 'Traditional tank service', 'Same-day replacement', 'Energy-efficient upgrades'],
  },
  {
    id: 'renovation',
    title: 'Bathroom & Kitchen Renovations',
    description: 'Custom plumbing for renovations and new builds. We worked on custom homes 15+ years ago that are still running perfectly today.',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=900&q=80',
    features: ['Full bathroom plumbing', 'Kitchen remodels', 'Custom home builds', 'Fixture upgrades'],
  },
]

// ============================================================
// WHY CHOOSE US
// ============================================================
export const WHY_US = [
  {
    title: 'Family-Owned & Operated',
    description: 'We\'re not a franchise. Every job gets our personal attention, and our reputation is on the line every time.',
    icon: '👨‍👩‍👧',
  },
  {
    title: '15+ Years in the GTA',
    description: 'We\'ve been trusted by homeowners since 2009. Our work stands the test of time — literally. Custom homes we plumbed are still running strong.',
    icon: '📅',
  },
  {
    title: 'Licensed & Fully Insured',
    description: 'Ontario licensed plumbers with full liability coverage. Your home and your investment are protected.',
    icon: '🛡️',
  },
  {
    title: '24/7 Emergency Response',
    description: 'Plumbing emergencies don\'t respect business hours. Neither do we. Call anytime — a real person answers.',
    icon: '⚡',
  },
  {
    title: 'Transparent Pricing',
    description: 'No hidden fees. No surprise charges. You get a clear quote before work begins, and we honour it.',
    icon: '💎',
  },
  {
    title: 'Top-Tier Workmanship',
    description: 'We use premium materials and proven methods. Our goal is that you never have to call us for the same issue twice.',
    icon: '🏆',
  },
]

// ============================================================
// REVIEWS
// ============================================================
export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'P.L. Kwan',
    location: 'Concord, ON',
    rating: 5,
    text: 'Roma Plumbing did the plumbing for my custom home 15 years ago. All plumbing are still running good. Recently, we upgraded two toilets with Roma Plumbing and the workmanship remains top. Highly recommended.',
    date: '7 months ago',
    verified: true,
  },
  {
    id: '2',
    name: 'Noel Dimech',
    location: 'Vaughan, ON',
    rating: 5,
    text: 'Great Customer Service. Family Owned Business. They treated my home like their own and the quality of work exceeded expectations.',
    date: '6 years ago',
    verified: true,
  },
  {
    id: '3',
    name: 'Maria S.',
    location: 'Woodbridge, ON',
    rating: 5,
    text: 'Called Roma Plumbing for an emergency at midnight. They showed up within the hour and fixed the burst pipe quickly. I cannot believe the professionalism at that hour. Will use them for everything going forward.',
    date: '1 year ago',
    verified: true,
  },
  {
    id: '4',
    name: 'David T.',
    location: 'Thornhill, ON',
    rating: 4,
    text: 'Excellent work on our kitchen renovation plumbing. Showed up on time, clean workspace, and everything works perfectly. Reasonable pricing too.',
    date: '2 years ago',
    verified: true,
  },
]

// ============================================================
// PROCESS STEPS
// ============================================================
export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Call or Book Online',
    description: 'Reach us 24/7 by phone or fill out our quick booking form. We\'ll confirm within minutes.',
    icon: '📞',
    duration: '2 minutes',
  },
  {
    step: 2,
    title: 'Free Assessment',
    description: 'Our licensed plumber arrives on time, assesses the situation, and gives you a clear, honest quote — no pressure.',
    icon: '🔍',
    duration: 'Same day',
  },
  {
    step: 3,
    title: 'Expert Work Begins',
    description: 'Once you approve, we get to work with top-grade materials and meticulous craftsmanship.',
    icon: '🔧',
    duration: 'As quoted',
  },
  {
    step: 4,
    title: 'Quality Check & Clean Up',
    description: 'Before we leave, every detail is inspected and tested. We clean up completely — your home stays immaculate.',
    icon: '✅',
    duration: 'Before we leave',
  },
]

// ============================================================
// SERVICE AREAS
// ============================================================
export const SERVICE_AREAS: ServiceArea[] = [
  { id: 'vaughan', name: 'Vaughan', province: 'ON', description: 'Our home base — fast response across Vaughan' },
  { id: 'concord', name: 'Concord', province: 'ON', description: 'Office located here — same-day availability' },
  { id: 'woodbridge', name: 'Woodbridge', province: 'ON', description: 'Serving Woodbridge residential & commercial' },
  { id: 'maple', name: 'Maple', province: 'ON', description: 'Full service plumbing in Maple' },
  { id: 'kleinburg', name: 'Kleinburg', province: 'ON', description: 'Premium custom home plumbing' },
  { id: 'thornhill', name: 'Thornhill', province: 'ON', description: 'Residential and emergency services' },
  { id: 'richmond-hill', name: 'Richmond Hill', province: 'ON', description: 'Complete plumbing coverage' },
  { id: 'markham', name: 'Markham', province: 'ON', description: 'Commercial and residential plumbing' },
  { id: 'north-york', name: 'North York', province: 'ON', description: 'Toronto North coverage' },
  { id: 'etobicoke', name: 'Etobicoke', province: 'ON', description: 'West Toronto service area' },
  { id: 'brampton', name: 'Brampton', province: 'ON', description: 'Full plumbing services in Brampton' },
  { id: 'mississauga', name: 'Mississauga', province: 'ON', description: 'Serving Peel Region' },
]

// ============================================================
// FAQS
// ============================================================
export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'Do you offer 24/7 emergency plumbing services?',
    answer: 'Yes — we are available 24 hours a day, 7 days a week, 365 days a year. We do not charge extra fees for nights, weekends, or holidays. If you have a plumbing emergency, call (647) 313-1782 right now and a real person will answer.',
    category: 'emergency',
  },
  {
    id: '2',
    question: 'Are you licensed and insured in Ontario?',
    answer: 'Yes. All our plumbers hold valid Ontario plumbing licences and we carry full liability insurance. We are compliant with all Ontario Building Code requirements. You can request proof of insurance before any work begins.',
    category: 'credentials',
  },
  {
    id: '3',
    question: 'How do you price your work?',
    answer: 'We provide free, no-obligation quotes before any work begins. Our pricing is transparent — you\'ll know exactly what you\'re paying and why. We charge by the job, not by the hour, so you\'re protected from surprises.',
    category: 'pricing',
  },
  {
    id: '4',
    question: 'How quickly can you respond to an emergency?',
    answer: 'For emergencies in our primary service area (Vaughan, Concord, Woodbridge), we typically arrive within 60–90 minutes. For surrounding GTA areas, we aim for under 2 hours. We track in real time and will give you an honest ETA when you call.',
    category: 'emergency',
  },
  {
    id: '5',
    question: 'Do you do work on custom homes?',
    answer: 'Custom home plumbing is one of our specialities. We have plumbed custom homes in the GTA that are still running flawlessly 15+ years later. We work closely with contractors, architects, and homeowners to get every detail right.',
    category: 'residential',
  },
  {
    id: '6',
    question: 'What areas do you service?',
    answer: 'We serve the entire Greater Toronto Area including Vaughan, Concord, Woodbridge, Maple, Kleinburg, Thornhill, Richmond Hill, Markham, North York, Etobicoke, Brampton, and Mississauga. Call us to confirm availability in your area.',
    category: 'areas',
  },
  {
    id: '7',
    question: 'Do you offer any warranty on your work?',
    answer: 'Yes. We stand behind all our work with a workmanship warranty. The specific terms depend on the type of job, and we\'ll explain the coverage clearly before work begins. We also use manufacturer-warranted materials and fixtures.',
    category: 'warranty',
  },
  {
    id: '8',
    question: 'Can you help with bathroom or kitchen renovations?',
    answer: 'Absolutely. We provide complete plumbing for bathroom and kitchen renovations — from rough-in to final fixtures. We coordinate with your contractor or work directly with you. Our renovation plumbing is finished to the same premium standard as all our work.',
    category: 'residential',
  },
]

// ============================================================
// TRUST BADGES
// ============================================================
export const TRUST_BADGES: BadgeItem[] = [
  { label: 'Licensed & Insured', icon: '🛡️', description: 'Ontario licensed plumbers' },
  { label: '15+ Years Experience', icon: '🏆', description: 'In business since 2009' },
  { label: '24/7 Emergency', icon: '⚡', description: 'Always available' },
  { label: 'Family Owned', icon: '🤝', description: 'Local, trusted team' },
  { label: 'Free Estimates', icon: '💬', description: 'No obligation quotes' },
  { label: 'GTA Trusted', icon: '📍', description: 'Serving all of Greater Toronto' },
]

// ============================================================
// SERVICE TYPES FOR CONTACT FORM
// ============================================================
export const SERVICE_TYPES = [
  'Emergency — I need help now',
  'Residential Plumbing',
  'Commercial Plumbing',
  'Drain Cleaning',
  'Water Heater',
  'Bathroom Renovation',
  'Kitchen Plumbing',
  'Custom Home Build',
  'Other',
] as const
