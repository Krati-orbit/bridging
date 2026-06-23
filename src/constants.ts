import type { Institute } from './types'

export const INSTITUTES: Institute[] = [
  {
    id: 1,
    name: 'Allen Career Institute',
    location: 'Sec-14, Old DLF Colony, Gurugram',
    area: 'Gurugram',
    rating: 4.8,
    reviews: 1250,
    fee: '₹1,45,000',
    subjects: ['JEE', 'NEET', 'Foundation'],
    badge: 'NATIONALLY RECOGNIZED',
    badgeColor: 'badge-teal',
    successRate: 98,
    students: 1500,
    yearsAvg: 35,
    emoji: '📗',
    gradient: 'linear-gradient(135deg, #0d9488, #065f46)',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800',
    overview: 'ALLEN Career Institute is a premier coaching institute for the preparation of JEE (Main+Advanced), JEE (Main), Pre-Medical (NEET-UG), Pre-Nurture & Career Foundation (Class VI to X, NTSE & Olympiads).',
    programs: [
      { name: 'Nurture Batch (Class 11)', desc: 'Two-year program for JEE/NEET.', duration: '2 Years', badge: 'POPULAR', btnColor: 'teal' },
      { name: 'Leader Batch (Class 12 Passed)', desc: 'One-year intensive program.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'Pramod Maheshwari', role: 'Physics Expert', exp: '25+ Yrs', initials: 'PM' },
      { name: 'Dr. AS Singh', role: 'Biology Head', exp: '20+ Yrs', initials: 'AS' }
    ],
    status: 'Active',
  },
  {
    id: 2,
    name: 'Aakash Educational Services',
    location: 'South Extension Part 1, Delhi',
    area: 'South Delhi',
    rating: 4.6,
    reviews: 980,
    fee: '₹1,30,000',
    subjects: ['NEET', 'JEE', 'Olympiads'],
    badge: 'MEDICAL SPECIALIST',
    badgeColor: 'badge-orange',
    successRate: 95,
    students: 1200,
    yearsAvg: 30,
    emoji: '🩺',
    gradient: 'linear-gradient(135deg, #1e40af, #1e3a8a)',
    imageUrl: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800',
    overview: 'Aakash Educational Services Limited (AESL) is a leading educational institution in India that provides comprehensive test preparatory services for students preparing for Medical (NEET) and Engineering Entrance Exams (JEE).',
    programs: [
      { name: 'Two Year Integrated Course', desc: 'For Class 11 students aiming for NEET/JEE.', duration: '2 Years', badge: 'TOP RATED', btnColor: 'teal' },
      { name: 'One Year Dropper Course', desc: 'Intensive prep for Class 12 pass-outs.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'JC Chaudhry', role: 'Botany Expert', exp: '30+ Yrs', initials: 'JC' },
      { name: 'Dr. RK Sharma', role: 'Zoology Head', exp: '22+ Yrs', initials: 'RS' }
    ],
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Vajiram and Ravi',
    location: 'Old Rajinder Nagar, Delhi',
    area: 'Central Delhi',
    rating: 4.9,
    reviews: 2100,
    fee: '₹1,75,000',
    subjects: ['UPSC CSE'],
    badge: 'TOP CHOICE FOR UPSC',
    badgeColor: 'badge-purple',
    successRate: 65, 
    students: 3000,
    yearsAvg: 45,
    emoji: '🏛️',
    gradient: 'linear-gradient(135deg, #6d28d9, #4c1d95)',
    imageUrl: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&q=80&w=800',
    overview: 'Vajiram and Ravi is India\'s well-known Institute and the Best IAS Coaching in Delhi preparing candidates for the Civil Services Examination at all three levels – UPSC Preliminary Test, UPSC Main Examination and Personality Test.',
    programs: [
      { name: 'General Studies Comprehensive', desc: 'Covers Prelims and Mains GS syllabus.', duration: '10 Months', badge: 'FLAGSHIP', btnColor: 'teal' },
      { name: 'Optional Subject Batches', desc: 'Specialized coaching for various optional subjects.', duration: '4-5 Months', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'P.S. Ravindran', role: 'Director & Faculty', exp: '40+ Yrs', initials: 'PR' },
      { name: 'Dr. Gautam', role: 'History Expert', exp: '25+ Yrs', initials: 'DG' }
    ],
    status: 'Paused',
  },
  {
    id: 4,
    name: 'Motion Education P. Ltd.',
    location: 'Janakpuri, Delhi',
    area: 'West Delhi',
    rating: 4.5,
    reviews: 450,
    fee: '₹1,15,000',
    subjects: ['JEE', 'NEET'],
    badge: 'INNOVATIVE LEARNING',
    badgeColor: 'badge-green',
    successRate: 90,
    students: 800,
    yearsAvg: 15,
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #059669, #047857)',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    overview: 'Motion is a premier coaching institute known for its innovative teaching methodologies and personalized attention, focusing strongly on clearing fundamentals for JEE and NEET aspirants.',
    programs: [
      { name: 'Nurture (Class 11)', desc: 'Strong foundation for JEE/NEET.', duration: '2 Years', btnColor: 'teal' },
      { name: 'Repeater Course', desc: 'Focused preparation for drop-out students.', duration: '1 Year', btnColor: 'outline' }
    ],
    faculty: [
      { name: 'Nitin Vijay', role: 'Physics (NV Sir)', exp: '18+ Yrs', initials: 'NV' },
      { name: 'Amit Verma', role: 'Mathematics', exp: '15+ Yrs', initials: 'AV' }
    ],
    status: 'Active',
  }
]
