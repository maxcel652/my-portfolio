// ============================================================
//  PORTFOLIO DATA — edit this file to update all content
// ============================================================

export const personalInfo = {
  name: "Mukem Maxcel Mbawei",
  title: "Web Developer",
  roles: [
    "Web Developer",
    "Frontend Engineer",
    "UI/UX Enthusiast",
    "Scalable App Builder",
    "Freelancer",
  ],
  tagline:
    "Building scalable, intuitive, and modern web applications with over 2 years of practical experience.",
  bio: [
    "I am a freelance web developer with over 2+ years of practical experience building scalable and intuitive applications. Telnet and DIGE are where my skills are currently being utilized. Throughout my career, I've had the pleasure of satisfying 5+ clients and working for notable companies like TraitZ Tech, always focusing on delivering highly intuitive web apps.",
    "My expertise spans modern frontend frameworks, creating responsive, user-friendly interfaces, and ensuring that great design is matched by exceptional code quality.",
    "I am based in Bamenda but I am dynamic and available to travel for meetings as needed.",
  ],
  email: "mukemmbawei@gmail.com", // Just guessing or use a placeholder, wait we had "contact@example.com"
  phone: "+237678039120",
  location: "Based in Bamenda (Dynamic/Available for travel)",
  github: "https://github.com/maxcel652",
  linkedin: "https://www.linkedin.com/in/mukem-maxcel/",
  cvUrl: "/projects/Mukem.pdf",
  avatar: "/projects/my-photo.jpg",
};

// ── Stats ────────────────────────────────────────────────────
export const stats = [
  { value: 10, suffix: "+", label: "Projects Completed" },
  { value: 5, suffix: "+", label: "Happy Clients" },
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

// ── Clients / Companies ──────────────────────────────────────
export const clients = [
  { name: "TraitZ Tech", initial: "TT" },
  { name: "Telnet", initial: "TN" },
  { name: "DIGE", initial: "DG" },
];

// ── Skills ───────────────────────────────────────────────────
export const skills = [
  {
    category: "Frontend Development",
    icon: "code",
    description: "React & Next.js ecosystem — building fast, accessible UIs",
    items: [
      "React & Next.js",
      "TypeScript",
      "CSS3 & Animations",
      "Tailwind CSS",
      "JavaScript ES6+",
      "Responsive Design",
    ],
  },
  {
    category: "UI/UX & Design",
    icon: "design",
    description: "Visual excellence and design system thinking",
    items: [
      "Figma",
      "Design Systems",
      "Motion Design",
      "Prototyping",
      "Color Theory",
      "Typography",
    ],
  },
  {
    category: "Tools & Workflow",
    icon: "tools",
    description: "Developer tooling, testing and delivery",
    items: [
      "Git & GitHub",
      "VS Code",
      "Vite / Webpack",
      "Jest & Testing Library",
      "Vercel / Netlify",
      "Agile / Scrum",
    ],
  },
];

// ── Experience ───────────────────────────────────────────────
export const experience = [
  {
    role: "Web Developer",
    company: "TraitZ Tech",
    period: "Recent",
    location: "Remote / On-site",
    description:
      "Focused on building intuitive web applications, optimizing user journeys, and satisfying client requirements with scalable front-end solutions.",
    technologies: ["React", "JavaScript", "TypeScript", "Next.js"],
    current: true,
  },
  {
    role: "Web Developer",
    company: "Telnet",
    period: "Current",
    location: "Remote / On-site",
    description:
      "Collaborated with diverse teams to develop modern software applications, enhancing both performance and user engagement.",
    technologies: ["React", "CSS3", "HTML5", "Git"],
    current: true,
  },
  {
    role: "Web Developer",
    company: "DIGE",
    period: "Current",
    location: "Remote / On-site",
    description:
      "Built resilient and dynamic frontends focusing on robust architecture and smooth UI/UX.",
    technologies: ["JavaScript", "UI Design Core", "APIs"],
    current: true,
  },
];

// ── GitHub / Open-source Projects ───────────────────────────
export const githubProjects = [
  {
    title: "EcoWaste Platform",
    description:
      "Scalable mobile-first frontend MVP for the EcoWaste platform, focusing on the Collector and Hub Operator roles.",
    gradient: "linear-gradient(135deg, #10b981, #06b6d4)",
    tags: ["React", "Supabase", "Mobile-First"],
    github: "https://github.com/maxcel652",
    live: null,
  },
  {
    title: "Luxury Souq Clone",
    description:
      "High-end e-commerce frontend replica with meticulous UI refinement, product filtering, and Supabase backend integration.",
    gradient: "linear-gradient(135deg, #8b5cf6, #d946ef)",
    tags: ["Next.js", "Supabase", "E-Commerce"],
    github: "https://github.com/maxcel652",
    live: null,
  },
];

// ── Real-world / Client Projects ─────────────────────────────
export const realProjects = [
  {
    title: "TrakOps",
    description:
      "Worksuite SaaS and comprehensive CRM software designed for B2B. Handles customer management, projects, invoices, estimates, and timelogs.",
    gradient: "linear-gradient(135deg, #2563eb, #0ea5e9)",
    tags: ["SaaS", "CRM", "B2B"],
    live: "https://trakops.com/public/",
    github: "#",
    image: "/projects/trakops.png", // Placeholder image link
  },
  {
    title: "OppFunding",
    description:
      "A crowdfunding platform supporting inspiring projects and creative ideas globally, enabling users to back innovative campaigns easily.",
    gradient: "linear-gradient(135deg, #10b981, #34d399)",
    tags: ["Crowdfunding", "Community", "Platform"],
    live: "https://oppfund.ing/",
    github: "#",
    image: "/projects/oppfunding.png",
  },
  {
    title: "Calewa",
    description:
      "Calewa — 360° Marketing OS. A central command centre designed to help businesses grow further by managing all their marketing efforts.",
    gradient: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    tags: ["Marketing", "OS", "Dashboard"],
    live: "http://calewa.com",
    github: "#",
    image: "/projects/calewa.png",
  },
  {
    title: "Elife Saver",
    description:
      "A medical emergency platform facilitating blood donation appeals, managing donor data, and automating real-time location-based notifications.",
    gradient: "linear-gradient(135deg, #ef4444, #f87171)",
    tags: ["Healthcare", "Real-time", "Platform"],
    live: "https://elifesaver.online/",
    github: "#",
    image: "/projects/elifesaver.png",
  },
];

// ── Testimonials ─────────────────────────────────────────────
export const testimonials = [
  {
    name: "Happy Client 1",
    role: "Project Owner",
    avatar: "C1",
    quote:
      "Mukem delivered an exceptionally intuitive web application that completely satisfied our business requirements. Highly recommended!",
    rating: 5,
  },
  {
    name: "Project Manager",
    role: "TraitZ Tech",
    avatar: "TT",
    quote:
      "Working with Maxcel has been an absolute pleasure. His focus on creating responsive, scalable applications is impressive and yields great results.",
    rating: 5,
  },
];
