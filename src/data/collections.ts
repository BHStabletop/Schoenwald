import type { Lang } from "../i18n/ui";

/**
 * PLATZHALTER: vier Beispiel-Kollektionen für SCHÖNWALD, bis Design und Inhalte vorliegen. Reihenfolge = Reihenfolge in Navigation, Slider und Übersicht.
 * Bilder liegen in /public/images. Serien je Kollektion stehen in `groups`.
 *
 * Bildpfade: Serien `/images/<kollektion>/<serie-kebab>.jpg`, Hero/Teaser `/images/<kollektion>-hero|teaser.jpg`,
 * „On stage“ `/images/<kollektion>-stage-<n>.jpg`.
 */
export interface Series {
  name: string;
  image: string;
  /** Nur bei `feature-*`-Layouts: das große Hochformat-Bild (460×678) */
  feature?: boolean;
}

/**
 * - `grid`: 220×250-Kacheln, 3 Spalten, Gruppenname als vertikale Überschrift (Stoneware)
 * - `feature-left` / `feature-right`: ein großes Hochformat (460×678) plus zwei gestapelte 380×282-Bilder
 * - `banner`: ein Querformat über die volle Inhaltsbreite (940×282)
 */
export type GroupLayout = "grid" | "feature-left" | "feature-right" | "banner";

export interface SeriesGroup {
  /** Gruppenname, z. B. "Essentials" (wird als vertikale Überschrift gesetzt); ohne Namen keine Überschrift */
  name?: string;
  layout: GroupLayout;
  series: Series[];
}

export interface Collection {
  slug: string;
  name: string;
  /** Englische Headline unter dem Hero, z. B. "Stone meets soul" */
  headline: string;
  intro: Record<Lang, string>;
  hero: string;
  teaser: string;
  groups: SeriesGroup[];
  /** Bilder des „On stage“-Sliders (1030×454) */
  stage: string[];
}

const kebab = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const series = (slug: string, names: string[], feature?: string): Series[] =>
  names.map((name) => ({
    name,
    image: `/images/${slug}/${kebab(name)}.jpg`,
    ...(name === feature ? { feature: true } : {}),
  }));

const stage = (slug: string, count = 3) =>
  Array.from({ length: count }, (_, i) => `/images/${slug}-stage-${i + 1}.jpg`);

export const collections: Collection[] = [
  {
    slug: "kollektion-1",
    name: "Kollektion 1",
    headline: "Headline placeholder",
    intro: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    },
    hero: "/images/kollektion-1-hero.jpg",
    teaser: "/images/kollektion-1-teaser.jpg",
    groups: [
      { name: "Gruppe A", layout: "grid", series: series("kollektion-1", ["SERIE 1", "SERIE 2", "SERIE 3"]) },
      { name: "Gruppe B", layout: "grid", series: series("kollektion-1", ["SERIE 4", "SERIE 5", "SERIE 6"]) },
    ],
    stage: stage("kollektion-1", 3),
  },
  {
    slug: "kollektion-2",
    name: "Kollektion 2",
    headline: "Headline placeholder",
    intro: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    },
    hero: "/images/kollektion-2-hero.jpg",
    teaser: "/images/kollektion-2-teaser.jpg",
    groups: [
      { layout: "feature-right", series: series("kollektion-2", ["SERIE 1", "SERIE 2", "SERIE 3"], "SERIE 3") },
      { layout: "banner", series: series("kollektion-2", ["SERIE 4"]) },
    ],
    stage: stage("kollektion-2", 3),
  },
  {
    slug: "kollektion-3",
    name: "Kollektion 3",
    headline: "Headline placeholder",
    intro: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    },
    hero: "/images/kollektion-3-hero.jpg",
    teaser: "/images/kollektion-3-teaser.jpg",
    groups: [
      { layout: "feature-left", series: series("kollektion-3", ["SERIE 1", "SERIE 2", "SERIE 3"], "SERIE 1") },
      { layout: "banner", series: series("kollektion-3", ["SERIE 4"]) },
    ],
    stage: stage("kollektion-3", 3),
  },
  {
    slug: "kollektion-4",
    name: "Kollektion 4",
    headline: "Headline placeholder",
    intro: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    },
    hero: "/images/kollektion-4-hero.jpg",
    teaser: "/images/kollektion-4-teaser.jpg",
    groups: [
      { layout: "feature-left", series: series("kollektion-4", ["SERIE 1", "SERIE 2", "SERIE 3"], "SERIE 1") },
      { layout: "feature-right", series: series("kollektion-4", ["SERIE 4", "SERIE 5", "SERIE 6"], "SERIE 6") },
    ],
    stage: stage("kollektion-4", 3),
  },
];

export function getCollection(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
