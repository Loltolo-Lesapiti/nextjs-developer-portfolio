// src/data/projects.ts

export type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  live: string;
};

const projects: Project[] = [
  {
  title: "Lala Serenity",
  description: "A full-stack hospitality and property management platform for Lala Serenity Kenya. It covers online bookings, a guest-facing website, and internal tools for staff, backed by a Rails API and PostgreSQL. Built with security in mind, with role-based access controls and vulnerability monitoring, and deployed on Vercel and Cloudflare for high availability.",
  image: "/images/lala_serenity.PNG",
  tech: ["Nextjs", "Python ", "JavaScript","TypeScript","SQL","React","Django","Vercel", "Cloudflare"],
  github: "https://github.com/lalasereny/Qkejani_Frontend",
  live: "https://lalaserenity.com/",
 },
  {
    title: "Pista Strategies",
    description: "A polished, high-performance website built for a business consulting agency. It features a sleek modern interface, fully responsive design, optimized SEO, and a clean service-driven layout. One of my most refined builds, showcasing strong attention to detail and user-focused design.",
    image: "/images/pista.PNG",
    tech: ["React", "Tailwind", "API"],
    github: "https://github.com/Loltolo-Lesapiti/pista_strategies",
    live: "https://pista-strategies-jcss.vercel.app/",
  },
  {
    title: "Taas Homes",
    description: "A modern real estate website showcasing property listings and company services.Featuring a clean layout, responsive design, and smooth user experience.",
    image: "/images/realestate.PNG",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/Loltolo-Lesapiti/Taas-Real-Estate",
    live: "https://serene-narwhal-d33027.netlify.app/",
  },
  {
    title: "Landing Page",
    description: "A visually polished landing page expertly implemented from a Figma design. Delivers a clean layout, smooth interactions, and fully responsive sections that stay true to the original design vision.",
    image: "/images/landing.PNG",
    tech: ["JavaScript", "React", "TailwindCSS"],
    github: "https://github.com/Loltolo-Lesapiti/courseFinder-UI",
    live: "https://neon-gelato-82f4e6.netlify.app/",
  },
  {
    title: "Previous Portfolio",
    description: "My earlier portfolio template, showcasing some of my older projects and experiments.Still online for reference and nostalgia..",
    image: "/images/portfolio.PNG",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/Loltolo-Lesapiti/Portfolio",
    live: "https://exquisite-crostata-c7945e.netlify.app/",
  },
];

export default projects;
