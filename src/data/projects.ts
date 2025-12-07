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
    title: "Project One",
    description: "A modern full-stack application built with Next.js, Rails API, and PostgreSQL.",
    image: "/images/project1.jpg",
    tech: ["Next.js", "Rails", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Two",
    description: "A clean and performant dashboard interface using React and Tailwind CSS.",
    image: "/images/project1.jpg",
    tech: ["React", "Tailwind", "API"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Three",
    description: "A scalable backend service with Ruby on Rails and JWT authentication.",
    image: "/images/project1.jpg",
    tech: ["Rails", "JWT", "PostgreSQL"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Four",
    description: "A responsive landing page built with Next.js and ShadCN UI.",
    image: "/images/project1.jpg",
    tech: ["Next.js", "ShadCN", "Tailwind"],
    github: "#",
    live: "#",
  },
  {
    title: "Project Five",
    description: "An automation tool built on Ruby for data processing and reporting.",
    image: "/images/project1.jpg",
    tech: ["Ruby", "CLI", "Automation"],
    github: "#",
    live: "#",
  },
];

export default projects;
