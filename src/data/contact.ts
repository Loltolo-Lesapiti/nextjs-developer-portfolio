
export type IconKey = "MapPin" | "Clock" | "Mail" | "Github" | "Linkedin";

export type ContactInfo = {
  icon: IconKey;
  label: string;
  value: string;
  href?: string;
};

export type SocialLink = {
  icon: IconKey;
  href: string;
  label: string;
  color: string;
};

export const contactInfo: ContactInfo[] = [
  { icon: "MapPin", label: "Location", value: "Nairobi, Kenya" },
  { icon: "Clock", label: "Response Time", value: "Within 24 hours" },
  {
    icon: "Mail",
    label: "Email",
    value: "petrolesapiti@gmail.com",
    href: "mailto:petrolesapiti@gmail.com",
  },
];

export const contactSocialLinks: SocialLink[] = [
  {
    icon: "Linkedin",
    href: "https://linkedin.com/in/yourprofile",
    label: "LinkedIn",
    color: "hover:bg-blue-500/10 hover:text-blue-500",
  },
  {
    icon: "Github",
    href: "https://github.com/yourusername",
    label: "GitHub",
    color: "hover:bg-purple-500/10 hover:text-purple-500",
  },
  {
    icon: "Mail",
    href: "mailto:petro@lesapiti.dev",
    label: "Email",
    color: "hover:bg-green-500/10 hover:text-green-500",
  },
];
