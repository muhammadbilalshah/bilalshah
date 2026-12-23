import {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  ExpertiseItem,
  LanguageItem,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'MUHAMMAD BILAL SHAH',
  arabicName: 'محمد بلال شاہ',
  honorific: 'M.Phil. Arabic Scholar & Educator',
  tagline:
    'Arabic Language Instructor | Arabic Literature Researcher | M.Phil. Arabic Scholar | Islamic Studies | Arabic Linguistics & Translation',
  location: 'Faisalabad, Punjab, Pakistan',
  phone: '0310-1885372',
  phoneInternational: '+92 310 1885372',
  whatsappUrl: 'https://wa.me/923101885372',
  email: 'abuhilal3217@gmail.com',
  defaultPhotoUrl: '/profile.png',
  kanzulArabiUrl: 'https://kanzul-arabi.ai.studio',
  azanTracksuitsUrl: 'https://azan-tracksuits.ai.studio',
  youtubeUrl: 'https://www.youtube.com/@KanzulArabi',
  featuredVideoUrl: 'https://youtu.be/1OZS8Wq5doM?si=Xv8JCE0O4m3OasJ0',
  featuredVideoId: '1OZS8Wq5doM',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-bilal-shah-041487445/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61589450480151',
  instagramUrl: 'https://www.instagram.com/?hl=en',
  tiktokUrl: 'https://www.tiktok.com/@kanzul.arabi',
  googleScholarUrl: 'https://scholar.google.com/citations?view_op=new_articles&hl=en&imq=MUHAMMAD+BILAL+SHAH#',
};

export const ABOUT_ME_TEXT = `I am an Arabic Language Educator, Arabic Literature Researcher, and Islamic Studies Scholar with a strong academic background in Arabic linguistics, classical Arabic literature, Islamic scholarship, and language instruction. My professional journey combines academic learning, classroom teaching, literary research, religious service, and digital skills.

I have experience teaching Arabic to students of Dars-e-Nizami in both government educational institutions and other academic settings, working as an Arabic Language Instructor. My teaching approach focuses on developing students’ proficiency in Arabic reading, grammar (Nahw), morphology (Sarf), translation, comprehension, and the study of classical Arabic texts. I am passionate about making Arabic learning accessible, structured, and effective for students at different proficiency levels.

Academically, I hold an M.A. in Arabic and Islamic Studies from Kanzul Madaris Board and am currently pursuing an M.Phil. in Arabic (presently in my third semester) at The Islamia University of Bahawalpur. My research interests include Arabic literature, Arabic linguistics, literary criticism, classical Arabic texts, rhetorical analysis, and the historical development of Arabic literary traditions. Alongside my academic pursuits, I am engaged in Arabic literary research, with a commitment to scholarly writing, critical analysis, and the advancement of Arabic studies.

Beyond teaching and research, I have experience in Imamat and have completed one year of Dawah-related travel and service in Pakistan with Dawat-e-Islami. These experiences have strengthened my communication, leadership, public speaking, interpersonal, and community engagement skills. I have also completed courses in Digital Literacy and Digital Marketing through DigiSkills.pk, broadening my understanding of digital tools, online communication, and technology-assisted learning.

I aspire to contribute to universities, educational institutions, Arabic language programs, research projects, and academic initiatives that promote Arabic language education, Islamic scholarship, and literary research.`;

export const KEY_ACHIEVEMENTS = [
  {
    title: 'M.Phil. Arabic Scholar (3rd Sem)',
    subtitle: 'The Islamia University of Bahawalpur',
    description: 'Specializing in classical Arabic literature, linguistics, literary criticism, and rhetorical analysis.',
    metric: '3rd Sem',
  },
  {
    title: 'M.A. Arabic & Islamic Studies (A+)',
    subtitle: 'Kanz-ul-Madaris Board Pakistan',
    description: '8-Year comprehensive Dars-e-Nizami curriculum with highest honors and distinction.',
    metric: 'Grade A+',
  },
  {
    title: 'Arabic Researcher & Educator',
    subtitle: 'Dawat-e-Islami Academic Division',
    description: 'Full-time research on Nahw, Sarf, curriculum modernization, and classical Arabic manuscript analysis.',
    metric: 'Active',
  },
  {
    title: 'Founder & Educator at Kanzul Arabi',
    subtitle: 'Digital EdTech & YouTube Channel',
    description: 'Leading digital Arabic pedagogy, delivering open lectures, video tutorials, and interactive web tools.',
    metric: 'Creator',
  },
];

export const EXPERTISE_AREAS: ExpertiseItem[] = [
  {
    id: 'arabic-teaching',
    title: 'Arabic Language Teaching & Instruction',
    arabicTitle: 'تعليم وتدريس اللغة العربية',
    description:
      'Classroom and digital instruction in Arabic reading, conversation, comprehension, and pedagogy tailored for diverse student backgrounds.',
    iconName: 'GraduationCap',
    category: 'pedagogy',
    tags: ['Classroom Pedagogy', 'Interactive Lessons', 'Conversation', 'Comprehension'],
  },
  {
    id: 'arabic-literature',
    title: 'Arabic Literature & Literary Research',
    arabicTitle: 'الأدب العربي والبحوث الأدبية',
    description:
      'Scholarly inquiry into classical and modern Arabic poetry, prose, historical development, and literary criticism (Naqd Adabi).',
    iconName: 'BookOpen',
    category: 'academic',
    tags: ['Classical Poetry', 'Literary Criticism', 'Scholarly Writing', 'Historical Context'],
  },
  {
    id: 'arabic-linguistics',
    title: 'Arabic Linguistics, Nahw & Sarf',
    arabicTitle: 'علم النحو والصرف واللسانيات العربية',
    description:
      'In-depth mastery of Arabic syntax (Nahw), structural morphology (Sarf), phonetic systems, and grammatical deconstruction of complex texts.',
    iconName: 'Languages',
    category: 'academic',
    tags: ['Ilm un-Nahw', 'Ilm us-Sarf', 'Syntactic Analysis', 'Morphological Roots'],
  },
  {
    id: 'islamic-studies',
    title: 'Islamic Studies & Classical Texts',
    arabicTitle: 'الدراسات الإسلامية والمتون التراثية',
    description:
      'Rigorous analysis of Quranic exegesis (Tafsir), Hadith sciences, Usul, and classical Islamic scholastic literature.',
    iconName: 'Scroll',
    category: 'academic',
    tags: ['Classical Texts', 'Tafseer', 'Hadith Sciences', 'Usul al-Fiqh'],
  },
  {
    id: 'translation-analysis',
    title: 'Translation, Textual Analysis & Writing',
    arabicTitle: 'الترجمة والتحليل النصي والكتابة الأكاديمية',
    description:
      'High-precision Arabic-to-Urdu and Arabic-to-English textual translation, syntactic parsing, and publication-ready academic papers.',
    iconName: 'FileText',
    category: 'academic',
    tags: ['Arabic-Urdu Translation', 'Textual Analysis', 'Academic Papers', 'Editorial Review'],
  },
  {
    id: 'curriculum-support',
    title: 'Curriculum Support & Student Learning',
    arabicTitle: 'تطوير المناهج ودعم تعلم الطلاب',
    description:
      'Developing structured syllabus roadmaps, exercise modules (Tadreebat), student assessment rubrics, and personalized tutoring plans.',
    iconName: 'Layers',
    category: 'pedagogy',
    tags: ['Syllabus Design', 'Tadreebat Exercises', 'Assessment', 'Student Mentoring'],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Literacy & Digital Marketing',
    arabicTitle: 'المهارات الرقمية والتسويق الإلكتروني',
    description:
      'Certified through DigiSkills.pk in digital communication, educational content creation, audience outreach, and edtech tools.',
    iconName: 'Laptop',
    category: 'digital',
    tags: ['DigiSkills Certified', 'EdTech Systems', 'Content Strategy', 'Online Delivery'],
  },
  {
    id: 'religious-leadership',
    title: 'Religious Leadership & Imamat',
    arabicTitle: 'القيادة الدينية والإمامة والتوعية المجتمعية',
    description:
      'Experienced in Imamat, 1-year Dawah travel with Dawat-e-Islami, public speaking, community engagement, and spiritual mentorship.',
    iconName: 'Users',
    category: 'pedagogy',
    tags: ['Imamat Services', 'Dawah Journey', 'Public Speaking', 'Community Care'],
  },
];

export const PROFESSIONAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Arabic Researcher',
    organization: 'Dawat-e-Islami',
    employmentType: 'Full-time',
    duration: 'Aug 2025 – Present',
    location: 'Faisalabad, Punjab, Pakistan',
    details:
      'Dedicated Arabic Language Educator and Islamic Studies Scholar focusing on Arabic linguistics, grammar (Nahw and Sarf), Arabic literature, curriculum development, and Islamic scholarship. Conducting specialized scholarly reviews and text investigations.',
    focusAreas: [
      'Arabic Linguistics & Grammar',
      'Classical Literature Research',
      'Curriculum Development',
      'Islamic Scholarship',
    ],
  },
  {
    id: 'exp-2',
    role: 'Arabic Language Instructor',
    organization: 'Hazza Institute of Technology',
    employmentType: 'Part-time / Hybrid',
    duration: 'Jul 2025 – Oct 2025 (4 mos)',
    location: 'Gujranwala, Punjab, Pakistan',
    details:
      'Conducted focused academic courses covering foundational and advanced Arabic language, Arabic linguistics, structural grammar, Islamic studies, and classical Arabic literature for continuing and professional students.',
    focusAreas: [
      'Arabic Language Pedagogy',
      'Arabic Linguistics & Syntax',
      'Applied Grammar (Nahw & Sarf)',
      'Classical Text Analysis',
    ],
  },
  {
    id: 'exp-3',
    role: 'Arabic Teacher',
    organization: 'Dawat-e-Islami',
    employmentType: 'On-site',
    duration: 'Apr 2025 – Aug 2025 (5 mos)',
    location: 'Gujranwala, Punjab, Pakistan',
    details:
      'Classroom instruction in Arabic Language, Linguistics, Grammar, and Classical Texts for Dars-e-Nizami cohorts. Guided students through structured parsing, oral recitation, and comprehensive vocabulary acquisition.',
    focusAreas: [
      'Classroom Instruction',
      'Dars-e-Nizami Curriculum',
      'Classical Text Deconstruction',
      'Student Evaluation',
    ],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'M.Phil. in Arabic Language and Literature',
    arabicDegree: 'ماجستير الفلسفة في اللغة العربية وآدابها',
    institution: 'The Islamia University of Bahawalpur',
    duration: '2025 – Present',
    status: 'Currently in 3rd Semester',
    focus:
      'Advanced Arabic Literature, Linguistics, Literary Criticism (Al-Naqd Al-Adabi), and Rhetorical Analysis (Al-Balaghah).',
    highlights: [
      'Focusing on classical literary heritage and rhetorical deconstruction',
      'Investigation of historical stylistic shifts in classical Arabic prose',
      'Active preparation of scholarly research publications',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Master’s Degree (M.A.) in Arabic & Islamic Studies',
    arabicDegree: 'الشهادة العالمية في العلوم العربية والإسلامية (M.A)',
    institution: 'Kanz-ul-Madaris Board Pakistan',
    duration: 'Jan 2016 – Dec 2024',
    grade: 'A+ Distinction',
    focus:
      'Comprehensive 8-Year Dars-e-Nizami Program: Arabic Language Study, Classical Arabic Literature, Islamic Studies, Arabic Grammar (Nahw and Sarf), Rhetoric (Balaghah), Academic Reading, Research, and Scholarly Discussions.',
    highlights: [
      'Graduated with A+ top-tier academic distinction',
      'Complete mastery of Dars-e-Nizami classical core texts',
      'Rigorous training in Fiqh, Usul, Hadith terminology, and Tafsir',
    ],
  },
];

export const FEATURED_LECTURE = {
  title: 'Tadreebat 3 aur 4 | Wahda 1 Dars 2 | Lecture 15',
  arabicTitle: 'تدريبات ٣ و ٤ | الوحدة الأولى: الدرس الثاني | المحاضرة ١٥',
  platform: 'Kanzul Arabi (کنز العربی)',
  series: 'Arabic Language Grammar & Practical Exercises',
  description:
    'Comprehensive academic lecture addressing practical Arabic grammar exercises (Nahw & Sarf), sentence construction, translation nuances, and contextual text breakdown.',
  youtubeUrl: 'https://youtu.be/1OZS8Wq5doM?si=Xv8JCE0O4m3OasJ0',
  videoId: '1OZS8Wq5doM',
  embedUrl: 'https://www.youtube-nocookie.com/embed/1OZS8Wq5doM',
  channelUrl: 'https://www.youtube.com/@KanzulArabi',
  keyTopics: [
    'Deconstruction of practical exercises 3 & 4 (Wahda 1)',
    'Syntactic parsing (I’rab) of nominal & verbal sentences',
    'Application of morphological patterns in conversation',
    'Grammatical error avoidance for non-native speakers',
  ],
};

export const LECTURE_VIDEOS = [
  {
    id: '1OZS8Wq5doM',
    title: 'Tadreebat 3 aur 4 | Wahda 1 Dars 2 | Lecture 15',
    arabicTitle: 'تدريبات ٣ و ٤ | الوحدة الأولى: الدرس الثاني | المحاضرة ١٥',
    category: 'Applied Nahw & Grammar',
    description: 'Detailed analysis of exercises 3 & 4 with morphological breakdowns, practical sentence parsing, and live commentary.',
    duration: 'Online Academic Lecture',
    youtubeUrl: 'https://youtu.be/1OZS8Wq5doM?si=Xv8JCE0O4m3OasJ0',
    embedUrl: 'https://www.youtube-nocookie.com/embed/1OZS8Wq5doM',
  },
  {
    id: 'kanzul-playlist-arabic',
    title: 'Dars-e-Nizami & Classical Arabic Syllabus Series',
    arabicTitle: 'سلسلة المناهج التراثية والعلوم العربية',
    category: 'Dars-e-Nizami Core',
    description: 'Comprehensive curriculum lectures covering Nahw, Sarf, Balaghah, and classical Arabic literature interpretation.',
    duration: 'Full Playlist / Channel',
    youtubeUrl: 'https://www.youtube.com/@KanzulArabi',
    embedUrl: 'https://www.youtube-nocookie.com/embed/1OZS8Wq5doM?listType=user_uploads',
  },
];

// Helper SVG generator for pristine official certificate placeholders
const createCertificateSvg = (
  title: string,
  arabicTitle: string,
  issuer: string,
  grade: string,
  date: string,
  colorScheme: 'navy' | 'emerald' | 'gold'
) => {
  const primaryColor = colorScheme === 'gold' ? '#D4AF37' : colorScheme === 'emerald' ? '#0F5132' : '#0B192C';
  const secondaryColor = colorScheme === 'gold' ? '#B8860B' : colorScheme === 'emerald' ? '#198754' : '#1A365D';
  
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="100%" height="100%">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#081424" />
        <stop offset="100%" stop-color="#0E223D" />
      </linearGradient>
      <linearGradient id="goldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F3DC88" />
        <stop offset="50%" stop-color="#D4AF37" />
        <stop offset="100%" stop-color="#996515" />
      </linearGradient>
    </defs>
    
    <!-- Background -->
    <rect width="800" height="560" fill="url(#bgGrad)" />
    
    <!-- Outer Ornamental Border -->
    <rect x="24" y="24" width="752" height="512" fill="none" stroke="url(#goldBorder)" stroke-width="2" rx="8" />
    <rect x="34" y="34" width="732" height="492" fill="none" stroke="${primaryColor}" stroke-opacity="0.4" stroke-width="1" rx="4" />
    
    <!-- Corner Ornaments -->
    <circle cx="48" cy="48" r="8" fill="none" stroke="#D4AF37" stroke-width="2" />
    <circle cx="752" cy="48" r="8" fill="none" stroke="#D4AF37" stroke-width="2" />
    <circle cx="48" cy="512" r="8" fill="none" stroke="#D4AF37" stroke-width="2" />
    <circle cx="752" cy="512" r="8" fill="none" stroke="#D4AF37" stroke-width="2" />

    <!-- Islamic Header Emblem -->
    <g transform="translate(400, 75)">
      <polygon points="0,-18 12,-6 18,6 6,18 -6,18 -18,6 -12,-6" fill="none" stroke="#D4AF37" stroke-width="1.5" />
      <circle cx="0" cy="0" r="4" fill="#D4AF37" />
    </g>

    <!-- Issuer Header -->
    <text x="400" y="115" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="600" fill="#D4AF37" letter-spacing="4">
      ${issuer.toUpperCase()}
    </text>

    <!-- Arabic Title Calligraphy -->
    <text x="400" y="170" text-anchor="middle" font-family="'Amiri', serif" font-size="28" font-weight="bold" fill="#F8FAFC">
      ${arabicTitle}
    </text>

    <!-- English Main Title -->
    <text x="400" y="215" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF">
      ${title}
    </text>

    <line x1="280" y1="235" x2="520" y2="235" stroke="url(#goldBorder)" stroke-width="1.5" />

    <!-- Recipient -->
    <text x="400" y="270" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" fill="#94A3B8">
      Awarded with honor and distinction to
    </text>
    <text x="400" y="310" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="26" font-weight="800" fill="#D4AF37">
      MUHAMMAD BILAL SHAH
    </text>
    <text x="400" y="340" text-anchor="middle" font-family="'Amiri', serif" font-size="20" fill="#E2E8F0">
      محمد بلال شاہ
    </text>

    <!-- Grade / Distinction Badge -->
    <g transform="translate(400, 395)">
      <rect x="-110" y="-18" width="220" height="36" rx="18" fill="${secondaryColor}" fill-opacity="0.25" stroke="#D4AF37" stroke-width="1" />
      <text x="0" y="5" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="700" fill="#F8FAFC">
        ${grade}
      </text>
    </g>

    <!-- Seal and Signatures Footer -->
    <g transform="translate(140, 475)">
      <line x1="-60" y1="0" x2="60" y2="0" stroke="#64748B" stroke-width="1" />
      <text x="0" y="18" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" fill="#94A3B8">Academic Registrar</text>
    </g>

    <!-- Center Official Seal -->
    <g transform="translate(400, 475)">
      <circle cx="0" cy="0" r="26" fill="none" stroke="#D4AF37" stroke-width="1.5" stroke-dasharray="3,2" />
      <circle cx="0" cy="0" r="21" fill="none" stroke="#D4AF37" stroke-width="1" />
      <text x="0" y="4" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="bold" fill="#D4AF37">VERIFIED</text>
    </g>

    <g transform="translate(660, 475)">
      <line x1="-60" y1="0" x2="60" y2="0" stroke="#64748B" stroke-width="1" />
      <text x="0" y="18" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" fill="#94A3B8">${date}</text>
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Shahadat-ul-Alamiya (M.A. Arabic & Islamic Studies)',
    arabicTitle: 'شهادة العالمية في العلوم العربية والإسلامية',
    category: 'kanzul_madaris',
    issuer: 'Kanz-ul-Madaris Board Pakistan',
    issueDate: 'Dec 2024',
    grade: 'Grade A+ (Distinction)',
    credentialId: 'KMB-MA-2024-9842',
    imageUrl: createCertificateSvg(
      'M.A. Arabic & Islamic Studies',
      'شهادة العالمية في العلوم العربية والإسلامية',
      'Kanz-ul-Madaris Board Pakistan',
      'Grade A+ with Distinction',
      'December 2024',
      'gold'
    ),
    description:
      'Official degree certification for the comprehensive 8-year Dars-e-Nizami curriculum covering advanced Arabic grammar, rhetoric, literary heritage, and classical Islamic sciences.',
    skillsHighlighted: ['Classical Arabic', 'Nahw & Sarf', 'Balaghah', 'Quran & Hadith Sciences'],
  },
  {
    id: 'cert-2',
    title: 'M.Phil. Arabic Language & Literature Credential',
    arabicTitle: 'شهادة قيد وبحث ماجستير الفلسفة في اللغة العربية',
    category: 'university',
    issuer: 'The Islamia University of Bahawalpur',
    issueDate: '2025 – Present',
    grade: 'Third Semester (In Progress)',
    credentialId: 'IUB-MPHIL-ARB-2025',
    imageUrl: createCertificateSvg(
      'M.Phil. in Arabic Language & Literature',
      'ماجستير الفلسفة في اللغة العربية وآدابها',
      'The Islamia University of Bahawalpur',
      'Enrolled Scholar · 3rd Semester',
      'Academic Year 2025-2026',
      'navy'
    ),
    description:
      'Institutional enrolment and academic standing in the postgraduate M.Phil. Arabic program focusing on critical literary analysis, linguistics, and textual exegesis.',
    skillsHighlighted: ['Literary Criticism', 'Arabic Linguistics', 'Scholarly Research', 'Comparative Literature'],
  },
  {
    id: 'cert-3',
    title: 'DigiSkills Certificate: Digital Marketing',
    arabicTitle: 'شهادة معتمدة في التسويق الرقمي والتواصل',
    category: 'digiskills',
    issuer: 'DigiSkills Training Program (Ignite / MoITT)',
    issueDate: '2024',
    grade: 'Certified with Distinction',
    credentialId: 'DSTP-DM-2024-54129',
    imageUrl: createCertificateSvg(
      'Certified Digital Marketer',
      'برنامج المهارات الرقمية المعتمد',
      'DigiSkills.pk · Ignite National Technology Fund',
      'Certified Professional',
      'Cohort Batch 2024',
      'emerald'
    ),
    description:
      'Professional certification in digital promotion, content strategy, social media engagement, audience analytics, and educational channel growth.',
    skillsHighlighted: ['Digital Marketing', 'Social Media Strategy', 'Online EdTech', 'Content Creation'],
  },
  {
    id: 'cert-4',
    title: 'DigiSkills Certificate: Digital Literacy',
    arabicTitle: 'شهادة محو الأمية الرقمية والمهارات الحاسوبية',
    category: 'digiskills',
    issuer: 'DigiSkills Training Program (Ignite / MoITT)',
    issueDate: '2024',
    grade: 'Certified with Distinction',
    credentialId: 'DSTP-DL-2024-88310',
    imageUrl: createCertificateSvg(
      'Certificate in Digital Literacy',
      'شهادة الكفاءة والأدوات الرقمية',
      'DigiSkills.pk · Ignite National Technology Fund',
      'Certified Professional',
      'Cohort Batch 2024',
      'emerald'
    ),
    description:
      'Rigorous certification validating competence in digital productivity tools, data handling, online communication, and modern software workflows.',
    skillsHighlighted: ['Digital Literacy', 'Information Technology', 'Productivity Suites', 'Cloud Collaboration'],
  },
  {
    id: 'cert-5',
    title: 'Experience Letter: Arabic Language Instructor',
    arabicTitle: 'شهادة خبرة تدريس اللغة العربية واللسانيات',
    category: 'experience',
    issuer: 'Hazza Institute of Technology',
    issueDate: 'Oct 2025',
    grade: 'Exemplary Performance',
    credentialId: 'HIT-EXP-ARB-2025',
    imageUrl: createCertificateSvg(
      'Arabic Language Instructor Experience',
      'شهادة خبرة تدريس أكاديمي',
      'Hazza Institute of Technology, Gujranwala',
      'Exemplary Instruction & Service',
      'July 2025 – October 2025',
      'gold'
    ),
    description:
      'Official letter of experience attesting to successful instructional delivery in Arabic Grammar, Linguistics, and Classical Text interpretation for university and diploma students.',
    skillsHighlighted: ['Curriculum Delivery', 'Pedagogical Evaluation', 'Classroom Leadership', 'Linguistic Mentorship'],
  },
  {
    id: 'cert-6',
    title: 'Research & Scholarly Appointment Credential',
    arabicTitle: 'وثيقة تكليف وبحث أكاديمي في اللغة العربية',
    category: 'experience',
    issuer: 'Dawat-e-Islami Academic Research Division',
    issueDate: 'Aug 2025',
    grade: 'Active Research Fellow',
    credentialId: 'DEI-RES-2025-FSD',
    imageUrl: createCertificateSvg(
      'Arabic Researcher Appointment',
      'وثيقة تعيين باحث في اللغة والدراسات الإسلامية',
      'Dawat-e-Islami Research Wing',
      'Full-Time Appointment',
      'August 2025 – Present',
      'navy'
    ),
    description:
      'Credential documenting appointment as Arabic Researcher focusing on syntactic systems, Dars-e-Nizami textbook review, and Islamic academic writing.',
    skillsHighlighted: ['Academic Research', 'Manuscript Verification', 'Scholarly Writing', 'Syntax Review'],
  },
  {
    id: 'cert-7',
    title: 'Shahadat-ul-Aliya (B.A. Arabic & Islamic Studies Equiv.)',
    arabicTitle: 'شهادة العالية في الدراسات العربية والإسلامية',
    category: 'kanzul_madaris',
    issuer: 'Kanz-ul-Madaris Board Pakistan',
    issueDate: '2022',
    grade: 'First Division (A Grade)',
    credentialId: 'KMB-ALIYA-2022-7714',
    imageUrl: createCertificateSvg(
      'Shahadat-ul-Aliya Certificate',
      'الشهادة العالية في العلوم الشرعية',
      'Kanz-ul-Madaris Board Pakistan',
      'First Class Honors',
      'Academic Year 2022',
      'gold'
    ),
    description:
      'Intermediate and undergraduate level Islamic and Arabic credential focusing on Fiqh, Usul, Nahw, and classical commentary literature.',
    skillsHighlighted: ['Advanced Nahw', 'Islamic Jurisprudence', 'Hadith Sciences', 'Classical Rhetoric'],
  },
  {
    id: 'cert-8',
    title: 'Dawah Service & Community Leadership Sanad',
    arabicTitle: 'سند إتمام الخدمة الدعوية والقيادة الدينية',
    category: 'experience',
    issuer: 'Dawat-e-Islami Pakistan Central Council',
    issueDate: '2023',
    grade: 'One-Year Full-Time Service Completed',
    credentialId: 'DEI-DAWAH-SRV-2023',
    imageUrl: createCertificateSvg(
      'Dawah Travel & Service Sanad',
      'سند إتمام قافلة الدعوة وخدمة المجتمع',
      'Dawat-e-Islami Pakistan Council',
      '1-Year Nation-wide Service',
      'Honorably Completed',
      'emerald'
    ),
    description:
      'Honorary Sanad certifying 1 full year of continuous Dawah travel, Imamat, community reform, and educational lecturing across Pakistan.',
    skillsHighlighted: ['Public Speaking', 'Community Engagement', 'Imamat', 'Ethical Mentorship'],
  },
];

export const LANGUAGES_DATA: LanguageItem[] = [
  {
    name: 'Arabic',
    nativeName: 'العربية الفصحى',
    proficiency: 'Full Professional Proficiency',
    percentage: 100,
    description:
      'Expertise in Classical and Modern Standard Arabic, advanced Nahw (syntax), Sarf (morphology), Balaghah (rhetoric), translation, and literary criticism.',
  },
  {
    name: 'Urdu',
    nativeName: 'اُردُو',
    proficiency: 'Native / Bilingual Proficiency',
    percentage: 100,
    description:
      'Native fluency in academic prose, classical text translation, scholarly writing, oratory, and cultural exegesis.',
  },
  {
    name: 'English',
    nativeName: 'English',
    proficiency: 'Working Proficiency',
    percentage: 80,
    description:
      'Professional reading comprehension, academic writing, research literature review, and digital communication.',
  },
  {
    name: 'Punjabi',
    nativeName: 'پنجابی',
    proficiency: 'Native Proficiency',
    percentage: 100,
    description: 'Mother tongue fluency for interpersonal communication and regional community engagement.',
  },
];

export const CORE_SKILLS = [
  'Arabic Language',
  'Arabic Linguistics',
  'Arabic Grammar (Nahw & Sarf)',
  'Islamic Studies',
  'Arabic Literature',
  'Rhetoric (Balaghah)',
  'Academic Research',
  'Digital Marketing',
  'Digital Literacy',
  'Dars-e-Nizami Pedagogy',
  'Classical Arabic Texts',
  'Textual Translation & I’rab',
];
