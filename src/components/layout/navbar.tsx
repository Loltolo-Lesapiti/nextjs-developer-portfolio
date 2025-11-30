"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "../ui/theme-toggle";
import navLinks from "@/src/data/navlinks";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [shadow, setShadow] = useState(false);

  // Add shadow on scroll for separation
  useEffect(() => {
    const handleScroll = () => setShadow(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
        shadow
          ? "shadow-lg border-b border-border/50"
          : "border-b border-border/20"
      } bg-background/80`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo - Enhanced with gradient and weight */}
        <Link
          href="/"
          className="font-extrabold text-xl md:text-2xl tracking-tight hover:scale-105 transition-transform duration-200 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
        >
          Lesapiti.dev
        </Link>

        {/* Desktop Nav - Increased spacing */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-base font-medium text-foreground/80 hover:text-primary transition-colors duration-200 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}

          {/* Theme Toggle with visual separation */}
          <div className="ml-2 pl-4 border-l border-border/40">
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Menu Button - Enhanced hover */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-primary/10 transition-colors duration-200"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          {open ? (
            <X className="h-6 w-6 text-primary" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Panel - Improved animation */}
      {open && (
        <div className="md:hidden px-6 pb-6 pt-4 space-y-3 bg-background/95 border-t border-border/40 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium py-2.5 px-3 rounded-lg hover:bg-primary/10 hover:text-primary transition-all duration-200"
            >
              {link.name}
            </Link>
          ))}

          <div className="pt-3 border-t border-border/40">
            <ThemeToggle />
          </div>
        </div>
      )}
    </nav>
  );
}