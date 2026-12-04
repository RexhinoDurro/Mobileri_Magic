import type { Text } from "./categories";

/**
 * Materials, finishes and hardware Magic Mobileri names itself (Instagram bio "Fenix • HPL • Blum"
 * and post captions). Shown on the How-we-work page. No properties beyond what they wrote.
 */
export type Material = { name: Text; text: Text; photo?: string; categories?: string[] };

export const materials: Material[] = [
  {
    name: { sq: "FENIX", en: "FENIX" },
    text: { sq: "Fronte që nuk lënë gjurmë gishtash dhe rezistojnë ndaj gërvishtjeve.", en: "Fronts that resist fingerprints and scratches." },
  },
  {
    name: { sq: "HPL", en: "HPL" },
    text: { sq: "Banak kuzhine shumë i qëndrueshëm.", en: "A very hard-wearing kitchen worktop." },
    categories: ["kuzhina"],
  },
  {
    name: { sq: "Aksesorë BLUM", en: "BLUM hardware" },
    text: { sq: "Mekanizmat e dyerve dhe të sirtarëve.", en: "The fittings for doors and drawers." },
  },
  {
    name: { sq: "Mbyllje e butë", en: "Soft-close" },
    text: { sq: "Dyer dhe sirtarë që mbyllen butë.", en: "Doors and drawers that close softly." },
  },
  {
    name: { sq: "MDF e lyer", en: "Painted MDF" },
    text: { sq: "Për dyer të sheshta ose me korniza klasike, në ngjyrën që zgjidhni.", en: "For flat or classic moulded doors, in the colour you choose." },
  },
  {
    name: { sq: "Panel multistrat", en: "Multiplex panels" },
    text: { sq: "Strukturë e mobiljes me panel multistrat.", en: "Furniture carcasses built from multiplex panels." },
  },
  {
    name: { sq: "LED e fshehur", en: "Hidden LED" },
    text: { sq: "Ndriçim brenda raftesh, garderobash dhe rreth mureve të televizorit.", en: "Lighting inside shelves and wardrobes and around TV walls." },
  },
];

export function materialsFor(category?: string) {
  return materials.filter((m) => !category || !m.categories || m.categories.includes(category));
}
