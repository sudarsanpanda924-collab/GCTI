import {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Camera,
  ClipboardCheck,
  Cloud,
  Code2,
  Database,
  FileBadge2,
  FileText,
  GraduationCap,
  Handshake,
  Headphones,
  Laptop,
  LineChart,
  Megaphone,
  Network,
  Palette,
  Presentation,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export type IconType = typeof Laptop;

export type Course = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  fees: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  eligibility: string;
  mode: string;
  rating: number;
  students: number;
  instructor: string;
  summary: string;
  syllabus: string[];
  tools: string[];
  careers: string[];
  featured?: boolean;
  icon: IconType;
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/faculty", label: "Faculty" },
  { href: "/events", label: "Events" },
  { href: "/notices", label: "Notices" },
  { href: "/admission", label: "Admission" },
  { href: "/contact", label: "Contact" },
];

export const courseCategories = [
  "All",
  "Office & Accounting",
  "Programming",
  "Design & Media",
  "Networking",
  "Career Skills",
];

export const courses: Course[] = [
  {
    slug: "advanced-diploma-computer-applications",
    title: "Advanced Diploma in Computer Applications",
    category: "Office & Accounting",
    duration: "12 months",
    fees: 14500,
    level: "Beginner",
    eligibility: "Class 10 or above",
    mode: "Classroom + labs",
    rating: 4.9,
    students: 1240,
    instructor: "Priya Mohanty",
    summary:
      "A complete foundation program covering operating systems, office productivity, internet skills, presentations, accounting basics, and project work.",
    syllabus: [
      "Computer fundamentals and digital productivity",
      "MS Office, Google Workspace, typing, and documentation",
      "Tally Prime fundamentals and GST workflows",
      "Internet safety, email, cloud storage, and collaboration",
      "Final capstone: business office automation project",
    ],
    tools: ["Windows", "MS Office", "Google Workspace", "Tally Prime"],
    careers: ["Office Executive", "Data Entry Operator", "Accounts Assistant"],
    featured: true,
    icon: Laptop,
  },
  {
    slug: "full-stack-web-development",
    title: "Full Stack Web Development",
    category: "Programming",
    duration: "9 months",
    fees: 28500,
    level: "Advanced",
    eligibility: "Class 12 or basic programming knowledge",
    mode: "Hybrid bootcamp",
    rating: 4.8,
    students: 480,
    instructor: "Rohit Nayak",
    summary:
      "Build production-ready web apps with HTML, CSS, JavaScript, React, Next.js, APIs, database basics, deployment, and portfolio reviews.",
    syllabus: [
      "Modern HTML, CSS, responsive layouts, and accessibility",
      "JavaScript, TypeScript, Git, and API integration",
      "React, Next.js App Router, authentication, and forms",
      "Supabase database, storage, RLS, and dashboards",
      "Deployment, performance, SEO, and interview portfolio",
    ],
    tools: ["TypeScript", "React", "Next.js", "Supabase", "Vercel"],
    careers: ["Frontend Developer", "Junior Full Stack Developer", "Web Designer"],
    featured: true,
    icon: Code2,
  },
  {
    slug: "graphic-design-digital-media",
    title: "Graphic Design & Digital Media",
    category: "Design & Media",
    duration: "6 months",
    fees: 18500,
    level: "Intermediate",
    eligibility: "Class 10 or above",
    mode: "Studio labs",
    rating: 4.7,
    students: 360,
    instructor: "Ankita Das",
    summary:
      "Design brand systems, social media creatives, posters, motion-ready assets, and professional portfolio presentations.",
    syllabus: [
      "Design principles, typography, color, and layout",
      "Photoshop workflows and image correction",
      "Illustrator vector systems and brand kits",
      "Canva production workflows and social campaigns",
      "Portfolio, client brief, and final presentation",
    ],
    tools: ["Photoshop", "Illustrator", "Canva", "Figma"],
    careers: ["Graphic Designer", "Social Media Designer", "Creative Assistant"],
    featured: true,
    icon: Palette,
  },
  {
    slug: "networking-hardware-security",
    title: "Networking, Hardware & Security",
    category: "Networking",
    duration: "8 months",
    fees: 22500,
    level: "Intermediate",
    eligibility: "Class 12 or ITI students",
    mode: "Hands-on lab",
    rating: 4.8,
    students: 310,
    instructor: "Sanjay Behera",
    summary:
      "Practical hardware maintenance, LAN setup, routers, troubleshooting, cyber hygiene, and entry-level security operations.",
    syllabus: [
      "PC assembly, maintenance, and diagnostics",
      "LAN, IP addressing, routers, switches, and Wi-Fi setup",
      "Windows and Linux administration fundamentals",
      "Security hygiene, backup, recovery, and endpoint protection",
      "Field troubleshooting and documentation practice",
    ],
    tools: ["Cisco Packet Tracer", "Windows", "Linux", "Network tools"],
    careers: ["IT Support Technician", "Network Assistant", "Hardware Engineer"],
    icon: Network,
  },
  {
    slug: "data-analytics-excel-power-bi",
    title: "Data Analytics with Excel & Power BI",
    category: "Career Skills",
    duration: "5 months",
    fees: 16500,
    level: "Intermediate",
    eligibility: "Basic computer knowledge",
    mode: "Lab + case studies",
    rating: 4.9,
    students: 290,
    instructor: "Kiran Patel",
    summary:
      "Analyze real datasets, build dashboards, understand reporting metrics, and present business insights confidently.",
    syllabus: [
      "Advanced Excel, formulas, lookup, and pivot tables",
      "Data cleaning, modeling, and reporting logic",
      "Power BI visuals, DAX fundamentals, and dashboard design",
      "Business case studies and presentation practice",
      "Final analytics dashboard with viva",
    ],
    tools: ["Excel", "Power BI", "CSV", "Dashboards"],
    careers: ["MIS Executive", "Data Analyst Intern", "Reporting Assistant"],
    icon: BarChart3,
  },
  {
    slug: "tally-gst-business-accounting",
    title: "Tally Prime, GST & Business Accounting",
    category: "Office & Accounting",
    duration: "4 months",
    fees: 12500,
    level: "Beginner",
    eligibility: "Commerce students or working professionals",
    mode: "Classroom + practice",
    rating: 4.8,
    students: 680,
    instructor: "Nisha Sahu",
    summary:
      "Practical accounting entries, inventory, GST reports, invoices, banking, payroll basics, and job-ready office workflows.",
    syllabus: [
      "Accounting fundamentals and company setup",
      "Ledger, voucher, inventory, tax, and invoice workflows",
      "GST filing concepts and report generation",
      "Banking, payroll basics, and year-end reports",
      "Real business case practice with audit-ready files",
    ],
    tools: ["Tally Prime", "GST Portal", "Excel"],
    careers: ["Accounts Assistant", "Billing Executive", "GST Operator"],
    icon: ClipboardCheck,
  },
];

export const stats = [
  { label: "Learners Trained", value: 8200, suffix: "+", icon: Users },
  { label: "Certification Programs", value: 32, suffix: "+", icon: Award },
  { label: "Placement Partners", value: 75, suffix: "+", icon: Handshake },
  { label: "Practical Lab Hours", value: 18000, suffix: "+", icon: Laptop },
];

export const testimonials = [
  {
    name: "Sourav Pradhan",
    role: "Full Stack Web Development",
    quote:
      "GCTI helped me build a real portfolio instead of only reading theory. The project reviews and interview practice made the biggest difference.",
    outcome: "Placed as Junior Web Developer",
  },
  {
    name: "Lopamudra Sahu",
    role: "ADCA",
    quote:
      "The classes were structured, the lab practice was regular, and every module ended with a useful assignment. I became confident with office work.",
    outcome: "Accounts Office Assistant",
  },
  {
    name: "Imran Khan",
    role: "Networking & Hardware",
    quote:
      "The hardware lab and field troubleshooting sessions gave me the practical confidence I needed for interviews.",
    outcome: "IT Support Technician",
  },
];

export const faculty = [
  {
    name: "Priya Mohanty",
    title: "Senior Office Automation Trainer",
    experience: "9+ years",
    qualification: "MCA, Certified Tally Trainer",
    focus: "ADCA, office productivity, accounting workflows",
  },
  {
    name: "Rohit Nayak",
    title: "Web Development Mentor",
    experience: "7+ years",
    qualification: "B.Tech CSE, Full Stack Developer",
    focus: "React, Next.js, APIs, deployment, portfolio coaching",
  },
  {
    name: "Ankita Das",
    title: "Creative Design Instructor",
    experience: "6+ years",
    qualification: "BFA, Adobe Certified Professional",
    focus: "Brand design, social media production, portfolio systems",
  },
  {
    name: "Sanjay Behera",
    title: "Hardware & Network Faculty",
    experience: "11+ years",
    qualification: "CCNA, CompTIA A+",
    focus: "PC maintenance, LAN setup, routing, troubleshooting",
  },
];

export const events = [
  {
    title: "AI Tools for Students Workshop",
    date: "2026-06-08",
    type: "Workshop",
    location: "GCTI Smart Lab",
    summary: "Hands-on session on ethical AI use, productivity, prompts, and project planning.",
  },
  {
    title: "Campus Placement Preparation Week",
    date: "2026-06-17",
    type: "Career",
    location: "Seminar Hall",
    summary: "Resume reviews, mock interviews, aptitude practice, and employer orientation.",
  },
  {
    title: "Web Portfolio Showcase",
    date: "2026-07-02",
    type: "Showcase",
    location: "Online + campus",
    summary: "Students present websites, dashboards, and app prototypes to mentors.",
  },
];

export const notices = [
  {
    title: "May-June batch admission open",
    date: "2026-05-22",
    audience: "Applicants",
    priority: "High",
    body: "Applications are open for ADCA, Web Development, Tally GST, Design, and Networking programs.",
  },
  {
    title: "Power BI internal assessment schedule",
    date: "2026-05-28",
    audience: "Students",
    priority: "Medium",
    body: "Data Analytics students should submit dashboard files before the assessment lab session.",
  },
  {
    title: "Certificate distribution update",
    date: "2026-06-03",
    audience: "Alumni",
    priority: "Medium",
    body: "Completed certificates for March assessment batches are available for verification and collection.",
  },
];

export const gallery = [
  { title: "Smart classroom session", type: "Photo", gradient: "from-blue-500 via-cyan-400 to-emerald-400" },
  { title: "Web development lab", type: "Photo", gradient: "from-violet-500 via-blue-500 to-cyan-400" },
  { title: "Placement preparation seminar", type: "Video", gradient: "from-amber-400 via-rose-400 to-violet-500" },
  { title: "Certificate ceremony", type: "Photo", gradient: "from-emerald-400 via-teal-400 to-blue-500" },
  { title: "Hardware practical lab", type: "Photo", gradient: "from-sky-500 via-indigo-500 to-purple-500" },
  { title: "Design portfolio critique", type: "Video", gradient: "from-fuchsia-500 via-purple-500 to-blue-500" },
];

export const achievements = [
  { year: "2014", title: "Institute launched", body: "GCTI opened with a focused computer fundamentals lab." },
  { year: "2017", title: "Certification expansion", body: "Added accounting, hardware, and design career tracks." },
  { year: "2020", title: "Hybrid learning model", body: "Introduced online resources, recordings, and remote assignments." },
  { year: "2024", title: "Placement cell upgrade", body: "Built structured career guidance and recruiter outreach workflows." },
  { year: "2026", title: "Digital campus platform", body: "Student dashboards, certificate verification, and admin operations move online." },
];

export const successStories = [
  { name: "Puja Das", course: "ADCA", score: "94%", highlight: "Top ranker in office automation" },
  { name: "Rakesh Jena", course: "Web Development", score: "A+", highlight: "Built a live portfolio and freelance landing pages" },
  { name: "Meera Patnaik", course: "Tally GST", score: "91%", highlight: "Selected for accounting internship" },
];

export const placementPartners = [
  "BluePeak IT",
  "NovaLedger Services",
  "SkillBridge Careers",
  "BrightDesk Solutions",
  "Eastline Digital",
  "PrimeEdge Accounts",
];

export const faqs = [
  {
    question: "Does GCTI provide certificates?",
    answer:
      "Yes. Every eligible student receives a digitally verifiable certificate after completing course requirements and assessment.",
  },
  {
    question: "Can I apply online?",
    answer:
      "Yes. The admission form supports course selection, applicant details, passport photo upload, and Aadhaar document upload through Supabase Storage.",
  },
  {
    question: "Are classes practical or theory based?",
    answer:
      "Courses are practical-first. Each program includes lab sessions, assignments, project work, and mentor feedback.",
  },
  {
    question: "Is placement support available?",
    answer:
      "GCTI offers resume reviews, interview preparation, employer orientation, internship guidance, and placement partner updates.",
  },
  {
    question: "Can students download study materials?",
    answer:
      "Yes. The student dashboard includes study materials, assignments, resources, certificates, notices, and class updates.",
  },
];

export const resultRecords = [
  { roll: "GCTI-2026-018", name: "Puja Das", course: "ADCA", score: "94%", grade: "A+", status: "Passed" },
  { roll: "GCTI-2026-021", name: "Rakesh Jena", course: "Full Stack Web Development", score: "91%", grade: "A", status: "Passed" },
  { roll: "GCTI-2026-027", name: "Meera Patnaik", course: "Tally Prime, GST & Business Accounting", score: "89%", grade: "A", status: "Passed" },
];

export const certificateRecords = [
  {
    certificateId: "GCTI-CERT-2026-1007",
    student: "Puja Das",
    course: "Advanced Diploma in Computer Applications",
    issuedOn: "2026-04-30",
    status: "Valid",
  },
  {
    certificateId: "GCTI-CERT-2026-1024",
    student: "Rakesh Jena",
    course: "Full Stack Web Development",
    issuedOn: "2026-05-10",
    status: "Valid",
  },
];

export const dashboardMetrics = [
  { label: "Admissions", value: "428", trend: "+18%", icon: GraduationCap },
  { label: "Certificates Issued", value: "1,936", trend: "+11%", icon: FileBadge2 },
  { label: "Fee Collection", value: "Rs 18.4L", trend: "+23%", icon: LineChart },
  { label: "Attendance Avg.", value: "91%", trend: "+4%", icon: ClipboardCheck },
];

export const adminModules = [
  { label: "Courses", count: courses.length, icon: BookOpen },
  { label: "Students", count: 1240, icon: Users },
  { label: "Admissions", count: 84, icon: FileText },
  { label: "Notices", count: notices.length, icon: Megaphone },
  { label: "Results", count: 318, icon: BadgeCheck },
  { label: "Certificates", count: 196, icon: FileBadge2 },
  { label: "Gallery", count: gallery.length, icon: Camera },
  { label: "Events", count: events.length, icon: CalendarDays },
  { label: "Faculty", count: faculty.length, icon: Presentation },
  { label: "Testimonials", count: testimonials.length, icon: Sparkles },
  { label: "Fees", count: 72, icon: ClipboardCheck },
  { label: "Messages", count: 19, icon: Headphones },
  { label: "Study Materials", count: 46, icon: Cloud },
  { label: "Placements", count: placementPartners.length, icon: BriefcaseBusiness },
];

export const studentTimeline = [
  { title: "Orientation completed", date: "May 03", status: "Done" },
  { title: "Module 2 assessment", date: "May 27", status: "Upcoming" },
  { title: "Portfolio review", date: "Jun 12", status: "Upcoming" },
  { title: "Certificate eligibility check", date: "Jul 22", status: "Pending" },
];

export const featureHighlights = [
  { title: "Supabase Auth", body: "Role-ready login for students, faculty, admins, and super admins.", icon: ShieldCheck },
  { title: "Digital Certificates", body: "Certificate IDs, QR verification, issue status, and secure records.", icon: FileBadge2 },
  { title: "Institute CRM", body: "Admissions, fees, attendance, study materials, notices, and contact messages.", icon: Database },
  { title: "Career Engine", body: "Placement partners, demo class bookings, scholarships, and guidance flows.", icon: BriefcaseBusiness },
];
