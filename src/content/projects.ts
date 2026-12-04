import type { Text } from "./categories";

/**
 * Magic Mobileri's own jobs, one entry per Instagram post (@magicmobileri), best first and
 * categories mixed: the first 6 are the home "Recent work". Each post's first photo; the date is
 * the month of the post. `area` only where the post names the place (France, Italy).
 * TODO(client): the navy kitchen is from a series on Kodra e Diellit; name the place if they agree.
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

const W = "/photos/work/";
const ig = (id: string) => `https://www.instagram.com/p/${id}/`;
const france: Text = { sq: "Francë", en: "France" };
const italy: Text = { sq: "Itali", en: "Italy" };

export const projects: Project[] = [
  {
    photos: [W + "kitchen-france-fenix-island.webp"],
    alt: [{ sq: "Kuzhinë me ishull të errët me pllakë gatimi, aspirator inoksi sipër dhe dysheme druri", en: "A kitchen with a dark island holding the hob, a steel hood above and a wooden floor" }],
    category: "kuzhina",
    area: france,
    date: { sq: "Maj 2026", en: "May 2026" },
    href: ig("DYkHwD_jHzw"),
    source: "instagram",
    focus: "42% 50%",
  },
  {
    photos: [W + "bedroom-italy-wardrobe-round-pulls.webp"],
    alt: [{ sq: "Garderobë e bardhë me doreza të rrumbullakëta druri, me krevat tapiceri përpara", en: "A white wardrobe with round wooden pulls and an upholstered bed in front" }],
    category: "dhoma-gjumi",
    area: italy,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: ig("DVo5ok0jUTa"),
    source: "instagram",
  },
  {
    photos: [W + "living-tv-wall-oak-led-frame.webp"],
    alt: [{ sq: "Mur televizori me listela lisi, kornizë me LED të fshehur dhe vitrinë me xham", en: "An oak slatted TV wall with a hidden LED frame and a glass display cabinet" }],
    category: "dhoma-ndenje",
    area: null,
    date: { sq: "Maj 2026", en: "May 2026" },
    href: ig("DYpQTCpjfif"),
    source: "instagram",
  },
  {
    photos: [W + "wardrobe-classic-moulded-gold-handles.webp"],
    alt: [{ sq: "Garderobë e bardhë me korniza klasike dhe doreza të gjata ari", en: "A white wardrobe with classic mouldings and long gold handles" }],
    category: "garderoba",
    area: null,
    date: { sq: "Prill 2026", en: "April 2026" },
    href: ig("DXcofPdjb5D"),
    source: "instagram",
  },
  {
    photos: [W + "kids-room-italy-desk-glass-wardrobe.webp"],
    alt: [{ sq: "Dhomë fëmijësh me tavolinë pune nën rafte të ndriçuara dhe garderobë me dyer xhami", en: "A kids' room with a desk under lit shelves and a glass-door wardrobe" }],
    category: "dhoma-femijesh",
    area: italy,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: ig("DVuLGSrjB9u"),
    source: "instagram",
  },
  {
    photos: [W + "bedroom-white-cloud-mirror-wardrobe.webp"],
    alt: [{ sq: "Dhomë gjumi me garderobë me dyer pasqyrë, ndriçim LED dhe perde të tejdukshme", en: "A bedroom with a mirrored wardrobe, LED lighting and sheer curtains" }],
    category: "dhoma-gjumi",
    area: null,
    date: { sq: "Dhjetor 2025", en: "December 2025" },
    href: ig("DSXm0raDZqZ"),
    source: "instagram",
  },
  {
    photos: [W + "kids-twin-beds-wardrobe-led.webp"],
    alt: [{ sq: "Dy krevate tapiceri për fëmijë, garderobë përgjatë murit dhe ndriçim LED", en: "Two upholstered children's beds, a wardrobe along the wall and LED lighting" }],
    category: "dhoma-femijesh",
    area: null,
    date: { sq: "Nëntor 2026", en: "November 2026" },
    href: ig("DfRvvT_ES_u"),
    source: "instagram",
    focus: "62% 50%",
  },
  {
    photos: [W + "kitchen-black-white-glass-cabinet.webp"],
    alt: [{ sq: "Kuzhinë e bardhë në formë L me mur të zi pas banakut, vitrinë e lartë me xham të errët dhe tavolinë e zezë me karrige", en: "A white L-shaped kitchen with a black splashback, a tall smoked-glass cabinet and a black table with chairs" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Dhjetor 2025", en: "December 2025" },
    href: ig("DR5AEVPDSSh"),
    source: "instagram",
  },
  {
    photos: [W + "wardrobe-white-gold-handles-black-glass.webp"],
    alt: [{ sq: "Garderobë e bardhë me doreza ari dhe një pjesë me xham të zi, pranë dritares", en: "A white wardrobe with gold handles and a black glass section, by a window" }],
    category: "garderoba",
    area: null,
    date: { sq: "Mars 2026", en: "March 2026" },
    href: ig("DWhVLVNDVnm"),
    source: "instagram",
  },
  {
    photos: [W + "living-tv-wall-italy-led-shelves.webp"],
    alt: [{ sq: "Mur televizori i bardhë me LED poshtë dhe rafte druri të ndriçuara anash", en: "A white TV wall with LED lighting underneath and lit wooden shelving at the side" }],
    category: "dhoma-ndenje",
    area: italy,
    date: { sq: "Janar 2025", en: "January 2025" },
    href: ig("DEYMAHptDVa"),
    source: "instagram",
  },
  {
    photos: [W + "kids-loft-bed-stairs-storage.webp"],
    alt: [{ sq: "Krevat i ngritur për fëmijë, me shkallë me sirtarë dhe rafte me LED", en: "A children's loft bed with storage stairs and LED-lit shelves" }],
    category: "dhoma-femijesh",
    area: null,
    date: { sq: "Tetor 2025", en: "October 2025" },
    href: ig("DQNMPvEDZQv"),
    source: "instagram",
  },
  {
    photos: [W + "kitchen-navy-amber-splash.webp"],
    alt: [{ sq: "Kuzhinë blu e errët në formë L me dyer me korniza, mur pas banakut dhe banak në ngjyrë druri të ndriçuar", en: "A dark blue L-shaped kitchen with framed doors and a lit wood-coloured splashback and worktop" }],
    category: "kuzhina",
    area: null,
    date: { sq: "Tetor 2025", en: "October 2025" },
    href: ig("DP7E22-jRDs"),
    source: "instagram",
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
