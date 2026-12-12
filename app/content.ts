// All site text lives here. Edit this file to update the website.

export const site = {
  name: "Hannan Rehman",
  role: "Full-Stack Developer",
  location: "Hyderabad, Pakistan",
  // Change this once Vercel gives you the final address (or you add a custom domain).
  url: "https://hannan-rehman.vercel.app",
  email: "hannanrehman4@gmail.com",
  phoneDisplay: "+92 346 6789560",
  whatsapp: "https://wa.me/923466789560",
  github: "https://github.com/HannanRehman",
  // Paste your Upwork profile link here to show the Upwork button. Leave empty to hide it.
  upwork: "",
  description:
    "Full-stack developer in Hyderabad, Pakistan. I build websites, web apps and SaaS products with React, Next.js, TypeScript and Supabase, and I maintain and update existing sites.",
};

export const services = [
  {
    id: "websites",
    title: "Website development",
    summary:
      "Business websites that load fast, work on every screen size and are easy for you to keep up to date.",
    points: [
      "Company, service and landing pages",
      "Responsive layouts for phone, tablet and desktop",
      "Contact forms, SEO basics and analytics",
      "Deployed and handed over with a short guide",
    ],
  },
  {
    id: "web-apps",
    title: "Web app development",
    summary:
      "Custom tools built around how your business works: portals, dashboards and internal workflows.",
    points: [
      "Login, user roles and permissions",
      "Admin dashboards, searchable records, forms",
      "Databases and file uploads with Supabase or Node.js",
      "Third-party API connections",
    ],
  },
  {
    id: "updates",
    title: "Website updates & maintenance",
    summary:
      "Fixes and improvements for a site you already have, so it keeps working while your business changes.",
    points: [
      "Bug fixes and broken-layout repairs",
      "New pages, sections and features",
      "Content updates and speed improvements",
      "Ongoing monthly support if you need it",
    ],
  },
  {
    id: "saas",
    title: "SaaS development",
    summary:
      "From first version to paying users: the accounts, data and admin side a subscription product needs.",
    points: [
      "MVP scoped to what you can launch first",
      "Accounts, teams and role-based access",
      "Customer dashboard plus a staff admin area",
      "Built on Next.js and Supabase, deployed on Vercel",
    ],
  },
];

export type Project = {
  name: string;
  tag: string;
  stack: string[];
  summary: string;
  points: string[];
  image?: { src: string; alt: string; caption?: string };
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: "MedRet: NHS clinical placement platform",
    tag: "Client project · United Kingdom",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
    summary:
      "Website and application platform for MedRet Healthcare, a UK company that arranges six-week clinical attachments in London NHS hospitals for international medical graduates and students.",
    points: [
      "Applicant journey: eligibility check, sign-up, a multi-step application with saved drafts, secure passport and qualification uploads, and status tracking.",
      "Admin side for staff to review applications and manage applicant records, cohorts, available places and document checklists.",
      "Waiting list for closed cohorts, cohort dates with places left, and the legal pages the business needs.",
      "Built remotely with the UK client, with close attention to who can see applicant data.",
    ],
    link: { href: "https://medret.co.uk", label: "Visit medret.co.uk" },
  },
  {
    name: "Agri Vision: crop disease detection",
    tag: "Final year project · team of 3",
    stack: ["Python", "PyTorch", "EfficientDet", "YOLOv8", "FastAPI", "Streamlit"],
    summary:
      "A web app that finds diseases, pest damage and nutrient deficiencies in crop photos, backed by a comparison of four object detection models trained with federated learning.",
    points: [
      "20,762 images across 24 classes for banana, cauliflower, groundnut and radish.",
      "Custom federated averaging (FedAvg) training in PyTorch with resumable checkpoints.",
      "EfficientDet-D0 came out on top and runs in the app. Users upload a photo and get boxes, labels and confidence scores.",
      "FastAPI back end covered by 22 API tests plus browser tests at desktop and phone sizes.",
    ],
    link: { href: "https://agri-vision-fl.streamlit.app/", label: "Try the live app" },
  },
  {
    name: "Applicant portal",
    tag: "Product concept",
    stack: ["React", "TypeScript", "Responsive UI"],
    summary:
      "An application portal where applicants submit a form and follow its progress, and staff review, update status and leave notes.",
    points: [
      "Clickable demo: switch between the applicant and admin views, change an application's status and see it update for the applicant.",
      "Clear next step for the applicant instead of a cluttered dashboard.",
      "Searchable admin records with status changes and applicant-visible notes.",
    ],
    image: {
      src: "/work/applicant-portal.png",
      alt: "Applicant portal screen showing an application in review with a progress tracker",
      caption: "Interface concept with sample data.",
    },
    link: { href: "/demo/applicant-portal/", label: "Try the live demo" },
  },
  {
    name: "Admin dashboard for records",
    tag: "Product concept",
    stack: ["React", "Next.js", "TypeScript"],
    summary:
      "A records workspace with summary counts, tabs, search, filters and pagination: the kind of admin screen most business apps end up needing.",
    points: [
      "Light and dark themes.",
      "Built to handle growing record counts without getting harder to use.",
    ],
    image: {
      src: "/work/dashboard-dark.png",
      alt: "Dark admin dashboard listing applicants with status badges, search and filters",
      caption: "Interface concept with sample data.",
    },
  },
  {
    name: "Stride Storefront",
    tag: "E-commerce · in progress",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    summary:
      "The front end of an online store with product listing pages, deployed on Vercel as each feature is finished.",
    points: [],
    link: { href: "https://stride-storefront-peach.vercel.app/", label: "View the store" },
  },
];

export const process = [
  {
    title: "Talk it through",
    text: "We go through what you need, who will use it and what matters most. You get a clear scope and price before any work starts.",
  },
  {
    title: "Plan in features",
    text: "I break the work into small features so you can see exactly what is being built and in what order.",
  },
  {
    title: "Build and show progress",
    text: "You see each part as it is finished, on a live preview link, and can give feedback while changes are still cheap.",
  },
  {
    title: "Launch and support",
    text: "I deploy the finished project and stay available after handover for fixes and small changes.",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Backend & data", items: ["Node.js", "Express.js", "FastAPI", "Supabase", "PostgreSQL", "REST APIs", "Authentication"] },
  { group: "Tools & deployment", items: ["Git", "GitHub", "Vercel", "Figma", "VS Code"] },
  { group: "AI & computer vision", items: ["Python", "PyTorch", "YOLOv8", "EfficientDet", "Streamlit"] },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    org: "Freelance, Upwork",
    when: "2026 – present",
    text: "Web applications, admin dashboards and workflow tools for clients, mainly with React, Next.js, TypeScript and Supabase.",
  },
  {
    role: "Web Developer",
    org: "WordOne Digital, Karachi",
    when: "Jul 2024 – Jun 2025",
    text: "Built new pages and features for agency client sites, made layouts responsive, and handled maintenance, content updates and bug fixes on live sites.",
  },
  {
    role: "IT Intern",
    org: "Sui Southern Gas Company (SSGC), Hyderabad",
    when: "Jun – Jul 2025",
    text: "Worked with IT staff on support issues in one of Pakistan's largest gas utilities.",
  },
  {
    role: "IT Intern",
    org: "Bosicorco Essential Service (Pvt) Ltd",
    when: "Summers 2024 and 2025",
    text: "Software development tasks, testing, troubleshooting and technical documentation for the IT team.",
  },
];

export const credentials = [
  "B.E. Software Engineering, Mehran UET Jamshoro (2022 – 2026)",
  "Certified Generative AI Application Developer, Pakistan Engineering Council",
  "AWS Cloud Quest: Cloud Practitioner (verified on Credly)",
  "Data Science (Coursera) · Google Essentials (Google)",
];
