"use client";

import { Card, CardContent } from "@/src/components/ui/card";
import Image from "next/image";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Code2, Rocket, Users, Mail, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  const stats = [
    { icon: Code2, label: "Years Experience", value: "3+" },
    { icon: Rocket, label: "Projects Completed", value: "20+" },
    { icon: Users, label: "Happy Clients", value: "15+" },
  ];

  const socialLinks = [
    { icon: Github, href: "https://github.com/yourusername", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com/yourusername", label: "Twitter" },
  ];

  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden" id="about">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        
        {/* Section Heading with gradient */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            About <span className="bg-gradient-to-r from-primary via-primary to-purple-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about creating exceptional digital experiences
          </p>
        </div>

        {/* Main About Card */}
        <Card className="border border-border/40 shadow-2xl hover:shadow-3xl transition-all duration-500 rounded-3xl bg-card/50 backdrop-blur-xl mb-12">
          <CardContent className="flex flex-col md:flex-row items-center md:items-start gap-10 p-8 md:p-12 lg:p-14">

            {/* Profile Image with gradient border */}
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-blue-500 rounded-3xl blur-lg opacity-50"></div>
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-background">
                <Image
                  src="/images/profile.jpg"
                  alt="Petro Lesapiti"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex-1 space-y-6">
              
              {/* Label badge */}
              <div className="inline-block">
                <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 uppercase tracking-wider">
                  Who I Am
                </span>
              </div>

              {/* Main text with better typography */}
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-foreground/90 leading-relaxed">
                  I'm <span className="font-semibold text-primary">Petro Lesapiti</span>, a dedicated Full-Stack Developer passionate about 
                  building fast, scalable, and modern applications. I specialize in React, 
                  Next.js,Node,Express and PostgreSQL — blending clean UI design with robust backend logic.
                </p>

                <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
                  I love turning ideas into intuitive digital experiences while writing 
                  clean, maintainable code. I thrive in collaborative environments and value 
                  strong communication, problem-solving, and continuous learning.
                </p>
              </div>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Badge variant="secondary" className="px-4 py-2 text-sm rounded-full font-medium hover:bg-primary/20 hover:scale-105 transition-all">
                  Full-Stack Developer
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm rounded-full font-medium hover:bg-primary/20 hover:scale-105 transition-all">
                  React & Next.js
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm rounded-full font-medium hover:bg-primary/20 hover:scale-105 transition-all">
                  Nodejs and Express
                </Badge>
                <Badge variant="secondary" className="px-4 py-2 text-sm rounded-full font-medium hover:bg-primary/20 hover:scale-105 transition-all">
                  PostgreSQL
                </Badge>
              </div>

              {/* Social Links */}
              <div className="flex gap-3 pt-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary transition-all duration-200 hover:scale-110"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </Link>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="border border-border/40 bg-card/50 backdrop-blur-xl hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <CardContent className="flex flex-col items-center text-center p-8 space-y-3">
                <div className="p-3 rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <Card className="border border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5 backdrop-blur-xl">
          <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-10">
            <div className="text-center md:text-left space-y-2">
              <h3 className="text-2xl md:text-3xl font-bold">Let's Build Something Amazing</h3>
              <p className="text-muted-foreground">
                Have a project in mind? Let's discuss how we can work together.
              </p>
            </div>
            <Link href="#contact">
              <Button size="lg" className="px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all">
                Get In Touch <Mail className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>

      </div>
    </section>
  );
}