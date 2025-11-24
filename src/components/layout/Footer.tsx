// src/components/layout/footer.tsx
"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Footer() {
  return (
    <footer className="w-full border-t py-8 mt-16">
      <div className="container mx-auto flex flex-col items-center space-y-4">
        {/* Signature */}
        <h3 className="text-lg font-semibold tracking-tight">
          Petro Lesapiti · Full-Stack Developer
        </h3>

        {/* Social Icons */}
        <div className="flex space-x-6">
          <Link
            href="https://github.com/your-username"
            target="_blank"
            className="opacity-80 hover:opacity-100 transition"
          >
            <Github className="h-5 w-5" />
          </Link>

          <Link
            href="https://linkedin.com/in/your-username"
            target="_blank"
            className="opacity-80 hover:opacity-100 transition"
          >
            <Linkedin className="h-5 w-5" />
          </Link>

          <Link
            href="mailto:your-email@example.com"
            className="opacity-80 hover:opacity-100 transition"
          >
            <Mail className="h-5 w-5" />
          </Link>
        </div>

        {/* Bottom text */}
        <p className="text-sm text-muted-foreground text-center">
          © {new Date().getFullYear()} Petro Lesapiti · All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

