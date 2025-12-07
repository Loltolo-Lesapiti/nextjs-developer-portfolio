"use client";

import Image from "next/image";
import { Card, CardContent } from "@/src/components/ui/card";
import { Badge } from "@/src/components/ui/badge";
import sections from "@/src/data/skills";

export default function SkillsSection() {

  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden" id="skills">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            My <span className="bg-gradient-to-r from-primary via-primary to-purple-600 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => (
            <Card 
              key={index} 
              className="border border-border/40 bg-card/50 backdrop-blur-xl hover:shadow-2xl transition-all duration-500 group overflow-hidden"
            >
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${section.color} group-hover:h-3 transition-all duration-300`}></div>
              
              <CardContent className="p-8 space-y-6">
                
                {/* Category Header */}
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${section.color} shadow-lg`}>
                    <section.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">{section.title}</h3>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {section.skills.map((skill, i) => (
                    <div 
                      key={i} 
                      className="flex flex-col items-center p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 hover:scale-105 hover:shadow-lg group/item cursor-pointer"
                    >
                      <div className="relative w-14 h-14 mb-3">
                        <Image
                          src={skill.icon}
                          alt={skill.name}
                          fill
                          className="object-contain transition-all duration-300 group-hover/item:scale-110 drop-shadow-lg"
                        />
                      </div>
                      <span className="text-sm font-semibold text-center mb-2">
                        {skill.name}
                      </span>
                      <Badge 
                        variant="secondary" 
                        className="text-xs px-2 py-0.5 bg-primary/10 text-primary border-primary/20"
                      >
                        {skill.proficiency}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border border-border/40 bg-card/30 backdrop-blur-xl">
            <CardContent className="p-6 text-center space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">
                15+
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                Technologies Mastered
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/40 bg-card/30 backdrop-blur-xl">
            <CardContent className="p-6 text-center space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                Full-Stack
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                End-to-End Development
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/40 bg-card/30 backdrop-blur-xl">
            <CardContent className="p-6 text-center space-y-2">
              <div className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Modern
              </div>
              <p className="text-sm text-muted-foreground font-medium">
                Latest Tools & Practices
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}