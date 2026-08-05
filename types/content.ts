import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export interface Collection {
  title: string;
  description: string;
  mood: string;
  gradient: string;
}

export interface Mood {
  label: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
