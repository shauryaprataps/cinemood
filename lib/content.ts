import {
  Brain,
  CloudRain,
  Coffee,
  Heart,
  Moon,
  Pizza,
  Search,
  Sparkles,
  Stars,
  SunMedium,
  Utensils,
} from "lucide-react";
import type { Collection, Mood, NavItem, Testimonial } from "@/types/content";

export const navItems: NavItem[] = [
  { label: "Explore", href: "#explore" },
  { label: "Collections", href: "#collections" },
  { label: "Community", href: "#community" },
  { label: "About", href: "#about" },
];

export const moodChips = [
  "🍕 Eating",
  "🌧 Rainy Day",
  "☕ Coffee",
  "💔 Breakup",
  "🌙 Late Night",
  "😊 Comfort",
];

export const trendingSearches = [
  "Slow Sunday with tea",
  "First date but not cheesy",
  "Something clever under 100 minutes",
  "Rain outside, blanket inside",
  "Existential but beautiful",
  "Family dinner background",
  "Stylish crime, low stress",
];

export const collections: Collection[] = [
  {
    title: "Movies That Feel Like Winter",
    description: "Quiet, luminous stories for cold windows and warm rooms.",
    mood: "Melancholic Comfort",
    gradient: "from-[#3B4A61] via-[#202634] to-[#141418]",
  },
  {
    title: "Perfect While Eating",
    description: "Easygoing, satisfying watches that will not steal your appetite.",
    mood: "Dinner Friendly",
    gradient: "from-[#705336] via-[#33271E] to-[#141418]",
  },
  {
    title: "Better Than Therapy",
    description: "Cathartic films and series for when feelings need shape.",
    mood: "Emotional Reset",
    gradient: "from-[#5B3E62] via-[#2B2131] to-[#141418]",
  },
  {
    title: "Late Night Masterpieces",
    description: "Hypnotic, stylish, and made for the hours after everyone sleeps.",
    mood: "After Midnight",
    gradient: "from-[#243B4F] via-[#171D27] to-[#141418]",
  },
];

export const moods: Mood[] = [
  { label: "Cozy", description: "Soft, safe, emotionally warm.", icon: Coffee },
  { label: "Rainy", description: "Atmospheric stories with texture.", icon: CloudRain },
  { label: "Hungry", description: "Food-friendly and easy to pause.", icon: Utensils },
  { label: "Heartbroken", description: "Tender, honest, not hollow.", icon: Heart },
  { label: "Curious", description: "Smart without feeling like homework.", icon: Search },
  { label: "Late Night", description: "Dreamy, strange, and stylish.", icon: Moon },
  { label: "Optimistic", description: "Light without being empty.", icon: SunMedium },
  { label: "Obsessed", description: "Twisty picks that take over group chat.", icon: Brain },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "CineMood gets the weirdly specific thing I am asking for better than my watchlist ever did.",
    name: "Maya Chen",
    role: "Product designer",
  },
  {
    quote:
      "It feels less like browsing a catalog and more like a friend who knows cinema and your evening.",
    name: "Theo Martin",
    role: "Film programmer",
  },
  {
    quote:
      "The recommendations are contextual. Dinner, weather, attention span, mood. That matters.",
    name: "Ari Kapoor",
    role: "Founder",
  },
];

export const steps = [
  {
    title: "Describe Mood",
    description: "Say what the moment feels like in natural language.",
    icon: Sparkles,
  },
  {
    title: "AI Understands Context",
    description: "CineMood reads tone, setting, energy, and intent.",
    icon: Stars,
  },
  {
    title: "Perfect Recommendations",
    description: "Get films and series that match the night, not just a genre.",
    icon: Pizza,
  },
];
