import type { Locale } from "../i18n/config";

export const workshopLocations = ["ericeira", "santa-cruz"] as const;

export type WorkshopLocation = (typeof workshopLocations)[number];

export interface LocationInfo {
  label: string;
  color: "pink" | "yellow" | "green" | "orange" | "blue";
  /** "in <location>" in each language (Portuguese uses "na" or "em" depending on the place). */
  in: Record<Locale, string>;
}

// Add a new location here (and in nothing else) to get a new tag on workshop cards.
export const locationInfo: Record<WorkshopLocation, LocationInfo> = {
  ericeira: {
    label: "Ericeira",
    color: "blue",
    in: { en: "in Ericeira", fr: "à Ericeira", pt: "na Ericeira" },
  },
  "santa-cruz": {
    label: "Santa Cruz",
    color: "orange",
    in: { en: "in Santa Cruz", fr: "à Santa Cruz", pt: "em Santa Cruz" },
  },
};
