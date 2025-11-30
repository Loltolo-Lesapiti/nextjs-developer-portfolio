"use client";

import { Button } from "../ui/button";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";

// Modern developer hero section (Split Layout + Floating Tech Icons)
export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] py-20 md:py-28 lg:py-36 overflow-hidden bg-background">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-purple-500/5 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 md:gap-16 relative z-10">
        {/* Left side: Text */}
        <div className="flex-1 space-y-6 animate-in fade-in slide-in-from-left duration-700">
          <div className="inline-block">
            <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              Available for Opportunities
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Hi, I'm <span className="bg-gradient-to-r from-primary via-primary to-purple-600 bg-clip-text text-transparent">Petro Lesapiti</span>
            <br />
            <span className="text-foreground/90">Full-Stack Developer</span>
          </h1>

          <p className="text-base md:text-lg text-foreground/70 max-w-xl leading-relaxed">
            I build performant, scalable applications using modern technologies including React, Next.js, Node.js, PostgreSQL, and Tailwind CSS — turning ideas into clean, scalable digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 pt-6">
            <Link href="#projects">
              <Button size="lg" className="px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
                View Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Button 
              variant="outline" 
              size="lg" 
              className="px-8 py-6 text-base font-semibold border-2 hover:bg-primary/5 hover:border-primary/50 hover:scale-105 transition-all duration-200"
              asChild
            >
              <a href="/resume.pdf" download>
                Download CV <Download className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>

        {/* Right side: Floating Tech Logos */}
        <div className="flex-1 relative h-[360px] md:h-[460px] flex items-center justify-center animate-in fade-in slide-in-from-right duration-700 delay-200">
          <div className="relative w-[340px] h-[340px] md:w-[420px] md:h-[420px]">
            {/* Enhanced glowing gradient orb */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 via-purple-500/20 to-blue-500/20 blur-3xl opacity-60 animate-pulse"></div>

            {/* Tech Logos Grid with better positioning */}
            <div className="absolute inset-0 grid grid-cols-4 gap-6 md:gap-8 p-8 md:p-12 items-center justify-items-center">
              <img 
                src="/icons/tech/react.svg" 
                alt="React" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-slow hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/javascript.svg" 
                alt="JavaScript" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-medium hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/typescript.svg" 
                alt="TypeScript" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-fast hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/tailwindcss.svg" 
                alt="Tailwind CSS" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-slow hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/nodejs.svg" 
                alt="Node.js" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-medium hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/express.svg" 
                alt="Express.js" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-fast hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/postgresql.svg" 
                alt="PostgreSQL" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-slow hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
              <img 
                src="/icons/tech/python.svg" 
                alt="Python" 
                className="h-14 w-14 md:h-16 md:w-16 animate-float-medium hover:scale-110 transition-transform duration-300 drop-shadow-lg" 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}