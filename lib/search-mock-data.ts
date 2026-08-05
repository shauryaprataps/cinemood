import type { CineCollection } from "@/types/app";
import type { FilterGroup, SearchRecommendation } from "@/types/search";
import { collections } from "@/lib/mock-data";

const recommendationsSeed = [
  ["Chef", 2014, "114 min", "English", "Movie", 98, ["Comfort", "Food Friendly", "Warm", "Easy Watch"]],
  ["The Intern", 2015, "121 min", "English", "Movie", 96, ["Comfort", "Funny", "Relaxed", "Feel Good"]],
  ["Paddington 2", 2017, "103 min", "English", "Movie", 95, ["Comfort", "Family", "Kind", "Easy Watch"]],
  ["Little Miss Sunshine", 2006, "101 min", "English", "Movie", 94, ["Funny", "Heartfelt", "Family", "Warm"]],
  ["About Time", 2013, "123 min", "English", "Movie", 93, ["Romantic", "Comfort", "Emotional", "Warm"]],
  ["Knives Out", 2019, "130 min", "English", "Movie", 91, ["Funny", "Clever", "Stylish", "Easy Watch"]],
  ["The Secret Life of Walter Mitty", 2013, "114 min", "English", "Movie", 92, ["Beautiful", "Hopeful", "Comfort", "Adventure"]],
  ["The Martian", 2015, "144 min", "English", "Movie", 90, ["Funny", "Smart", "Optimistic", "Clear"]],
  ["Interstellar", 2014, "169 min", "English", "Movie", 86, ["Emotional", "Beautiful", "Mind Bending", "Epic"]],
  ["The Grand Budapest Hotel", 2014, "99 min", "English", "Movie", 94, ["Beautiful", "Funny", "Stylish", "Easy Watch"]],
  ["Ratatouille", 2007, "111 min", "English", "Anime", 97, ["Food Friendly", "Comfort", "Beautiful", "Family"]],
  ["Julie & Julia", 2009, "123 min", "English", "Movie", 89, ["Food Friendly", "Comfort", "Relaxed", "Warm"]],
  ["The Lunchbox", 2013, "104 min", "Hindi", "Movie", 92, ["Food Friendly", "Romantic", "Gentle", "Emotional"]],
  ["Barfi!", 2012, "151 min", "Hindi", "Movie", 88, ["Romantic", "Comfort", "Emotional", "Beautiful"]],
  ["96", 2018, "158 min", "Tamil", "Movie", 87, ["Romantic", "Emotional", "Gentle", "Nostalgic"]],
  ["Jersey", 2019, "160 min", "Telugu", "Movie", 84, ["Emotional", "Inspiring", "Warm", "Family"]],
  ["Our Little Sister", 2015, "128 min", "Japanese", "Movie", 91, ["Comfort", "Gentle", "Beautiful", "Easy Watch"]],
  ["Reply 1988", 2015, "20 episodes", "Korean", "Series", 93, ["Comfort", "Family", "Funny", "Warm"]],
  ["Midnight Diner", 2009, "30 episodes", "Japanese", "Series", 95, ["Food Friendly", "Comfort", "Late Night", "Gentle"]],
  ["Amelie", 2001, "122 min", "French", "Movie", 90, ["Romantic", "Beautiful", "Whimsical", "Comfort"]],
  ["Sing Street", 2016, "106 min", "English", "Movie", 92, ["Feel Good", "Romantic", "Music", "Warm"]],
  ["The Hundred-Foot Journey", 2014, "122 min", "English", "Movie", 91, ["Food Friendly", "Comfort", "Family", "Warm"]],
  ["Kiki's Delivery Service", 1989, "103 min", "Japanese", "Anime", 94, ["Comfort", "Gentle", "Beautiful", "Easy Watch"]],
  ["Modern Family", 2009, "11 seasons", "English", "Series", 89, ["Funny", "Family", "Easy Watch", "Comfort"]],
] as const;

export const searchRecommendations: SearchRecommendation[] = recommendationsSeed.map(
  ([title, year, runtime, language, contentType, moodMatch, tags], index) => ({
    id: `sr-${index + 1}`,
    title,
    year,
    runtime,
    language,
    contentType,
    moodMatch,
    posterUrl: `https://picsum.photos/seed/cinemood-search-${index + 1}/460/690`,
    tags: [...tags],
    moods: [...tags],
    explanation:
      index % 3 === 0
        ? "Perfect because its relaxed pacing and warm storytelling make it ideal while eating dinner."
        : index % 3 === 1
          ? "A strong fit because it stays engaging without demanding too much attention from the room."
          : "Recommended for its comforting tone, clean emotional arc, and low-friction watchability.",
  }),
);

export const searchSuggestions = [
  "🍕 While eating",
  "🌧 Rainy evening",
  "💔 Breakup",
  "☕ Coffee",
  "🌙 Late Night",
  "😂 Feel Good",
];

export const recentSearchChips = [
  "I'm eating dinner",
  "Rainy Sunday",
  "I want to cry",
  "Mind bending but not confusing",
  "Movie for family",
];

export const filterGroups: FilterGroup[] = [
  {
    label: "Language",
    options: ["English", "Hindi", "Tamil", "Telugu", "Korean", "Japanese", "Spanish"],
  },
  {
    label: "Content Type",
    options: ["Movie", "Series", "Anime"],
  },
  {
    label: "Runtime",
    options: ["<90 min", "90-120 min", "120+"],
  },
  {
    label: "Mood",
    options: ["Comfort", "Funny", "Emotional", "Mind Bending", "Romantic", "Dark"],
  },
];

export const emptyStateCollections: CineCollection[] = collections.slice(0, 4);

export const emptyStateMoods = ["Comfort", "Late Night", "Rainy", "Food Friendly", "Romantic", "Mind Bending"];
