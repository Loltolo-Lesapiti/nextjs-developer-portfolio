"use client";

import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/src/components/ui/button";

import {
  footerBrand,
  footerQuickLinks,
  footerSocialLinks,
} from "@/src/data/footer";

// Define the icon map with proper typing
const icons = {
  Github,
  Linkedin,
  Mail,
} as const;

// Type for valid icon names
type IconName = keyof typeof icons;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border/40 bg-gradient-to-b from-background to-muted/20 relative">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                {footerBrand.name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {footerBrand.description}
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Built with</span>
              <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" />
              <span>using {footerBrand.builtWith}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerQuickLinks.map(({ name, href }) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Connect</h4>
            <div className="flex gap-3">
              {footerSocialLinks.map(({ icon, href, label, color }) => {
                const Icon = icons[icon as IconName];
                return (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-muted/50 hover:bg-muted transition-all duration-300 hover:scale-110 ${color}`}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} <span className="font-semibold">{footerBrand.copyrightName}</span>. All rights reserved.
          </p>

          <Button
            onClick={scrollToTop}
            variant="ghost"
            size="sm"
            className="gap-2 hover:gap-3 transition-all"
          >
            Back to Top <ArrowUp className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="h-1 w-full bg-gradient-to-r from-primary via-purple-500 to-primary"></div>
    </footer>
  );
}