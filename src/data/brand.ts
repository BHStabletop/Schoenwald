import type { Lang } from "../i18n/ui";

type Copy = Record<Lang, string>;

/** Texte der Seite „Über die Marke“ (Figma 36:174). */
export const brand = {
  metaTitle: { de: "Über die Marke", en: "About the brand" } satisfies Copy,
  metaDescription: {
    de: "SCHÖNWALD – eine Marke der BHS tabletop AG. Platzhaltertext – der finale Text folgt mit dem Design.",
    en: "SCHÖNWALD – a brand of BHS tabletop AG. Placeholder text – final copy will follow with the design.",
  } satisfies Copy,
  hero: { de: "Über die Marke", en: "About the brand" } satisfies Copy,
  heroAlt: {
    de: "Platzhalterbild",
    en: "Placeholder image",
  } satisfies Copy,
  intro: {
    heading: { de: "Headline Platzhalter", en: "Headline placeholder" } satisfies Copy,
    body: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    } satisfies Copy,
  },
  material: {
    heading: { de: "Headline Platzhalter", en: "Headline placeholder" } satisfies Copy,
    body: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    } satisfies Copy,
    slideAlt: {
      de: "Platzhalterbild",
      en: "Placeholder image",
    } satisfies Copy,
    /** Figma zeigt dreimal dasselbe Motiv als Platzhalter-Slides. */
    slides: [
      "/images/marke-material-1.jpg",
      "/images/marke-material-2.jpg",
      "/images/marke-material-3.jpg",
    ],
  },
  mix: {
    heading: { de: "Headline Platzhalter", en: "Headline placeholder" } satisfies Copy,
    body: {
      de: "Platzhaltertext – der finale Text folgt mit dem Design. Hier steht später eine kurze Beschreibung von SCHÖNWALD, ihren Kollektionen und dem, was die Marke auszeichnet.",
      en: "Placeholder text – final copy will follow with the design. This is where a short description of SCHÖNWALD, its collections and what makes the brand special will go.",
    } satisfies Copy,
    alt: {
      de: "Platzhalterbild",
      en: "Placeholder image",
    } satisfies Copy,
    image: "/images/marke-mix-match.jpg",
    cta: { de: "Mehr auf Instagram", en: "More on Instagram" } satisfies Copy,
  },
  video: {
    heading: { de: "Neuheiten Video", en: "New Arrivals Video" } satisfies Copy,
    youtubeId: "" /* PLATZHALTER: YouTube-ID des Schönwald-Videos eintragen */,
    title: { de: "Schönwald Video", en: "Schönwald video" } satisfies Copy,
    consentText: {
      de: "Dieses Video wird von YouTube (Google) bereitgestellt. Es wird erst geladen, wenn Sie in den Cookie-Einstellungen zustimmen. Erst dann werden Daten an YouTube übertragen.",
      en: "This video is provided by YouTube (Google). It will only load once you agree in the cookie settings. Only then is data transferred to YouTube.",
    } satisfies Copy,
    consentCta: { de: "Cookie-Einstellungen öffnen", en: "Open cookie settings" } satisfies Copy,
    privacyLink: { de: "Mehr in der Datenschutzerklärung", en: "More in our privacy policy" } satisfies Copy,
  },
};
