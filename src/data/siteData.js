/**
 * Central configuration and content data for WIN Tuition Centre, Nagercoil.
 * Update contact details, map embed URL, social links, and replace sample
 * photograph URLs with real centre images directly in this single file.
 */

export const SITE_CONFIG = {
  brandName: 'WIN Tuition Centre',
  shortName: 'WIN',
  locationLabel: 'Nagercoil, Tamil Nadu',
  tagline: 'Your Future Starts With The Right Education.',
  // Replace these placeholder contact details with the centre's verified info
  phoneDisplay: '+91 98765 43210', // Placeholder — update before publishing
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210', // Placeholder digits only (country code + number)
  email: 'admissions@wintuitionnagercoil.example', // Placeholder — update before publishing
  address: 'Main Road, Nagercoil, Kanyakumari District, Tamil Nadu 629001',
  hours: 'Mon – Sat: 4:00 PM – 8:30 PM | Sun: Special Revision Batches',
  // Google Maps embed centered on Nagercoil, Tamil Nadu
  mapEmbedUrl:
    'https://www.google.com/maps?q=Nagercoil,+Tamil+Nadu,+India&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nagercoil,+Tamil+Nadu,+India',
  socialLinks: [
    { name: 'Facebook', href: '#contact', key: 'facebook' },
    { name: 'Instagram', href: '#contact', key: 'instagram' },
    { name: 'YouTube', href: '#contact', key: 'youtube' },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'why-win', label: 'Why WIN' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_MEDIA = {
  // Replaceable sample photograph (does not depict the actual institution)
  imageUrl:
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80',
  alt: 'Sample educational photograph showing students collaborating together with notebooks',
};

export const ABOUT_CONTENT = {
  eyebrow: 'Who We Are',
  heading: 'About WIN Tuition Centre',
  intro:
    'Located in Nagercoil, WIN Tuition Centre is dedicated to helping school students build strong academic foundations, genuine curiosity, and lasting exam confidence. We combine structured lessons with personal mentoring so every learner progresses at a steady, encouraging pace.',
  // Replaceable sample photograph (does not depict the actual institution)
  imageUrl:
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80',
  imageAlt:
    'Sample photograph of a teacher guiding students during an interactive classroom lesson',
  pillars: [
    {
      title: 'Our Vision',
      description:
        'To nurture confident, independent learners in Nagercoil who understand what they study, enjoy problem-solving, and achieve their fullest academic potential.',
      icon: 'eye',
    },
    {
      title: 'Our Mission',
      description:
        'To deliver clear, concept-first coaching with small-group focus, consistent progress tracking, and timely doubt clearing tailored to every student.',
      icon: 'target',
    },
    {
      title: 'Teaching Philosophy',
      description:
        'Marks follow mastery. We move beyond rote memorization by breaking complex chapters into simple ideas, relatable examples, and steady guided practice.',
      icon: 'lightbulb',
    },
  ],
};

export const COURSES = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    subjectValue: 'Mathematics',
    icon: 'calculator',
    description:
      'Step-by-step mastery of arithmetic, algebra, geometry, trigonometry, and exam problem-solving that removes math anxiety.',
    highlights: ['Concept-first derivations', 'Speed & accuracy drills', 'Board exam paper practice'],
  },
  {
    id: 'english',
    title: 'English',
    subjectValue: 'English',
    icon: 'bookOpen',
    description:
      'Strong command over grammar, reading comprehension, structured writing, literature analysis, and confident everyday expression.',
    highlights: ['Grammar & syntax clarity', 'Essay & letter writing', 'Vocabulary building'],
  },
  {
    id: 'tamil',
    title: 'Tamil',
    subjectValue: 'Tamil',
    icon: 'languages',
    description:
      'Dedicated coaching in Tamil grammar (Ilakkanam), prose, poetry appreciation, and crisp answer presentation for high scores.',
    highlights: ['Ilakkanam made simple', 'Poetry & prose meaning', 'Neat answer formatting'],
  },
  {
    id: 'science',
    title: 'Science',
    subjectValue: 'Science',
    icon: 'flask',
    description:
      'Intuitive lessons across Physics, Chemistry, and Biology with diagrams, real-world connections, and numerical solving practice.',
    highlights: ['Clear theory & diagrams', 'Numerical problem practice', 'Chapter-wise revision'],
  },
  {
    id: 'other-subjects',
    title: 'Other Subjects',
    subjectValue: 'Other Subjects',
    icon: 'layers',
    description:
      'Guided academic support for Social Science, foundational computer topics, and school homework preparation across classes.',
    highlights: ['Social Science mapping', 'Project & assignment guidance', 'All-round exam readiness'],
  },
];

export const WHY_WIN_FEATURES = [
  {
    id: 'student-focused',
    title: 'Student-Focused Learning',
    description:
      'Lessons are paced around how students actually learn, keeping sessions engaging, approachable, and free of unnecessary pressure.',
    icon: 'users',
  },
  {
    id: 'concept-based',
    title: 'Concept-Based Teaching',
    description:
      'We build deep understanding of the "why" behind every formula, rule, and principle so students tackle unfamiliar questions with ease.',
    icon: 'brain',
  },
  {
    id: 'individual-attention',
    title: 'Individual Attention',
    description:
      'Focused batch attention ensures quiet learners are heard, strengths are encouraged, and weak areas receive early care.',
    icon: 'userCheck',
  },
  {
    id: 'regular-assessments',
    title: 'Regular Assessments',
    description:
      'Weekly tests and unit revisions track genuine progress, build exam temperament, and keep parents informed throughout the term.',
    icon: 'clipboardCheck',
  },
  {
    id: 'doubt-clearing',
    title: 'Doubt-Clearing Support',
    description:
      'Dedicated time is reserved after every topic so students can ask questions freely until every concept feels completely clear.',
    icon: 'messageCircleQuestion',
  },
  {
    id: 'supportive-environment',
    title: 'Supportive Learning Environment',
    description:
      'A calm, disciplined, and motivating study space that helps students develop consistent habits, focus, and self-belief.',
    icon: 'shieldCheck',
  },
];

/**
 * Sample photographs used for layout preview only.
 * These images do NOT depict the actual WIN Tuition Centre premises or students.
 * Replace each `src` with authentic centre photography when ready.
 */
export const GALLERY_ITEMS = [
  {
    id: 'sample-1',
    title: 'Structured Classroom Setup',
    category: 'Learning Space',
    caption: 'Sample photo illustrating a clean, organized classroom environment.',
    src: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sample-2',
    title: 'Focused Study & Practice',
    category: 'Academics',
    caption: 'Sample photo illustrating dedicated textbook study and problem practice.',
    src: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sample-3',
    title: 'Organized Note-Taking',
    category: 'Exam Prep',
    caption: 'Sample photo illustrating neat notes and structured revision work.',
    src: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sample-4',
    title: 'Collaborative Peer Learning',
    category: 'Student Engagement',
    caption: 'Sample photo illustrating interactive small-group discussion.',
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'sample-5',
    title: 'Guided Faculty Sessions',
    category: 'Mentoring',
    caption: 'Sample photo illustrating attentive classroom instruction.',
    src: 'https://images.unsplash.com/photo-1709290749293-c6152a187b14?fm=jpg&q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: 'sample-6',
    title: 'Reference Books & Reading',
    category: 'Resources',
    caption: 'Sample photo illustrating academic reading and reference materials.',
    src: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80',
  },
];

export const CLASS_OPTIONS = [
  'Class 1 – 5 (Primary)',
  'Class 6 – 8 (Middle School)',
  'Class 9',
  'Class 10 (Board Exam)',
  'Class 11',
  'Class 12 (Board Exam)',
  'Other',
];

export const SUBJECT_OPTIONS = [
  'Mathematics',
  'English',
  'Tamil',
  'Science',
  'Other Subjects',
  'All Subjects / Full Support',
];
