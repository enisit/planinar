import type { HikeData } from "@/data/api";
import type { Difficulty, Hike } from "@/types";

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

export type HikeFormErrors = Partial<Record<keyof HikeFormValues, string>>;

// '11,5' and '11.5' both mean 11.5
export function parseDistance(text: string): number {
  const clean = text.trim().replace(",", ".");
  // Number("") is 0 and Number("1e3") is 1000: accept plain decimals only
  return /^\d+(\.\d+)?$/.test(clean) ? Number(clean) : NaN;
}

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

// The format YYYY-MM-DD and a day that exists (2026-02-30 does not)
export function isRealDate(text: string): boolean {
  if (!DATE_FORMAT.test(text)) return false;
  const [year, month, day] = text.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

// Pure: today's date comes in as a parameter, so the same values always
// give the same errors, e.g. validateHike(values, "2026-12-04")
export function validateHike(
  values: HikeFormValues,
  todayDate: string = today(),
): HikeFormErrors {
  const errors: HikeFormErrors = {};
  const name = values.name.trim();
  const mountain = values.mountain.trim();
  const distance = parseDistance(values.distance);

  if (!name) errors.name = "Enter a name.";
  else if (name.length > 60) errors.name = "Use at most 60 characters.";

  if (!mountain) errors.mountain = "Enter the mountain.";
  else if (mountain.length > 40) errors.mountain = "Use at most 40 characters.";

  if (!DATE_FORMAT.test(values.date))
    errors.date = "Use the format YYYY-MM-DD.";
  else if (!isRealDate(values.date))
    errors.date = "This date does not exist. Check the day and month.";
  else if (values.date > todayDate)
    errors.date = "The date cannot be in the future.";

  if (!values.distance.trim()) errors.distance = "Enter the distance.";
  else if (Number.isNaN(distance) || distance <= 0)
    errors.distance = "Enter a number above 0, for example 11,5.";
  else if (distance > 100) errors.distance = "Enter at most 100 km.";

  if (!values.difficulty) errors.difficulty = "Choose a difficulty.";

  if (values.hasNotes && values.notes.trim().length > 500)
    errors.notes = "Use at most 500 characters.";

  return errors;
}

// From the form's strings to the app's data; call only after validateHike
export function toHikeData(values: HikeFormValues): HikeData {
  const notes = values.notes.trim();
  return {
    name: values.name.trim(),
    mountain: values.mountain.trim(),
    date: values.date,
    distanceKm: parseDistance(values.distance),
    difficulty: values.difficulty!, // checked by validateHike
    notes: values.hasNotes && notes ? notes : undefined,
  };
}

// From a saved hike to the form's strings, for the edit screen
export function toFormValues(hike: Hike): HikeFormValues {
  return {
    name: hike.name,
    mountain: hike.mountain,
    date: hike.date,
    distance: String(hike.distanceKm),
    difficulty: hike.difficulty,
    hasNotes: Boolean(hike.notes),
    notes: hike.notes ?? "",
  };
}
