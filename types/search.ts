export interface SearchRecommendation {
  id: string;
  title: string;
  year: number;
  runtime: string;
  language: string;
  contentType: "Movie" | "Series" | "Anime";
  moodMatch: number;
  posterUrl: string;
  tags: string[];
  moods: string[];
  explanation: string;
}

export interface FilterGroup {
  label: string;
  options: string[];
}
