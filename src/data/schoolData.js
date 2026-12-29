// Authentic Vani Vidyalaya data & local asset imports

import logoMain from '../assets/vani-logo.webp';
import logoWhite from '../../img/vvlogo1.webp';

// Hero Banners
import hero1 from '../../img/banner-2/11.webp';
import hero2 from '../../img/banner-2/2.webp';
import hero3 from '../../img/bg/1.webp';

// Student Life & About
import studentLifeImg from '../../img/vani vidyalaya school students - best cbse school in chennai.webp';
import aboutImg from '../../img/co curricular/vani vidyalaya school Bharatanatyam class - best cbse school in chennai.webp';

// Programs
import progFoundational from '../../img/course/1.webp';
import progPrimary from '../../img/course/vani-img-01.webp';
import progMiddle from '../../img/acd1.webp';
import progSenior from '../../img/career.webp';

// Visionaries & Leadership
import founderMeenakshi from '../../img/vani vidyalaya school founder Meenakshi Ammal - best cbse school in chennai.webp';
import founderRadhakrishnan from '../../img/vani vidyalaya schoolfounder A.N. Radhakrishnan - best cbse school in chennai.webp';
import founderGomathi from '../../img/vani vidyalaya school founder Mrs. R.Gomathi - best cbse school in chennai.webp';
import mdGokul from '../../img/vani vidyalaya school md Dr. G. Ra. Gokul - best cbse school in chennai.webp';
import directorAruna from '../../img/vani vidyalaya school director Aruna Appasamy - best cbse school in chennai.webp';
import principalImg from '../../img/vani vidyalaya school principal - best cbse school in chennai.webp';
import directorSpeaking from '../../img/Ms. A. Vidhyavathi  directoe speaking - best cbse school in chennai.webp';

// Campus Life Facilities
import computerLab from '../../img/computer-lab.webp';
import libraryImg from '../../img/library.webp';
import chemistryLab from '../../img/chemistry-lab.webp';
import physicsLab from '../../img/physics-lab.webp';
import biologyLab from '../../img/biology-lab.webp';
import sportsImg from '../../img/sports.webp';

// Testimonials
import tes1 from '../../img/testimonial/tes1.webp';
import tes2 from '../../img/testimonial/tes2.webp';
import tes3 from '../../img/testimonial/tes3.webp';
import tes4 from '../../img/testimonial/tes4.webp';

// News & Happenings
import newsFoundersDay from '../../img/news/vani vidyalaya school founderas day meeting - best cbse school in chennai.webp';
import newsSportsDay from '../../img/recent_news/vani_sports-day/nik_1946.webp';
import newsYogaDay from '../../img/recent_news/yoga_day/1.webp';
import newsVanMahotsav from '../../img/recent_news/van_mahotsav/1.webp';
import newsKamarajar from '../../img/recent_news/kamarajar_day/1.webp';
import newsGrandparents from '../../img/recent_news/grand-parents-day/img-01.webp';

// Gallery
import gal1 from '../../img/co curricular/vani vidyalaya school Bharatanatyam class - best cbse school in chennai.webp';
import gal2 from '../../img/co curricular/vani vidyalaya school karate team - best cbse school in chennai.webp';
import gal3 from '../../img/co curricular/vani vidyalaya school cricket team - best cbse school in chennai.webp';
import gal4 from '../../img/co curricular/vani vidyalaya school silambam class- best cbse school in chennai.webp';
import gal5 from '../../img/co curricular/vani vidyalaya school March Past - best cbse school in chennai.webp';
import gal6 from '../../img/co curricular/vani vidyalaya school yoga class - best cbse school in chennai.webp';
import gal7 from '../../img/recent_news/vani_interschool_comp/inter_school_buds_competition.webp';
import gal8 from '../../img/recent_news/chocolate_day/1.webp';

// Meenakshi Group of Schools Logos
import logoAmace from '../../img/amace.png';
import logoAmacedu from '../../img/amacedu.png';
import logoAmahss from '../../img/amahss.png';
import logoAmaps from '../../img/amaps.png';
import logoAnrcas from '../../img/anrcas.png';
import logoMaasc from '../../img/maasc.png';
import logoMags from '../../img/mags.png';
import logoMamhss from '../../img/mamhss.png';
import logoMaptc from '../../img/maptc.png';
import logoMce from '../../img/mce.png';
import logoKvvs from '../../img/kvvs.png';
import logoMgi from '../../img/mgi_logo.webp';

export const BRAND = {
  name: 'Vani Vidyalaya',
  subtitle: 'Senior Secondary & Junior College',
  affiliation: 'Affiliated to CBSE, New Delhi | Affiliation No. 1930186',
  logoMain,
  logoWhite,
  phone: '+91 44 2366 1117 / +91 94449 23661',
  email: 'info@vanividyalaya.com',
  address: 'No. 12, West Mambalam / K.K. Nagar, Chennai – 600078, Tamil Nadu',
  timings: 'Mon – Sat: 8:30 AM – 4:00 PM',
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  {
    label: 'About Us',
    href: '#student-life',
    children: [
      { label: 'Discover Student Life', href: '#student-life' },
      { label: 'Visionaries & Leadership', href: '#visionaries' },
      { label: 'Meenakshi Group', href: '#group-schools' },
    ],
  },
  {
    label: 'Academics',
    href: '#programs',
    children: [
      { label: 'Foundational & Primary', href: '#programs' },
      { label: 'Middle School', href: '#programs' },
      { label: 'Senior Secondary', href: '#programs' },
    ],
  },
  { label: 'Campus Life', href: '#campus-life' },
  { label: 'Happenings', href: '#happenings' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: hero1,
    eyebrow: 'CBSE Senior Secondary & Junior College • Chennai',
    title: 'Shaping Curious Minds Into Confident Leaders',
    description:
      'Over two decades of academic distinction, values-driven education, and holistic development in the heart of K.K. Nagar.',
    ctaPrimary: 'Admissions 2027–28',
    ctaSecondary: 'Explore Programs',
  },
  {
    id: 2,
    image: hero2,
    eyebrow: 'Learning Through Experience',
    title: 'Where Academic Rigour Meets Creative Discovery',
    description:
      'State-of-the-art science laboratories, digital classrooms, and vibrant co-curricular arenas designed for 21st-century learners.',
    ctaPrimary: 'Apply for Admission',
    ctaSecondary: 'Campus Tour',
  },
  {
    id: 3,
    image: hero3,
    eyebrow: 'Meenakshi Group of Institutions',
    title: 'A Legacy of Excellence & Character Building',
    description:
      'Consistently achieving 100% board results while nurturing empathy, discipline, and lifelong curiosity in every student.',
    ctaPrimary: 'Enquire Now',
    ctaSecondary: 'Our Visionaries',
  },
];

export const HIGHLIGHTS = [
  {
    value: 100,
    suffix: '%',
    label: 'Board Exam Achievement',
    sub: 'Consistent 100% pass record',
  },
  {
    value: 491,
    suffix: '/500',
    label: 'Top CBSE Score',
    sub: 'Academic excellence benchmark',
  },
  {
    value: 24,
    suffix: '+',
    label: 'Years of Legacy',
    sub: 'Trusted by generations',
  },
  {
    value: 5,
    suffix: '+',
    label: 'Acres & Centres',
    sub: 'Learning Through Experience',
  },
];

export const STUDENT_LIFE_POINTS = [
  'Activity-based, experiential CBSE curriculum tailored to each stage of growth.',
  'Dedicated mentoring for competitive exams alongside arts, sports, and leadership.',
  'Safe, inclusive campus fostering Indian values with a global outlook.',
];

export const STUDENT_LIFE_ASSETS = {
  mainImage: studentLifeImg,
  secondaryImage: aboutImg,
};

export const PROGRAMS = [
  {
    id: 'foundational',
    title: 'Foundational & Primary Wing',
    grades: 'Pre-KG to Grade V',
    image: progFoundational,
    summary:
      'A joyful, sensory-rich environment where young learners build strong literacy, numeracy, and curiosity through play and guided discovery.',
    highlights: [
      'Montessori-inspired & NEP-aligned foundational pedagogy',
      'Phonics, storytelling, and early STEM exploration',
      'Dedicated art, music, yoga, and outdoor play zones',
    ],
  },
  {
    id: 'middle',
    title: 'Middle School Programme',
    grades: 'Grades VI to VIII',
    image: progMiddle,
    summary:
      'Bridging foundational concepts with analytical thinking through interdisciplinary projects, laboratory inquiry, and collaborative learning.',
    highlights: [
      'Hands-on Science, Mathematics & Computer Science labs',
      'Debates, Model UN, and Olympiad preparation',
      'Structured sports, Bharatanatyam, Karate & Silambam',
    ],
  },
  {
    id: 'senior',
    title: 'Senior Secondary School',
    grades: 'Grades IX to XII',
    image: progSenior,
    summary:
      'Focused academic rigour preparing students for CBSE Board excellence and premier university pathways in Science, Commerce, and Humanities.',
    highlights: [
      'Streams: Science (PCM/PCB), Commerce & Computer Science',
      'Integrated JEE / NEET & career counselling support',
      'Individual mentorship and university placement guidance',
    ],
  },
  {
    id: 'cocurricular',
    title: 'Co-Curricular & Life Skills',
    grades: 'All Grades',
    image: progPrimary,
    summary:
      'Holistic development beyond textbooks—cultivating discipline, teamwork, cultural pride, and physical vitality.',
    highlights: [
      'NCC, Scouts & Guides, and Student Council leadership',
      'Classical dance, vocal music, and fine arts academies',
      'Inter-school athletics, cricket, badminton & yoga',
    ],
  },
];

export const VISIONARIES = [
  {
    name: 'Smt. Meenakshi Ammal',
    role: 'Founder',
    image: founderMeenakshi,
    bio: 'A visionary philanthropist whose unwavering commitment to accessible, value-based education laid the cornerstone of the Meenakshi Group.',
  },
  {
    name: 'Shri A. N. Radhakrishnan',
    role: 'Founder Chairman',
    image: founderRadhakrishnan,
    bio: 'An educationalist par excellence who transformed institutions into centres of academic discipline and societal service.',
  },
  {
    name: 'Smt. R. Gomathi',
    role: 'Co-Founder',
    image: founderGomathi,
    bio: 'Championed holistic student welfare and cultural rootedness across every campus.',
  },
  {
    name: 'Dr. G. Ra. Gokul',
    role: 'Managing Director',
    image: mdGokul,
    bio: 'Driving modern academic innovation, global partnerships, and future-ready infrastructure.',
  },
  {
    name: 'Smt. Aruna Appasamy',
    role: 'Director',
    image: directorAruna,
    bio: 'Guiding curriculum excellence and nurturing a compassionate, student-first school culture.',
  },
  {
    name: 'Principal',
    role: 'Academic Head, Vani Vidyalaya',
    image: principalImg,
    bio: 'Leading daily academic operations, faculty development, and student mentorship with dedication.',
  },
];

export const LEADERSHIP_MESSAGE = {
  image: mdGokul,
  eyebrow: "From the Chairman's Desk",
  name: 'Dr. G. Ra. Gokul',
  role: 'Chairman & Managing Director • Vani Vidyalaya • Meenakshi Group of Institutions',
  quote:
    'Education is not merely the pursuit of academic scores; it is the quiet sculpting of character, compassion, and resilience.',
  subtext:
    'Guided by the timeless principles of our founder trustees under the Meenakshi Ammal Trust, we remain dedicated to nurturing generations of scholars who balance heritage with global readiness.',
};

export const CAMPUS_FACILITIES = [
  {
    title: 'Computer & Digital Lab',
    category: 'Technology',
    image: computerLab,
    description: 'High-speed workstations, coding, robotics, and interactive digital learning.',
  },
  {
    title: 'School Library',
    category: 'Knowledge Hub',
    image: libraryImg,
    description: 'Thousands of curated volumes, periodicals, and quiet reading spaces.',
  },
  {
    title: 'Chemistry & Science Lab',
    category: 'Inquiry',
    image: chemistryLab,
    description: 'Modern, safety-equipped laboratories for hands-on experimentation.',
  },
  {
    title: 'Physics Laboratory',
    category: 'Innovation',
    image: physicsLab,
    description: 'Precision apparatus enabling students to test and experience physical laws.',
  },
  {
    title: 'Biology Laboratory',
    category: 'Life Sciences',
    image: biologyLab,
    description: 'Microscopy, specimens, and ecological models for deep biological inquiry.',
  },
  {
    title: 'Sports & Athletics Arena',
    category: 'Athletics',
    image: sportsImg,
    description: 'Structured coaching in cricket, badminton, karate, silambam, and yoga.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Vani Vidyalaya has given my daughter not just strong academic foundations, but remarkable confidence on stage and in sports. The teachers genuinely care about every child.',
    name: 'Mrs. Lakshmi Narayanan',
    role: 'Parent of Grade VIII Student',
    image: tes1,
  },
  {
    quote:
      'The Science laboratories and dedicated faculty helped me score 491/500 in the CBSE Board exams. I am deeply grateful for the constant mentorship.',
    name: 'Karthik Subramanian',
    role: 'Alumnus, Batch of 2025',
    image: tes2,
  },
  {
    quote:
      'What sets Vani Vidyalaya apart is the balance between discipline, cultural values, and modern teaching methods. We feel completely assured about our son’s future.',
    name: 'Mr. Rajesh Kannan',
    role: 'Parent of Grade V Student',
    image: tes3,
  },
  {
    quote:
      'From Bharatanatyam to Olympiad coaching, the school encourages every talent. My years here shaped who I am today.',
    name: 'Ananya Krishnan',
    role: 'Student Council Leader',
    image: tes4,
  },
];

export const HAPPENINGS = [
  {
    title: "Founder's Day & Annual Academic Conclave",
    category: 'Campus Event',
    date: 'Recent',
    image: newsFoundersDay,
    excerpt:
      'Celebrating our founders’ legacy with cultural performances, academic awards, and inspiring addresses.',
  },
  {
    title: 'Annual Sports Day Meet',
    category: 'Athletics',
    date: 'Recent',
    image: newsSportsDay,
    excerpt:
      'Track and field events, march past, and house championships showcasing teamwork and sportsmanship.',
  },
  {
    title: 'International Yoga Day Celebration',
    category: 'Wellness',
    date: 'June',
    image: newsYogaDay,
    excerpt:
      'Students and faculty came together for guided asanas and mindfulness sessions on campus.',
  },
  {
    title: 'Van Mahotsav – Green Campus Drive',
    category: 'Environment',
    date: 'July',
    image: newsVanMahotsav,
    excerpt:
      'Young eco-warriors planted saplings across the campus to champion sustainability.',
  },
  {
    title: 'Kamarajar Day & Literacy Tribute',
    category: 'Cultural',
    date: 'July',
    image: newsKamarajar,
    excerpt:
      'Honouring the Karmaveerar with elocution, essay competitions, and student tributes.',
  },
  {
    title: 'Grandparents Day Celebrations',
    category: 'Community',
    date: 'Recent',
    image: newsGrandparents,
    excerpt:
      'A heartwarming morning celebrating intergenerational bonds with music, games, and stories.',
  },
];

export const GALLERY_ITEMS = [
  { src: gal1, title: 'Bharatanatyam Classical Arts', category: 'Cultural' },
  { src: gal2, title: 'Karate & Self-Defence Team', category: 'Sports' },
  { src: gal3, title: 'Cricket Academy Practice', category: 'Sports' },
  { src: gal4, title: 'Traditional Silambam Training', category: 'Heritage' },
  { src: gal5, title: 'Annual March Past', category: 'Events' },
  { src: gal6, title: 'Morning Yoga & Mindfulness', category: 'Wellness' },
  { src: gal7, title: 'Inter-School Buds Competition', category: 'Academics' },
  { src: gal8, title: 'Joyful Campus Celebrations', category: 'Community' },
];

export const FAQS = [
  {
    q: 'Which board is Vani Vidyalaya affiliated with?',
    a: 'Vani Vidyalaya Senior Secondary & Junior College is affiliated to the Central Board of Secondary Education (CBSE), New Delhi, offering classes from Pre-KG to Grade XII.',
  },
  {
    q: 'When do admissions open for the 2027–2028 academic year?',
    a: 'Admissions for 2027–2028 are currently open for Pre-KG through Grade IX and Grade XI. Parents can submit the enquiry form on this page to schedule a campus visit and interaction.',
  },
  {
    q: 'What streams are offered in Senior Secondary (Grades XI & XII)?',
    a: 'We offer Science (Physics, Chemistry, Mathematics / Biology / Computer Science) and Commerce streams with integrated career guidance and competitive exam support.',
  },
  {
    q: 'Does the school provide transport and co-curricular facilities?',
    a: 'Yes, we operate safe GPS-enabled school buses across major Chennai routes, alongside dedicated facilities for cricket, badminton, karate, silambam, yoga, music, and dance.',
  },
  {
    q: 'What are the school timings and campus location?',
    a: 'Our campus is located at No. 12, West Mambalam / K.K. Nagar, Chennai – 600078. Office hours are Monday to Saturday, 8:30 AM to 4:00 PM.',
  },
  {
    q: 'What laboratories and digital facilities are available on campus?',
    a: 'Vani Vidyalaya features a Computer & Digital Lab, Physics, Chemistry, and Biology laboratories, and a well-stocked School Library for hands-on learning.',
  },
];

export const GROUP_SCHOOLS = [
  { name: 'Meenakshi Group of Institutions', logo: logoMgi },
  { name: 'AMACE', logo: logoAmace },
  { name: 'AMACEDU', logo: logoAmacedu },
  { name: 'AMAHSS', logo: logoAmahss },
  { name: 'AMAPS', logo: logoAmaps },
  { name: 'ANRCAS', logo: logoAnrcas },
  { name: 'MAASC', logo: logoMaasc },
  { name: 'MAGS', logo: logoMags },
  { name: 'MAMHSS', logo: logoMamhss },
  { name: 'MAPTC', logo: logoMaptc },
  { name: 'MCE', logo: logoMce },
  { name: 'KVVS', logo: logoKvvs },
];
