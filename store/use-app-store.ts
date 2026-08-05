"use client";

import { create } from "zustand";
import type { ViewMode } from "@/types/app";

interface AppState {
  savedMovieIds: string[];
  savedCollectionSlugs: string[];
  viewMode: ViewMode;
  activePrompt: string;
  toggleSavedMovie: (id: string) => void;
  toggleSavedCollection: (slug: string) => void;
  setViewMode: (viewMode: ViewMode) => void;
  setActivePrompt: (prompt: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  savedMovieIds: ["m-3", "m-9", "m-17", "m-25", "m-82", "m-91"],
  savedCollectionSlugs: ["movies-that-feel-like-winter", "comfort-cinema"],
  viewMode: "grid",
  activePrompt: "",
  toggleSavedMovie: (id) =>
    set((state) => ({
      savedMovieIds: state.savedMovieIds.includes(id)
        ? state.savedMovieIds.filter((movieId) => movieId !== id)
        : [...state.savedMovieIds, id],
    })),
  toggleSavedCollection: (slug) =>
    set((state) => ({
      savedCollectionSlugs: state.savedCollectionSlugs.includes(slug)
        ? state.savedCollectionSlugs.filter((item) => item !== slug)
        : [...state.savedCollectionSlugs, slug],
    })),
  setViewMode: (viewMode) => set({ viewMode }),
  setActivePrompt: (activePrompt) => set({ activePrompt }),
}));
