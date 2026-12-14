// All site content lives here. Edit this file to update the website.
import { Icons } from "@/components/icons";
import { BriefcaseIcon, FolderIcon, HomeIcon, MailIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Hannan Rehman",
  initials: "HR",
  role: "Full-Stack Developer",
  url: "https://hannan-rehman.vercel.app",
  location: "Hyderabad, Pakistan",
  locationLink: "https://www.google.com/maps/place/Hyderabad,+Sindh",
  avatarUrl: "/me.jpg",
  description:
    "Full-stack developer in Hyderabad, Pakistan. I build websites, web apps and SaaS products, and I keep existing sites running.",
  available: true, // set to false to hide the "Available for new projects" badge
  heroWords: ["websites", "web apps", "SaaS products", "online stores"],
  heroText:
    "Full-stack developer in Hyderabad, Pakistan, working with React, Next.js and Supabase. I also fix and update sites you already have.",
  summary:
    "I'm a Software Engineering graduate from Mehran UET. Since 2024 I've worked in an agency web team, done IT internships at two companies, and taken on freelance projects for clients in Pakistan and abroad. Most of my work is in **React, Next.js and TypeScript**, with Supabase or Node.js on the back end.\n\nThe project I'm proudest of is [MedRet](https://medret.co.uk), a live platform for a UK company that places international doctors in London NHS hospitals: applicant accounts, multi-step applications, secure document uploads and a staff admin area. I like taking a project from the first conversation to a deployed site, and I don't mind the unglamorous parts either, like chasing bugs and keeping live sites stable.",

  services: [
    {
      title: "Website development",
      description:
        "Business websites that load fast, work on every screen size and are easy to keep up to date. Contact forms, SEO basics and analytics included.",
    },
    {
      title: "Web app development",
      description:
        "Portals, dashboards and internal tools built around how your business works: logins and user roles, databases, file uploads, third-party APIs.",
    },
    {
      title: "Website updates & fixes",
      description:
        "Bug fixes, broken layouts, new pages and features, content updates and speed improvements for a site you already have. One-off or monthly.",
    },
    {
      title: "SaaS development",
      description:
        "From first version to paying users: accounts, teams and permissions, a customer dashboard and a staff admin area. Scoped to what you need to launch.",
    },
  ],

  process: [
    {
      title: "Talk it through",
      description:
        "We go through what you need, who will use it and what matters most. You get a clear scope and price before any work starts.",
    },
    {
      title: "Plan in features",
      description:
        "I break the work into small features so you can see exactly what's being built and in what order.",
    },
    {
      title: "Build and show progress",
      description:
        "You see each part on a live preview link as it's finished, and can give feedback while changes are still cheap.",
    },
    {
      title: "Launch and support",
      description:
        "I deploy the finished project and stay available after handover for fixes and small changes.",
    },
  ],

  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "TypeScript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Supabase" },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Tailwind CSS" },
    { name: "Express.js" },
    { name: "FastAPI" },
    { name: "REST APIs" },
    { name: "Python", icon: Python },
    { name: "PyTorch" },
    { name: "Git & GitHub" },
    { name: "Vercel" },
    { name: "Figma" },
    { name: "Java", icon: Java },
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#services", icon: BriefcaseIcon, label: "Services" },
    { href: "/#projects", icon: FolderIcon, label: "Projects" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
  ],

  contact: {
    email: "hannanrehman4@gmail.com",
    tel: "+92 346 6789560",
    whatsapp: "https://wa.me/923466789560",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/HannanRehman",
        icon: Icons.github,
        navbar: true,
      },
      WhatsApp: {
        name: "WhatsApp",
        url: "https://wa.me/923466789560",
        icon: Icons.whatsapp,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:hannanrehman4@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Freelance",
      href: "https://hannan-rehman.vercel.app",
      badges: [],
      location: "Remote",
      title: "Full-Stack Developer",
      logoUrl: "",
      start: "2026",
      end: "Present",
      description:
        "Web applications, admin dashboards and workflow tools for clients, mostly with React, Next.js, TypeScript and Supabase. I set up logins, user roles, databases and API connections, deploy the finished work and stay on for fixes after handover.",
    },
    {
      company: "WordOne Digital",
      href: "",
      badges: [],
      location: "Karachi",
      title: "Web Developer",
      logoUrl: "",
      start: "Jul 2024",
      end: "Jun 2025",
      description:
        "Built new pages and features for the agency's client websites and turned designs into responsive layouts for phones, tablets and desktops. Handled ongoing maintenance on live sites: content updates, bug fixes and keeping them running.",
    },
    {
      company: "Sui Southern Gas Company",
      href: "https://www.ssgc.com.pk",
      badges: [],
      location: "Hyderabad",
      title: "IT Intern",
      logoUrl: "",
      start: "Jun 2025",
      end: "Jul 2025",
      description:
        "Worked with IT staff on support issues at one of Pakistan's largest gas utilities, seeing how software, hardware and networks support daily operations.",
    },
    {
      company: "Bosicorco Essential Service",
      href: "",
      badges: [],
      location: "Hyderabad",
      title: "IT Intern",
      logoUrl: "",
      start: "Jun 2024",
      end: "Aug 2025",
      description:
        "Two summer internships (2024 and 2025). Software development and testing tasks for the IT team, troubleshooting for staff, and technical documentation for systems and fixes.",
    },
  ],

  education: [
    {
      school: "Mehran University of Engineering & Technology",
      href: "https://www.muet.edu.pk",
      degree: "B.E. Software Engineering",
      logoUrl: "",
      start: "2022",
      end: "2026",
    },
  ],

  certifications: [
    "Certified Generative AI Application Developer, Pakistan Engineering Council",
    "AWS Cloud Quest: Cloud Practitioner (verified on Credly)",
    "Data Science (Coursera) · Google Essentials (Google)",
  ],

  projects: [
    {
      title: "MedRet",
      href: "https://medret.co.uk",
      dates: "Client project · UK",
      active: true,
      description:
        "Website and application platform for a UK company that arranges six-week clinical placements in London NHS hospitals. Applicants check eligibility, sign up, fill in a multi-step application with saved drafts, upload passports and qualifications, and track their status. Staff review applications and manage cohorts, places and document checklists.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
      links: [
        {
          type: "Website",
          href: "https://medret.co.uk",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/medret.jpg",
      video: "",
    },
    {
      title: "Stride",
      href: "https://stride-storefront-peach.vercel.app/",
      dates: "E-commerce · in progress",
      active: true,
      description:
        "Online store for sportswear and shoes: collections, category and product pages, search, favourites and a cart. Deployed on Vercel as each feature is finished.",
      technologies: ["Next.js", "Tailwind CSS", "Vercel"],
      links: [
        {
          type: "Website",
          href: "https://stride-storefront-peach.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/stride.jpg",
      video: "",
    },
    {
      title: "Agri Vision",
      href: "https://agri-vision-fl.streamlit.app/",
      dates: "Final year project · team of 3",
      active: true,
      description:
        "Upload a crop photo and get diseases, pest damage and nutrient deficiencies marked with boxes and confidence scores. Behind it: four object detection models compared on 20,762 images, trained with federated learning in PyTorch. EfficientDet-D0 won and runs in the app.",
      technologies: ["Python", "PyTorch", "EfficientDet", "FastAPI", "Streamlit"],
      links: [
        {
          type: "Live app",
          href: "https://agri-vision-fl.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/agri-vision.jpg",
      video: "",
    },
    {
      title: "Applicant portal demo",
      href: "/demo/applicant-portal",
      dates: "Clickable demo",
      active: true,
      description:
        "An application portal you can try: switch between the applicant and admin views, change an application's status and see it update for the applicant. Sample data only.",
      technologies: ["React", "TypeScript", "Responsive UI"],
      links: [
        {
          type: "Try it",
          href: "/demo/applicant-portal",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/applicant-portal.jpg",
      video: "",
    },
  ],
} as const;
