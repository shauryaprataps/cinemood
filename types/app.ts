import type { LucideIcon } from "lucide-react";

export type MediaType = "movie" | "series";
export type ViewMode = "grid" | "list";

export interface Movie {
  id: string;
  title: string;
  year: number;
  runtime: string;
  language: string;
  rating: number;
  moodMatch: number;
  genres: string[];
  type: MediaType;
  posterUrl: string;
  backdropUrl: string;
  overview: string;
  aiExplanation: string;
  director: string;
  cast: string[];
  platforms: string[];
  trailerLabel: string;
  recommendedBecause: string[];
}

export interface CineCollection {
  slug: string;
  title: string;
  description: string;
  mood: string;
  coverUrl: string;
  gradient: string;
  movieIds: string[];
}

export interface RecentSearch {
  id: string;
  prompt: string;
  mood: string;
  results: number;
  createdAt: string;
}

export interface RecommendationPrompt {
  id: string;
  prompt: string;
  intent: string;
  steps: string[];
}

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  favoriteLanguages: string[];
  favoriteGenres: string[];
  theme: "System" | "Dark";
}
