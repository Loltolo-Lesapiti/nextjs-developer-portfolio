"use client";

import { Button } from "../ui/button";
import { ArrowRight, Download, Code, Server, Database } from "lucide-react";

// Modern developer hero section (Split Layout + Icons Orbit)
export default function HeroSection() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40 overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        {/* Left side: Text */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I'm <span className="text-primary">Petro Lesapiti</span><br />
            Full-Stack Developer
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            I build performant, scalable applications using React, Next.js, Ruby on Rails, and PostgreSQL — turning ideas into clean, modern digital experiences.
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

        {/* Right side: Tech Icons Orbit */}
        <div className="flex-1 relative h-[320px] md:h-[420px] flex items-center justify-center">
          <div className="relative w-[260px] h-[260px] md:w-[330px] md:h-[330px]">
            {/* Glowing gradient orb */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-purple-500/20 blur-3xl opacity-60"></div>

            {/* React Icon */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 animate-float-slow">
              <Code className="h-14 w-14 text-blue-500" />
            </div>

            {/* Next.js Icon */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 animate-float-medium">
              <Code className="h-14 w-14 text-black" />
            </div>

            {/* Rails Icon */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 animate-float-fast">
              <Server className="h-14 w-14 text-red-500" />
            </div>

            {/* PostgreSQL Icon */}
            <div className="absolute top-1/2 -translate-y-1/2 right-0 animate-float-medium">
              <Database className="h-14 w-14 text-blue-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
