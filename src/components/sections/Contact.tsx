"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Card, CardContent } from "../ui/card";
import { MapPin, Clock, Mail, Github, Linkedin, Send } from "lucide-react";

import { contactInfo, contactSocialLinks } from "@/src/data/contact";

const icons = { MapPin, Clock, Mail, Github, Linkedin };

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitting(false), 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Get in <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6">Contact Information</h3>

            {contactInfo.map((info, i) => {
              const Icon = icons[info.icon];
              return (
                <Card key={i} className="bg-card/50 border-border/40">
                  <CardContent className="flex gap-3 p-5">
                    <div className="p-2.5 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">{info.label}</p>
                      {info.href ? (
                        <a href={info.href} className="text-sm font-semibold hover:text-primary">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold">{info.value}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {/* Social Links */}
            <div>
              <h4 className="text-sm font-semibold mb-4 text-muted-foreground">Connect With Me</h4>
              <div className="flex gap-3">
                {contactSocialLinks.map((item, i) => {
                  const Icon = icons[item.icon];
                  return (
                    <a
                      key={i}
                      href={item.href}
                      className={`p-3 rounded-lg bg-muted/50 ${item.color} transition hover:scale-110`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Form */}
          <Card className="lg:col-span-2 bg-card/50 border-border/40">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Send Me a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input required placeholder="Your Name" />
                  <Input type="email" required placeholder="Your Email" />
                </div>

                <Input placeholder="Subject" />
                <Textarea required rows={6} placeholder="Your Message..." />

                <Button disabled={isSubmitting} className="w-full flex items-center gap-2">
                  {isSubmitting ? "Sending..." : <>Send <Send className="h-5 w-5"/></>}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
