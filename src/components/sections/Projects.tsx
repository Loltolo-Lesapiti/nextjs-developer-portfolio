"use client";

import { useRef } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import projects from "@/src/data/projects";


import Image from "next/image";
import { ArrowLeft, ArrowRight, Github, ExternalLink } from "lucide-react";

export default function ProjectsSection() {
  const sliderRef = useRef(null);

  const scrollByCard = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const cardWidth = slider.firstChild?.clientWidth || 300;
    slider.scrollBy({ left: direction === "right" ? cardWidth : -cardWidth, behavior: "smooth" });
  };

  return (
    <section className="w-full py-20 md:py-32 bg-background" id="projects">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>

          {/* Minimal Arrow Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => scrollByCard("left")}
              className="p-2 rounded-md border hover:bg-muted transition"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              onClick={() => scrollByCard("right")}
              className="p-2 rounded-md border hover:bg-muted transition"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4"
        >
          {projects.map((project, i) => (
            <Card
              key={i}
              className="min-w-[85%] sm:min-w-[60%] md:min-w-[32%] snap-center rounded-2xl border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden"
            >
              <CardHeader className="p-0">
                <div className="relative w-full h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </CardHeader>

              <CardContent className="space-y-4 p-6">
                <div>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="mt-2">
                    {project.description}
                  </CardDescription>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t, idx) => (
                    <Badge key={idx} variant="secondary" className="px-3 py-1">
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <a href={project.github} target="_blank" className="flex items-center gap-1 text-sm font-medium hover:underline">
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                  <a href={project.live} target="_blank" className="flex items-center gap-1 text-sm font-medium hover:underline">
                    <ExternalLink className="h-4 w-4" /> Live
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
