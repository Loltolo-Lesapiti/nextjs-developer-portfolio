
import { Layers, Server, Wrench } from "lucide-react";
const sections = [
    {
      title: "Frontend",
      icon: Layers,
      color: "from-cyan-500 to-blue-500",
      skills: [
        { name: "React", icon: "/icons/skills/react.svg", proficiency: "Expert" },
        { name: "Next.js", icon: "/icons/skills/nextjs.svg", proficiency: "Expert" },
        { name: "JavaScript", icon: "/icons/skills/javascript.svg", proficiency: "Expert" },
        { name: "TypeScript", icon: "/icons/skills/typescript.svg", proficiency: "Advanced" },
        { name: "Tailwind CSS", icon: "/icons/skills/tailwind.svg", proficiency: "Expert" },
        { name: "HTML", icon: "/icons/skills/html.svg", proficiency: "Expert" },
        { name: "CSS", icon: "/icons/skills/css.svg", proficiency: "Expert" },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "Ruby on Rails", icon: "/icons/skills/rails.svg", proficiency: "Advanced" },
        { name: "PostgreSQL", icon: "/icons/skills/postgresql.svg", proficiency: "Advanced" },
        { name: "Python", icon: "/icons/skills/python.svg", proficiency: "Intermediate" },
        { name: "Node.js", icon: "/icons/skills/node.svg", proficiency: "Advanced" },
      ],
    },
    {
      title: "Tools & DevOps",
      icon: Wrench,
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git", icon: "/icons/skills/git.svg", proficiency: "Expert" },
        { name: "Postman", icon: "/icons/skills/postman.svg", proficiency: "Advanced" },
        { name: "VSCode", icon: "/icons/skills/vscode.svg", proficiency: "Expert" },
        { name: "AWS", icon: "/icons/skills/aws.svg", proficiency: "Intermediate" },
        { name: "Docker", icon: "/icons/skills/docker.svg", proficiency: "Intermediate" },
      ],
    },
  ];

  export default sections