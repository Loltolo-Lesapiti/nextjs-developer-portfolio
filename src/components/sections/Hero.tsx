"use client";

import { Button } from "../ui/button";
import { ArrowRight, Download, Code, Server, Database } from "lucide-react";

// Modern developer hero section (Split Layout + Floating Tech Icons)
export default function HeroSection() {
  return (
    <section className="relative w-full py-28 md:py-36 lg:py-44 overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        {/* Left side: Text */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Hi, I'm <span className="text-primary">Petro Lesapiti</span><br />
            Full-Stack Developer
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            I build performant, scalable applications using modern technologies including React, Next.js, Node.js, PostgreSQL, and Tailwind CSS — turning ideas into clean, scalable digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="px-6">
              View Projects <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button variant="outline" size="lg" className="px-6">
              Download CV <Download className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        {/* Right side: Floating Tech Logos */}
<div className="flex-1 relative h-[360px] md:h-[460px] flex items-center justify-center">
<div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px]">
{/* Glowing gradient orb */}
<div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 to-purple-500/25 blur-3xl opacity-70"></div>


{/* Tech Logos Orbit */}
<div className="absolute inset-0 flex flex-wrap items-center justify-center gap-10 md:gap-12">
<img src="/icons/tech/react.svg" alt="React" className="h-16 w-16 animate-float-slow" />
<img src="/icons/tech/javascript.svg" alt="JavaScript" className="h-16 w-16 animate-float-medium" />
<img src="/icons/tech/typescript.svg" alt="TypeScript" className="h-16 w-16 animate-float-fast" />
<img src="/icons/tech/tailwindcss.svg" alt="Tailwind CSS" className="h-16 w-16 animate-float-slow" />
<img src="/icons/tech/nodejs.svg" alt="Node.js" className="h-16 w-16 animate-float-medium" />
<img src="/icons/tech/express.svg" alt="Express.js" className="h-16 w-16 animate-float-fast" />
<img src="/icons/tech/postgresql.svg" alt="PostgreSQL" className="h-16 w-16 animate-float-slow" />
<img src="/icons/tech/python.svg" alt="Python" className="h-16 w-16 animate-float-slow" />
</div>
</div>
</div>
      </div>
    </section>
  );
}
