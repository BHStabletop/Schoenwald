import type { Lang } from "../i18n/ui";

type Localized = Record<Lang, string>;

interface Spotlight {
  slug: string;
  name: string;
  kicker: Localized;
  claim: string;
  copy: Record<Lang | "fr" | "es", string>;
  designer?: string;
  material?: "Noble China" | "Duracream";
  photo: { file: string; width: number; height: number; alt: Localized };
}

export const campaign = {
  starts: "2026-12-08T00:00:00+01:00",
  ends: "2027-02-02T00:00:00+01:00",
};

export function currentSpotlight(now: number) {
  return now >= Date.parse(campaign.starts) && now < Date.parse(campaign.ends) ? "launch" : "evergreen";
}

export const spotlights: Record<"launch" | "evergreen", Spotlight> = {
  launch: {
    slug: "livo",
    name: "LIVO",
    kicker: { de: "Neu 2027", en: "New in 2027" },
    claim: "Textures worth holding",
    copy: {
      de: "LIVO ist ein Kaffeekonzept in Weiß und Taupe, das wie von Hand geschnitzt wirkt. Drei Formen und zwei Reliefs begleiten den Gast vom Frühstück bis zum Espresso. Dazwischen serviert die große Bowl auch kleine Speisen.",
      en: "LIVO is a coffee concept in white and taupe that looks hand-carved. Three shapes and two textured patterns accompany the guest from breakfast to espresso. In between, the large bowl also serves small dishes.",
      fr: "Concept café en blanc et taupe, LIVO semble sculpté à la main. Trois formes et deux reliefs accompagnent le convive du petit-déjeuner à l’espresso. Entre-temps, le grand bol sert aussi de petits plats.",
      es: "Concepto de café en blanco y taupe, LIVO parece tallado a mano. Tres formas y dos relieves acompañan al comensal del desayuno al espresso. Entre medias, el bol grande sirve también pequeños platos.",
    },
    photo: {
      file: "livo-cafe.webp", width: 1245, height: 1452,
      alt: { de: "Ein Gast sitzt vor einem Café. Auf dem Tisch steht sein Kaffee in einem hohen weißen LIVO-Becher mit Relief.", en: "A guest sits outside a café with his coffee in a tall, textured white LIVO cup." },
    },
  },
  evergreen: {
    slug: "shiro",
    name: "SHIRO",
    kicker: { de: "Signature Collection", en: "Signature Collection" },
    claim: "Made to be noticed",
    designer: "Stefan Diez & Andrea Lenardin",
    copy: {
      de: "SHIRO gibt der Coupform eine neue Silhouette: Ein markanter Rand rahmt jedes Gericht mit selbstbewusster Präzision. Glatt oder strukturiert verleiht die Oberfläche jedem Gedeck seinen eigenen Ausdruck.",
      en: "SHIRO gives the coupe shape a new silhouette: a pronounced edge frames every dish with confident precision. Smooth or textured, its surface lends each place setting its own expression.",
      fr: "SHIRO donne à la forme coupe une nouvelle silhouette : un bord marqué encadre chaque plat avec assurance. Lisse ou structurée, sa surface confère à chaque couvert sa propre expression.",
      es: "SHIRO da a la forma coupe una nueva silueta: un borde marcado enmarca cada plato con precisión segura. Lisa o texturizada, su superficie otorga a cada cubierto una expresión propia.",
    },
    photo: {
      file: "shiro.webp", width: 770, height: 900,
      alt: { de: "Ein weißer SHIRO-Teller mit Muscheln und Kräutern auf einem gedeckten Tisch.", en: "Mussels and herbs on a white SHIRO plate at a set table." },
    },
  },
};
