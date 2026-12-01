"use client";

import { useRef } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import projects from "@/src/data/projects";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Github, ExternalLink, Sparkles } from "lucide-react";

export default function ProjectsSection() {
  // Typed as HTMLDivElement | null
  const sliderRef = useRef<HTMLDivElement>(null);

  // direction is now explicitly "left" | "right"
  const scrollByCard = (direction: "left" | "right") => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Cast firstChild to HTMLElement to access clientWidth
    const firstCard = slider.firstChild as HTMLElement | null;
    const cardWidth = firstCard?.clientWidth || 300;
    const gap = 24; // 6 * 4px (gap-6)

    slider.scrollBy({
      left: direction === "right" ? cardWidth + gap : -(cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-b from-muted/20 via-background to-muted/20 relative overflow-hidden" id="projects">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {/* <Sparkles className="h-6 w-6 text-primary" /> */}
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Featured <span className="bg-gradient-to-r from-primary via-primary to-purple-600 bg-clip-text text-transparent">Projects</span>
              </h2>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A showcase of my recent work and passion projects
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-2">
            <Button
              onClick={() => scrollByCard("left")}
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full border-2 hover:bg-primary/10 hover:border-primary/50 transition-all hover:scale-105"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              onClick={() => scrollByCard("right")}
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full border-2 hover:bg-primary/10 hover:border-primary/50 transition-all hover:scale-105"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projects.map((project, i) => (
            <Card
              key={i}
              className="min-w-[90%] sm:min-w-[70%] md:min-w-[45%] lg:min-w-[32%] snap-center rounded-2xl border border-border/40 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden bg-card/50 backdrop-blur-xl group"
            >
              {/* Project Image with Overlay */}
              <CardHeader className="p-0 relative overflow-hidden">
                <div className="relative w-full h-56 bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Quick action buttons on hover */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <Button size="sm" className="shadow-lg" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" /> Code
                      </a>
                    </Button>
                    <Button size="sm" variant="secondary" className="shadow-lg" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" /> Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-6">
                {/* Title & Description */}
                <div className="space-y-2">
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-sm leading-relaxed line-clamp-2">
                    {project.description}
                  </CardDescription>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t, idx) => (
                    <Badge
                      key={idx}
                      variant="secondary"
                      className="px-3 py-1 text-xs font-medium hover:bg-primary/20 transition-colors"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>

                {/* Links - Desktop fallback */}
                <div className="flex items-center gap-4 pt-3 border-t border-border/40 md:hidden">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" /> Live Demo
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Scroll hint indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {projects.map((_, i) => (
            <div
              key={i}
              className="h-1.5 w-8 rounded-full bg-muted hover:bg-primary/30 transition-colors cursor-pointer"
            ></div>
          ))}
        </div>
      </div>

      {/* Hide scrollbar */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
