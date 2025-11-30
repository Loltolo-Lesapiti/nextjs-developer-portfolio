"use client";

import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      icon: Github, 
      href: "https://github.com/your-username", 
      label: "GitHub",
      color: "hover:text-purple-500"
    },
    { 
      icon: Linkedin, 
      href: "https://linkedin.com/in/your-username", 
      label: "LinkedIn",
      color: "hover:text-blue-500"
    },
    { 
      icon: Mail, 
      href: "mailto:petro@lesapiti.dev", 
      label: "Email",
      color: "hover:text-green-500"
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="w-full border-t border-border/40 bg-gradient-to-b from-background to-muted/20 relative">
      <div className="container mx-auto px-6 py-12 md:py-16">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Lesapiti.dev
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Full-Stack Developer passionate about building modern, scalable web applications with clean code and great user experiences.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" />
              <span>using Next.js & Tailwind CSS</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Connect</h4>
            <p className="text-sm text-muted-foreground">
              Let's build something amazing together. Feel free to reach out!
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-lg bg-muted/50 hover:bg-muted transition-all duration-300 hover:scale-110 ${social.color}`}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border/40 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Copyright */}
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} <span className="font-semibold text-foreground">Petro Lesapiti</span>. All rights reserved.
            </p>

            {/* Back to Top Button */}
            <Button
              onClick={scrollToTop}
              variant="ghost"
              size="sm"
              className="gap-2 hover:gap-3 transition-all"
            >
              Back to Top
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative gradient line at bottom */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-purple-500 to-primary"></div>
    </footer>
  );
}