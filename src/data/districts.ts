// Shared types for tourism content. Data now lives in Lovable Cloud and is
// fetched via `useDistricts()` — see src/hooks/useDistricts.ts.

export type PlaceCategory = "temples" | "waterfalls" | "hills" | "culture" | "hidden gems";

export interface Place {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  tags?: string[];
  category: PlaceCategory | string;
  isHidden: boolean;
  rating: number | null;
  latitude: number | null;
  longitude: number | null;
  districtId: string;
}

export interface District {
  id: string;
  name: string;
  tagline: string;
  cover: string;
  blurb: string;
  latitude: number | null;
  longitude: number | null;
  places: Place[];
}

export const CATEGORY_OPTIONS: { value: string; label: string }[] = [
  { value: "temples", label: "Temples" },
  { value: "waterfalls", label: "Waterfalls" },
  { value: "hills", label: "Hills" },
  { value: "culture", label: "Culture" },
  { value: "hidden gems", label: "Hidden Gems" },
];
