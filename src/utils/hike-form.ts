import type { Difficulty } from "@/types";

// The form keeps every text value as a string; it becomes a number only on save
export type HikeFormValues = {
  name: string;
  mountain: string;
  date: string;
  distance: string;
  difficulty: Difficulty | null;
  hasNotes: boolean;
  notes: string;
};

// The phone's local date as YYYY-MM-DD (toISOString would give the UTC date)
export function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function emptyHikeForm(): HikeFormValues {
  return {
    name: "",
    mountain: "",
    date: today(),
    distance: "",
    difficulty: null,
    hasNotes: false,
    notes: "",
  };
}
