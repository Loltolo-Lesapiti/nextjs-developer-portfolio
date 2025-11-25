"use client";

import { Button } from "../ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Input } from "../ui/input";
import { Mail, Linkedin, Github } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="w-full py-20 md:py-32 bg-background/30" id="contact">
      <div className="container mx-auto px-6 md:px-12 max-w-xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          I’m open to freelance, full-time, or remote opportunities. Send me a message and I’ll get back to you as soon as possible.
        </p>

        <form className="space-y-6">
          <Input type="text" placeholder="Your Name" required />
          <Input type="email" placeholder="Your Email" required />
          <Textarea placeholder="Your Message" rows={5} required />
          <Button type="submit" className="w-full flex items-center justify-center gap-2">
            Send Message <Mail className="h-5 w-5" />
          </Button>
        </form>

        <div className="flex items-center justify-center gap-6 mt-10">
          <a href="https://linkedin.com" target="_blank" className="hover:text-primary transition">
            <Linkedin className="h-6 w-6" />
          </a>
          <a href="https://github.com" target="_blank" className="hover:text-primary transition">
            <Github className="h-6 w-6" />
          </a>
          <a href="mailto:youremail@example.com" className="hover:text-primary transition">
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
}
