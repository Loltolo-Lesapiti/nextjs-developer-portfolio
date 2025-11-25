"use client";

import Image from "next/image";

export default function SkillsSection() {
  const sections = {
    Frontend: [
      { name: "React", icon: "/icons/skills/react.svg" },
      { name: "Next.js", icon: "/icons/skills/nextjs.svg" },
      { name: "JavaScript", icon: "/icons/skills/javascript.svg" },
      { name: "TypeScript", icon: "/icons/skills/typescript.svg" },
      { name: "Tailwind CSS", icon: "/icons/skills/tailwind.svg" },
      { name: "HTML", icon: "/icons/skills/html.svg" },
      { name: "CSS", icon: "/icons/skills/css.svg" },
    ],

    Backend: [
      { name: "Ruby on Rails", icon: "/icons/skills/rails.svg" },
      { name: "PostgreSQL", icon: "/icons/skills/postgresql.svg" },
      { name: "Python", icon: "/icons/skills/python.svg" },
      { name: "Node.js", icon: "/icons/skills/node.svg" },
    ],

    "Tools & DevOps": [
      { name: "Git", icon: "/icons/skills/git.svg" },
      { name: "Postman", icon: "/icons/skills/postman.svg" },
      { name: "VSCode", icon: "/icons/skills/vscode.svg" },
      { name: "AWS", icon: "/icons/skills/aws.svg" },
      { name: "Docker", icon: "/icons/skills/docker.svg" },
    ],
  };

  return (
    <section className="w-full py-14 md:py-20 bg-muted/10" id="skills">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          My <span className="text-primary">Tech Stack</span>
        </h2>

        <div className="space-y-12">
          {Object.entries(sections).map(([title, items], index) => (
            <div key={index} className="space-y-6">
              
              {/* Category Title */}
              <h3 className="text-xl md:text-2xl font-semibold text-center">
                {title}
              </h3>

              {/* Skills Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 justify-items-center">
                {items.map((skill, i) => (
                  <div key={i} className="flex flex-col items-center space-y-2 group">
                    <div className="relative w-12 h-12 md:w-16 md:h-16">
                      <Image
                        src={skill.icon}
                        alt={skill.name}
                        fill
                        className="object-contain transition-all duration-300 group-hover:scale-105"
                      />
                    </div>
                    <span className="text-xs md:text-sm opacity-80 group-hover:opacity-100 transition">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider Line */}
              {index < Object.keys(sections).length - 1 && (
                <div className="border-b border-muted-foreground/20 w-1/2 mx-auto"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
