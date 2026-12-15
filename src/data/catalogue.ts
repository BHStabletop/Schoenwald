import type { Lang } from "../i18n/ui";

type Copy = Record<Lang, string>;
const copy = (de: string, en: string): Copy => ({ de, en });

const bhsRangePaths: Partial<Record<string, Copy>> = {
  "shiro-glaze": copy("shiro-gesamt", "shiro-total"),
  // These catalogue launches have no dedicated BHS product page yet.
  coco: copy("", ""),
  livo: copy("", ""),
};

export function getBhsRangeUrl(lang: Lang, slug = ""): string {
  const isDecor = focusDecors.some(decor => decor.slug === slug);
  const path = bhsRangePaths[slug]?.[lang] ?? (isDecor ? (lang === "de" ? "dekore/" : "decors/") + slug : slug);
  const locale = lang === "de" ? "de-de" : "en-en";
  return `https://www.bhs-tabletop.com/${locale}/schoenwald/${path ? path + "/" : ""}`;
}

export const sections = [
  { id: "premium", label: copy("Premium", "Premium") },
  { id: "elegant", label: copy("Elegant", "Elegant") },
  { id: "classic", label: copy("Classic", "Classic") },
  { id: "contemporary", label: copy("Contemporary", "Contemporary") },
  { id: "decor", label: copy("Dekore", "Decors") },
] as const;

export const designers = [
  { id: "claudia-schoemig", name: "Claudia Schoemig", portraits: ["claudia-schoemig"],
    text: copy("Claudia Schoemig gibt KUMO zwei Arten von Rundung. Eine Schale steigt in einem weichen Schwung an, eine andere schließt mit einer klaren Rundung ab. Beides lässt Raum für die Handschrift der Küche.",
    "Claudia Schoemig explores two kinds of curve in KUMO. One bowl rises in a gentle sweep, another ends in a more definite arc. Both leave the chef room to compose.") },
  { id: "carsten-gollnick", name: "Carsten Gollnick", portraits: ["carsten-gollnick"],
    text: copy("Bei ALLURE bricht Carsten Gollnick die Fahne des Tellers in einzelne Facetten. Für WELLCOME löst er die Kontur aus dem Kreis. Bei COFFEE TASTING beginnt der Entwurf mit dem Getränk und der Frage, wie viel Platz es in der Tasse braucht.",
    "For ALLURE, Carsten Gollnick divides the rim of a plate into facets. In WELLCOME, he draws its outline away from the circle. COFFEE TASTING starts with the drink itself and the space it needs in the cup.") },
  { id: "christian-haas", name: "Christian Haas", portraits: ["christian-haas"],
    text: copy("Christian Haas legt um die Teller von DELIGHT eine sanft geschwungene Fahne. Wie fein das Noble China ist, spürt man, wenn man den Teller in die Hand nimmt. Bei DELIGHT VIBES kommen schmale Relieflinien hinzu.",
    "Christian Haas gives DELIGHT plates a gently sweeping rim. Pick one up and the fineness of the Noble China becomes tangible. DELIGHT VIBES adds fine ridges to selected pieces.") },
  { id: "lenardin-diez", name: "Andrea Lenardin & Stefan Diez", portraits: ["andrea-lenardin", "stefan-diez"],
    text: copy("Andrea Lenardin und Stefan Diez haben für SHIRO den Rand eines Couptellers neu gezeichnet. Eine ausgeprägte Kante fasst das Gericht ein. Auf den glatten Flächen tritt diese Linie besonders deutlich hervor.",
    "Andrea Lenardin and Stefan Diez redrew the edge of a coupe plate for SHIRO. A pronounced contour frames the food. It is particularly clear to see on the smooth pieces.") },
  { id: "ellen-harbo", name: "Ellen Harbo", portraits: ["ellen-harbo"],
    text: copy("Ellen Harbo setzt mit MOMENTS eine feine Zeichnung auf die vertrauten Formen der FORM 98. Mal folgt die Linie dem Tellerrand, mal setzt ein anderes Stück einen spielerischen Akzent. Erst beim Eindecken entsteht das Muster des ganzen Tisches.",
    "With MOMENTS, Ellen Harbo draws on the familiar shapes of FORM 98. A fine line follows the rim of one plate while another piece introduces a playful accent. The pattern of the whole table emerges as it is laid.") },
  { id: "hermann-gretsch", name: "Dr. Hermann Gretsch", portraits: ["hermann-gretsch"],
    text: copy("1936 entwarf Hermann Gretsch die FORM 98 als durchgängiges Hotelgeschirr. Tasse, Kanne und Teller sind aufeinander bezogen. Wer heute verschiedene Teile nebeneinanderstellt, erkennt die Verwandtschaft an ihren klaren Konturen.",
    "In 1936 Hermann Gretsch designed FORM 98 as a coordinated set of hotel tableware. Cup, pot and plate were conceived together. Place them side by side today and their clean outlines still show the family resemblance.") },
];

interface Entry {
  slug: string;
  name: string;
  section: typeof sections[number]["id"];
  lead: Copy;
  story: Copy;
  designer?: string;
  award?: { name: string; story: Copy; article: Copy };
}

export const catalogue: Entry[] = [
  { slug: "kumo", name: "KUMO", section: "premium", designer: "claudia-schoemig",
    award: {
      name: "German Design Award 2027",
      story: copy("Die Jury zeichnete KUMO in der Kategorie „Excellent Product Design – Tabletop“ als „Winner“ aus. Die weichen, an Wolken erinnernden Konturen entstanden, als Claudia Schoemig in ihrem Berliner Atelier mit dem Gießen von Porzellan experimentierte.",
        "The jury named KUMO a Winner in the Excellent Product Design, Tabletop category. The soft, cloud-like contours took shape as Claudia Schoemig experimented with slip casting in her Berlin studio."),
      article: copy("https://www.bhs-tabletop.com/de-de/blog/artikel/kumo-ist-winner-beim-german-design-award-2027/",
        "https://www.bhs-tabletop.com/en-en/blog/post/kumo-named-winner-at-the-german-design-award-2027/"),
    },
    lead: copy("Sanfte Rundungen in feinem Noble China.", "Soft curves in fine Noble China."),
    story: copy("Die Schalen lassen dem Anrichten viel Freiheit. Rundungen fangen eine Sauce auf, die helle Fläche gibt einer einzelnen Zutat Raum. KUMO VELVET ergänzt den Glanz des Porzellans um mattierte Flächen.", "The bowls leave room to compose a dish. Curved sides gather a sauce while a pale surface gives a single ingredient space. KUMO VELVET introduces a matt finish alongside the sheen of the porcelain.") },
  { slug: "delight", name: "DELIGHT", section: "premium", designer: "christian-haas",
    lead: copy("Eine sanft geschwungene Fahne rahmt den Gang.", "A gently curved rim frames each course."),
    story: copy("Vom Spiegel steigt der Teller in einer weichen Linie zum Rand an. Auf dem gedeckten Tisch bleibt rings um das Gericht ein ruhiger Streifen Weiß. Das feine Noble China liegt leicht in der Hand.", "The plate rises in a soft line from the well to the rim. At the table, a quiet band of white surrounds each dish. The fine Noble China feels light in the hand.") },
  { slug: "delight-vibes", name: "DELIGHT VIBES", section: "premium", designer: "christian-haas",
    lead: copy("Relieflinien bringen Bewegung ins Weiß.", "Fine ridges give white porcelain a rhythm."),
    story: copy("Auf ausgewählten Stücken von DELIGHT zeichnet sich ein feines Relief ab. Im Seitenlicht wird jede Linie sichtbar. Im Wechsel mit den glatten Tellern der Kollektion lässt sich die Textur von Gang zu Gang variieren.", "Selected DELIGHT pieces carry a fine relief. Light from the side picks out each line. Alternate them with smooth plates from the collection to change the texture from one course to the next.") },
  { slug: "create", name: "CREATE", section: "premium",
    lead: copy("Traditionelles Relief auf einer klaren Coupform.", "Traditional relief on a clean coupe shape."),
    story: copy("Beim Servieren einer Tasse Tee fällt das Licht über das Relief. Die klare Silhouette der Coupform hält die Tischlandschaft ruhig, auch wenn auf der Oberfläche viele Details zusammenkommen.", "As tea is poured, light moves across the relief. The clean coupe silhouette gives the setting a sense of calm even where the surface is rich in detail.") },
  { slug: "allure", name: "ALLURE", section: "premium", designer: "carsten-gollnick",
    lead: copy("Facetten im warmen Weiß von BoneWhite.", "Faceted edges in warm BoneWhite."),
    story: copy("Die Fahne ist in schmale Flächen gegliedert. Wenn der Service den Teller dreht, wandert das Licht von einer Facette zur nächsten. Der Spiegel in der Mitte bleibt ruhig.", "The rim is divided into narrow planes. As the plate turns in the server’s hand, light travels from one facet to the next. The well at its centre stays still.") },
  { slug: "grace", name: "GRACE", section: "elegant",
    lead: copy("Feinwandiges Porzellan mit großzügigem Spiegel.", "Fine porcelain with a generous well."),
    story: copy("Eine angedeutete Fahne fasst die weite Fläche ein. Mit den passenden Schalen lässt sich ein Gang über mehrere Gefäße verteilen, die dieselbe fließende Kontur aufnehmen.", "A subtle rim encloses the broad well. Matching bowls let a course unfold across several pieces, each taking up the same flowing contour.") },
  { slug: "canvas", name: "CANVAS", section: "elegant",
    lead: copy("Breite Fahnen, stille Coupteller und frei geformte Bowls.", "Wide rims, quiet coupes and free-form bowls."),
    story: copy("Auf einem Teller mit breiter Fahne wirkt eine kleine Komposition fast wie gerahmt. Daneben bringt eine frei geformte Bowl eine andere Linie ins Gedeck. CANVAS gibt beiden am selben Tisch Platz.", "A wide rim can frame a small arrangement like a picture. Alongside it, a free-form bowl introduces a different line. CANVAS makes space for both at one table.") },
  { slug: "fine-dining", name: "FINE DINING", section: "classic",
    lead: copy("Runde und eckige Formen für Restaurant, Bankett und Buffet.", "Round and square pieces for the restaurant, banquet and buffet."),
    story: copy("Vom einzelnen Gedeck bis zur langen Buffetfolge lassen sich die Formen unterschiedlich arrangieren. Neben den klassischen Tellern geben markante Einzelstücke der Präsentation einen eigenen Rhythmus.", "The shapes can be arranged for an individual cover or a long buffet. Alongside classic plates, distinctive serving pieces vary the rhythm of the presentation.") },
  { slug: "form-98", name: "FORM 98", section: "classic", designer: "hermann-gretsch",
    lead: copy("Hermann Gretschs Hotelporzellan von 1936.", "Hotel porcelain designed by Hermann Gretsch in 1936."),
    story: copy("Eine Tasse Tee, eine Kanne, ein kleiner Teller mit Gebäck. Schon in diesem Gedeck ist Gretschs Idee zu sehen. Jedes Stück hat seine eigene Aufgabe und gehört durch seine klare Linienführung zu den anderen.", "A cup of tea, a pot and a small plate of pastries are enough to see Gretsch’s idea at work. Each piece serves a purpose and belongs with the others through the clarity of its lines.") },
  { slug: "shiro", name: "SHIRO", section: "contemporary", designer: "lenardin-diez",
    lead: copy("Eine markante Kante gibt dem Coupteller Kontur.", "A distinct edge gives the coupe plate its profile."),
    story: copy("Auf der glatten Variante folgt der Blick der Silhouette bis zum Rand. Stücke mit Struktur setzen dazu einen fühlbaren Akzent. Beide Oberflächen lassen sich in einem Gedeck zusammenbringen.", "On the smooth version, the eye follows the silhouette all the way to its edge. Textured pieces introduce a tactile accent. Both finishes can share a place setting.") },
  { slug: "shiro-glaze", name: "SHIRO GLAZE", section: "contemporary", designer: "lenardin-diez",
    lead: copy("Steam und Frost bringen zartes Grau und Blau auf den Tisch.", "Steam and Frost bring soft greys and blues to the table."),
    story: copy("Auf den Formen von SHIRO nehmen die Glasuren das Licht unterschiedlich auf. Zum zurückhaltenden Grau und Blau treten die Farben frischer Kräuter oder gerösteter Zutaten besonders deutlich hervor.", "Light catches the glazes differently across the SHIRO shapes. Against muted greys and blues, fresh herbs and roasted ingredients show their colours clearly.") },
  { slug: "companion", name: "COMPANION", section: "contemporary",
    lead: copy("Petrolblaue Glasur auf den glatten Formen von SHIRO.", "Petrol-blue glaze over the smooth shapes of SHIRO."),
    story: copy("Schon ein einzelner Teller setzt Farbe ins Gedeck. Das tiefe Petrol gibt hellen Zutaten und warmen Rösttönen einen kräftigen Hintergrund, während die vertraute SHIRO-Kontur sichtbar bleibt.", "Even a single plate brings colour to the setting. The deep petrol glaze gives pale ingredients and warm roasted tones a rich background, while the familiar SHIRO outline remains visible.") },
  { slug: "unlimited", name: "UNLIMITED", section: "contemporary",
    lead: copy("Runde, eckige und ovale Coupformen.", "Round, square and oval coupe shapes."),
    story: copy("Beim Anrichten steht die Fläche bis zum Rand zur Verfügung. Ein länglicher Teller führt den Blick entlang der Zutaten, auf einem runden lässt sich dasselbe Gericht um seine Mitte aufbauen.", "The plating surface extends right to the edge. A long plate leads the eye along a line of ingredients. A round one lets the same dish build around a centre.") },
  { slug: "wellcome", name: "WELLCOME", section: "contemporary", designer: "carsten-gollnick",
    lead: copy("Weiche Konturen im Cremeton von Duracream.", "Soft outlines in the cream tone of Duracream."),
    story: copy("Die Teller lösen sich aus der klassischen Kreisform. Ihre fließenden Linien lassen ein locker gedecktes Ensemble entstehen. Der warme Cremeton verbindet die einzelnen Stücke.", "The plates move away from the traditional circle. Flowing lines give a loosely arranged setting its character, while the warm cream colour brings the pieces together.") },
  { slug: "coffee-tasting", name: "COFFEE TASTING", section: "contemporary", designer: "carsten-gollnick",
    lead: copy("Tassen, deren Form und Volumen dem Kaffee folgen.", "Cups whose shapes and volumes follow the coffee."),
    story: copy("Ein Espresso braucht einen anderen Raum als eine größere Kaffeespezialität. COFFEE TASTING gibt den Getränken eigene Proportionen. Ein feines Relief ist an den Fingerspitzen zu spüren.", "An espresso calls for a different space from a longer coffee. COFFEE TASTING gives each drink its own proportions. A fine relief can be felt beneath the fingertips.") },
  { slug: "livo", name: "LIVO", section: "contemporary",
    lead: copy("Drei Formen und zwei Reliefs in Weiß und Taupe.", "Three shapes and two reliefs in white and taupe."),
    story: copy("Die Oberflächen wirken wie geschnitzt. Morgens steht eine große Bowl neben der Kaffeetasse, später nimmt sie ein kleines Gericht auf. Der Espresso greift dieselbe Struktur im kleinen Format auf.", "The surfaces have a carved appearance. A large bowl sits beside the morning coffee and later holds a small dish. The espresso cup picks up the same texture on a smaller scale.") },
  { slug: "moments", name: "MOMENTS", section: "decor", designer: "ellen-harbo",
    lead: copy("Ellen Harbos Dekor auf der FORM 98.", "Ellen Harbo’s decor on FORM 98."),
    story: copy("Eine feine Linie fährt den Rand nach. Auf dem nächsten Stück verändert sich die Zeichnung. Legt man die Teller und Schalen nebeneinander, entsteht aus den Akzenten ein eigenes Gedeck.", "A fine line traces the rim. On the next piece the drawing changes. Place the plates and bowls side by side and the accents form a setting of their own.") },
];

export const focusDecors: Pick<Entry, "slug" | "name" | "lead">[] = [
  { slug: "coco", name: "COCO", lead: copy("Feine Metalliclinien auf DELIGHT und CREATE.", "Fine metallic lines on DELIGHT and CREATE.") },
  { slug: "nature-infused", name: "NATURE INFUSED", lead: copy("Warme Erdtöne und feine Verästelungen.", "Warm earth tones and delicate branches.") },
  { slug: "floral-charm", name: "FLORAL CHARM", lead: copy("Grüne Blattranken zeichnen den Tellerrand nach.", "Green botanical motifs trace the rim.") },
  ...catalogue.filter(item => item.section === "decor"),
  { slug: "komodo", name: "KOMODO", lead: copy("Dunkle, vulkanische Erdtöne.", "Deep tones inspired by volcanic earth.") },
  { slug: "maritime", name: "MARITIME", lead: copy("Blaue und rote Motive aus der Welt des Meeres.", "Blue and red motifs drawn from the sea.") },
  { slug: "shabby-chic", name: "SHABBY CHIC", lead: copy("Vintage-Oberflächen in Graublau und Steintönen.", "Vintage finishes in grey-blue and stone tones.") },
  { slug: "slate", name: "SLATE", lead: copy("Dunkle Schieferoptik mit feiner Struktur.", "A dark, finely textured slate effect.") },
  { slug: "mer", name: "MER", lead: copy("Tiefes Blau mit goldfarbenen Akzenten.", "Deep blue touched with gold.") },
];
