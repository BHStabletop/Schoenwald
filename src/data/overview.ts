import type { Lang } from "../i18n/ui";

/** Seitentexte der Kollektionen-Übersicht (/kollektionen). */
export const overview = {
  title: { de: "Kollektionen", en: "Collections" } satisfies Record<Lang, string>,
  heroImage: "/images/kollektionen-hero.jpg",
  heading: { de: "Headline Platzhalter", en: "Headline placeholder" } satisfies Record<Lang, string>,
  body: {
    de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
    en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
  } satisfies Record<Lang, string>,
  openCollection: { de: "Kollektion ansehen:", en: "View collection:" } satisfies Record<Lang, string>,
  /** Querformat-Motive 1030×454, je Kollektion-Slug */
  images: {
    "kollektion-1": "/images/overview-kollektion-1.jpg",
    "kollektion-2": "/images/overview-kollektion-2.jpg",
    "kollektion-3": "/images/overview-kollektion-3.jpg",
    "kollektion-4": "/images/overview-kollektion-4.jpg",
  } as Record<string, string>,
};
