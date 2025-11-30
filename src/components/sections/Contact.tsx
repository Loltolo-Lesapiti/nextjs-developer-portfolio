"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "@/src/components/ui/textarea";
import { Input } from "../ui/input";
import { Card, CardContent } from "@/src/components/ui/card";
import { Mail, Linkedin, Github, Send, MapPin, Clock } from "lucide-react";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Add your form submission logic here
    setTimeout(() => setIsSubmitting(false), 2000);
  };

  const contactInfo = [
    { icon: MapPin, label: "Location", value: "Nairobi, Kenya" },
    { icon: Clock, label: "Response Time", value: "Within 24 hours" },
    { icon: Mail, label: "Email", value: "petrolesapiti@gmail.com", href: "mailto:petrolesapiti@gmail.com" },
  ];

  const socialLinks = [
    { 
      icon: Linkedin, 
      href: "https://linkedin.com/in/yourprofile", 
      label: "LinkedIn",
      color: "hover:bg-blue-500/10 hover:text-blue-500"
    },
    { 
      icon: Github, 
      href: "https://github.com/yourusername", 
      label: "GitHub",
      color: "hover:bg-purple-500/10 hover:text-purple-500"
    },
    { 
      icon: Mail, 
      href: "mailto:petro@lesapiti.dev", 
      label: "Email",
      color: "hover:bg-green-500/10 hover:text-green-500"
    },
  ];

  return (
    <section className="w-full py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden" id="contact">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Get in <span className="bg-gradient-to-r from-primary via-primary to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            I'm open to freelance, full-time, or remote opportunities. Send me a message and I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>
            {contactInfo.map((info, index) => (
              <Card key={index} className="border border-border/40 bg-card/50 backdrop-blur-xl hover:shadow-lg transition-all duration-300">
                <CardContent className="flex items-start gap-4 p-5">
                  <div className="p-2.5 rounded-lg bg-primary/10">
                    <info.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground font-medium mb-1">{info.label}</p>
                    {info.href ? (
                      <a 
                        href={info.href}
                        className="text-sm font-semibold hover:text-primary transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold">{info.value}</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Social Links */}
            <div className="pt-4">
              <h4 className="text-sm font-semibold text-muted-foreground mb-4">Connect With Me</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-muted/50 transition-all duration-300 hover:scale-110 ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 border border-border/40 bg-card/50 backdrop-blur-xl shadow-xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Your Name *</label>
                    <Input 
                      type="text" 
                      placeholder="Petro Lesapiti" 
                      required 
                      className="bg-background/50 border-border/40 focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Your Email *</label>
                    <Input 
                      type="email" 
                      placeholder="petro@example.com" 
                      required 
                      className="bg-background/50 border-border/40 focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/80">Subject</label>
                  <Input 
                    type="text" 
                    placeholder="Project Inquiry" 
                    className="bg-background/50 border-border/40 focus:border-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground/80">Your Message *</label>
                  <Textarea 
                    placeholder="Tell me about your project or opportunity..." 
                    rows={6} 
                    required 
                    className="bg-background/50 border-border/40 focus:border-primary transition-colors resize-none"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full py-6 text-base font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Looking forward to hearing from you! ✨
          </p>
        </div>
      </div>
    </section>
  );
}