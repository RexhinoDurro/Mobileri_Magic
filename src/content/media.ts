import type { Text } from "./categories";

/**
 * Photos that are not category or project photos: Magic Mobileri's own (Google Maps uploads and
 * Instagram @magicmobileri, see /home/claude/mobileri/magic/photos/MANIFEST.md). Alt text says only
 * what is visible.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening: "split", with the sharpest landscape room photo (1440x1216, 4:3 frame). */
export const hero = {
  photo: {
    src: "/photos/work/kitchen-navy-amber-splash.webp",
    alt: { sq: "Kuzhinë blu e errët në formë L me dyer me korniza, mur pas banakut dhe banak në ngjyrë druri të ndriçuar", en: "A dark blue L-shaped kitchen with framed doors and a lit wood-coloured splashback and worktop" },
    focus: "50% 58%",
  } as Photo,
  category: "kuzhina" as string | null,
  /** Not used ("split"); kept as three own upright photos in case the variant changes. */
  portraits: [
    { src: "/photos/work/kitchen-grey-green-island-oak.webp", alt: { sq: "Kuzhinë gri-jeshile me ishull me brinjë dhe dollapë të sipërm në ngjyrë lisi", en: "A grey-green kitchen with a ribbed island and oak-look upper cabinets" } },
    { src: "/photos/work/wardrobe-sage-oak-handles.webp", alt: { sq: "Garderobë gri-jeshile me doreza të gjata druri", en: "A sage-grey wardrobe with long wooden handles" } },
    { src: "/photos/work/living-tv-wall-oak-led-frame.webp", alt: { sq: "Mur televizori me listela lisi dhe LED të fshehur", en: "An oak slatted TV wall with hidden LED lighting" } },
  ] as Photo[],
};

/**
 * The shop. Two different shop fronts appear in the Maps photos, both with the "Magic Mobileri"
 * door sign. TODO(client): which one is the shop on Rruga Fehim Ibrahimi today?
 */
const frontDark: Photo = {
  src: "/photos/shop/storefront-showroom-window.webp",
  alt: { sq: "Fasada gri e errët e dyqanit, me derë bordo me tabelë dhe vitrinë xhami me një mobilje të bardhë brenda", en: "The dark grey shop front, with a burgundy door carrying the sign and a glass window with a white cabinet inside" },
};
export const shop = {
  front: frontDark,
  showroom: [
    { src: "/photos/shop/storefront-street.webp", alt: { sq: "Dyqani nga rruga: fasadë gri e errët me vitrina me foto punimesh", en: "The shop from the street: a dark grey front with windows showing photos of their work" } },
    frontDark,
    { src: "/photos/shop/storefront-door-and-window.webp", alt: { sq: "Derë bordo me tabelën \"Magic Mobileri\" dhe listën e punimeve me porosi, pranë një dritareje me foto punimesh", en: "A burgundy door with the \"Magic Mobileri\" sign and the list of made-to-order work, beside a window with photos of their work" }, focus: "60% 50%" },
  ] as Photo[],
  workshop: [] as Photo[],
};

/** How-we-work steps: no matching photos (no measuring, render or workshop shots without faces). */
export const processPhotos: (Photo | null)[] = [null, null, null, null];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
