"use client";

import { Card, CardContent } from "@/src/components/ui/card";
import Image from "next/image";
import { Badge } from "@/src/components/ui/badge";

export default function AboutSection() {
  return (
    <section className="w-full py-24 md:py-36 bg-gradient-to-b from-muted/20 to-muted/40" id="about">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          About <span className="text-primary">Me</span>
        </h2>

        {/* About Card */}
        <Card className="border border-border/40 shadow-xl hover:shadow-2xl transition-all duration-300 rounded-3xl bg-background/80 backdrop-blur-xl">
          <CardContent className="flex flex-col md:flex-row items-center md:items-start gap-10 p-8 md:p-14">

            {/* Profile Image */}
            <div className="relative w-40 h-40 md:w-52 md:h-52 rounded-3xl overflow-hidden shadow-xl ring-2 ring-primary/20">
              <Image
                src="/images/profile.jpg"
                alt="Petro Lesapiti"
                fill
                className="object-cover"
              />
            </div>

            {/* Text Content */}
            <div className="flex-1 space-y-6 max-w-2xl">
              
              {/* Small label */}
              <p className="text-primary text-sm font-semibold tracking-wider uppercase">
                Who I Am
              </p>

              {/* Main text */}
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                I'm Petro Lesapiti, a dedicated Full-Stack Developer passionate about 
                building fast, scalable, and modern applications. I specialize in React, 
                Next.js, Ruby on Rails, and PostgreSQL — blending clean UI design with robust backend logic.
              </p>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                I love turning ideas into intuitive digital experiences while writing 
                clean, maintainable code. I thrive in collaborative environments and value 
                strong communication, problem-solving, and continuous learning.
              </p>

              {/* Highlight Badges */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full">
                  Full-Stack Developer
                </Badge>

                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full">
                  React & Next.js
                </Badge>

                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full">
                  Ruby on Rails
                </Badge>

                <Badge variant="secondary" className="px-4 py-1.5 text-sm rounded-full">
                  PostgreSQL
                </Badge>
              </div>

            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
