/**
 * Business facts for Magic Mobileri (Google Maps: "Mobileri Magic"), from
 * /home/claude/mobileri/magic/FACTS.md (Google Maps listing, Instagram @magicmobileri, the shop's
 * window sign). Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  /** The name on the logo, the window sign and the Instagram captions. */
  name: "Magic Mobileri",
  /** The name on Google Maps (schema alternateName). */
  legalName: "Mobileri Magic",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mobilerimagic.direktmarketing.dev",

  contact: {
    // Google Maps, Instagram and the window sign. The sign shows WhatsApp and Viber icons next to it.
    // TODO(client): confirm the number is on WhatsApp (and Viber).
    phoneDisplay: "+355 67 671 7617",
    phoneHref: "tel:+355676717617",
    whatsapp: "355676717617",
    // Instagram captions and the window sign.
    email: "magicmobileri@gmail.com" as string | null,
  },

  address: {
    // Google Maps and the Instagram bio. TODO(client): a 2020 YouTube caption gives "Rruga Ali Demi";
    // confirm Rruga Fehim Ibrahimi is the current shop and which shop front is theirs today.
    street: "Rruga Fehim Ibrahimi",
    area: null as string | null,
    city: "Tiranë",
    postalCode: null as string | null,
    country: "AL",
    // The pin of the Maps listing (plus code 8VP6+WR Tiranë).
    lat: 41.337344,
    lng: 19.8620896,
  },

  /** Google Maps: Monday to Saturday 08:00-17:00, Sunday closed. TODO(client): still current? */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "17:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /**
   * Google Maps: 4.5 from 6 reviews (4 Dec 2026). Too few to show (hero line needs 10, the reviews
   * block 3 texts; only 2 have text), so both stay null.
   */
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x135031ff5a16b121:0xc75420ca58b3d524",
    embedUrl: "https://www.google.com/maps?q=41.337344,19.8620896&z=17&output=embed",
  },

  /** Accounts the store runs (X/Twitter from the lead sheet was not found, so it is left out). */
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/magicmobileri/", handle: "@magicmobileri" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/magicmobileri/", handle: "Mobileri Magic Me Porosi" },
    { id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@magicmobilerimeporosi", handle: "@magicmobilerimeporosi" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@magicmobileri4232", handle: "@magicmobileri4232" },
    { id: "pinterest", label: "Pinterest", href: "https://www.pinterest.com/magic_mobileri/", handle: "magic_mobileri" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT, if they want it shown.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
