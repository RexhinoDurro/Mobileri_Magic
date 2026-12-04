import type { Locale } from "@/i18n/config";

/**
 * Product categories of Magic Mobileri. Each one gets its own page at /[lang]/products/[slug], a
 * tile on the home and Products pages, a choice in the quote form and a filter on the Projects page.
 *
 * From FACTS.md: everything is made to order ("me porosi"); the window sign lists bedrooms, minibars,
 * hallway units, corner sofas, kitchens, tables and doors; the logo says "Furniture · Kitchens ·
 * Wardrobes". Six categories have at least 3 own photos; the order follows what they post most.
 * Office desks, tables and minibars have fewer than 3 photos, so they have no page of their own.
 * Options and FAQs say only what the store states or what its own photos show.
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

const W = "/photos/work/";

export const categories: Category[] = [
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Made-to-order kitchens in Tirana" },
    short: { sq: "Moderne pa doreza ose klasike, me projekt 3D falas.", en: "Modern handleless or classic, with a free 3D design." },
    intro: {
      sq: "Kuzhina me porosi, moderne pa doreza ose klasike me korniza, me ishull, ndriçim LED dhe vitrina me xham. Projektin 3D jua bëjmë falas.",
      en: "Made-to-order kitchens, modern and handleless or classic with framed doors, with islands, LED lighting and glass cabinets. We make the 3D design for free.",
    },
    photo: W + "kitchen-grey-green-island-oak.webp",
    photoAlt: { sq: "Kuzhinë gri-jeshile me ishull me brinjë, dollapë të sipërm në ngjyrë lisi dhe mur me pamje mermeri", en: "A grey-green kitchen with a ribbed island, oak-look upper cabinets and a marble-look splashback" },
    focus: "50% 60%",
    options: [
      { k: { sq: "Stili", en: "Style" }, v: { sq: "Modern pa doreza ose klasik me korniza", en: "Modern and handleless, or classic with framed doors" } },
      { k: { sq: "Frontet", en: "Fronts" }, v: { sq: "FENIX ose MDF e lyer", en: "FENIX or painted MDF" } },
      { k: { sq: "Banaku", en: "Worktop" }, v: { sq: "HPL", en: "HPL" } },
      { k: { sq: "Aksesorët", en: "Hardware" }, v: { sq: "BLUM", en: "BLUM" } },
      { k: { sq: "Mbyllja", en: "Closing" }, v: { sq: "Dyer dhe sirtarë me mbyllje të butë", en: "Soft-close doors and drawers" } },
      { k: { sq: "Ndriçimi", en: "Lighting" }, v: { sq: "LED e fshehur", en: "Hidden LED" } },
    ],
    gallery: [
      { src: W + "kitchen-classic-cream-l-shape.webp", alt: { sq: "Kuzhinë klasike krem në formë L me vitrina xhami, ndriçim LED dhe banak në ngjyrë druri", en: "A classic cream L-shaped kitchen with glass cabinets, LED lighting and a wood-coloured worktop" } },
      { src: W + "kitchen-white-marble-black.webp", alt: { sq: "Kuzhinë e bardhë pa doreza në formë L, me mur të zi me damarë dhe vitrinë të lartë xhami të ndriçuar", en: "A white handleless L-shaped kitchen with a black veined splashback and a tall lit glass cabinet" } },
      { src: W + "kitchen-grey-green-island-oak.webp", alt: { sq: "Kuzhinë gri-jeshile me ishull me brinjë, dollapë të sipërm në ngjyrë lisi dhe mur me pamje mermeri", en: "A grey-green kitchen with a ribbed island, oak-look upper cabinets and a marble-look splashback" }, focus: "50% 60%" },
      { src: W + "kitchen-classic-white-patterned-splash.webp", alt: { sq: "Kuzhinë klasike e bardhë në formë U, me pllaka me motive pas banakut dhe vitrina me xham", en: "A classic white U-shaped kitchen with a patterned splashback and glass-fronted cabinets" } },
      { src: W + "kitchen-white-wood-slats.webp", alt: { sq: "Kuzhinë e bardhë me dollapë të sipërm në ngjyrë druri, banak druri dhe ndarëse me listela", en: "A white kitchen with wood-look upper cabinets, a wooden counter and a slatted divider" } },
      { src: W + "kitchen-classic-white-oak-top.webp", alt: { sq: "Kuzhinë klasike e bardhë me banak në ngjyrë lisi, vend për televizorin dhe vitrinë me xham", en: "A classic white kitchen with an oak-look worktop, a space for the TV and a glass display cabinet" }, focus: "50% 55%" },
    ],
    faqs: [
      { q: { sq: "Sa kushton një kuzhinë?", en: "How much does a kitchen cost?" }, a: { sq: "Çmimi varet nga përmasat, materialet dhe aksesorët. Na dërgoni përmasat ose një foto të murit dhe ju kthejmë një ofertë.", en: "The price depends on the size, the materials and the hardware. Send us the measurements or a photo of the wall and we will get back to you with a quote." } },
      { q: { sq: "A paguhet projekti 3D?", en: "Do I pay for the 3D design?" }, a: { sq: "Jo. Projektin dhe dizajnin 3D jua bëjmë falas.", en: "No. We make the design and the 3D drawing for free." } },
      { q: { sq: "Çfarë materialesh përdorni?", en: "Which materials do you use?" }, a: { sq: "Në kuzhinat tona përdorim FENIX dhe MDF të lyer për frontet, HPL për banakun dhe aksesorë BLUM. Zgjedhjen e bëjmë bashkë në projekt.", en: "In our kitchens we use FENIX and painted MDF for the fronts, HPL for the worktop and BLUM hardware. We make the choice together in the design." } },
      { q: { sq: "A montoni edhe jashtë Shqipërisë?", en: "Do you also fit kitchens outside Albania?" }, a: { sq: "Po. Kemi montuar kuzhina në Francë dhe realizojmë porosi në të gjithë Europën.", en: "Yes. We have fitted kitchens in France and we take orders across Europe." } },
    ],
  },
  {
    slug: "garderoba",
    title: { sq: "Garderoba", en: "Wardrobes" },
    item: { sq: "Garderobë", en: "Wardrobe" },
    seoTitle: { sq: "Garderoba dhe dollapë në mur me porosi në Tiranë", en: "Made-to-order wardrobes and built-in closets in Tirana" },
    short: { sq: "Nga dyshemeja te tavani, klasike ose moderne.", en: "Floor to ceiling, classic or modern." },
    intro: {
      sq: "Garderoba në mur deri në tavan dhe dhoma veshjeje me ndriçim LED, me dyer prej MDF të lyer, të sheshta ose me korniza klasike, dhe brendësi me rafte, shufra dhe sirtarë.",
      en: "Built-in wardrobes up to the ceiling and walk-in closets with LED lighting, with painted MDF doors, flat or with classic mouldings, and an inside of shelves, rails and drawers.",
    },
    photo: W + "wardrobe-sage-oak-handles.webp",
    photoAlt: { sq: "Garderobë gri-jeshile me doreza të gjata druri", en: "A sage-grey wardrobe with long wooden handles" },
    options: [
      { k: { sq: "Dyert", en: "Doors" }, v: { sq: "MDF e lyer, të sheshta ose me korniza klasike", en: "Painted MDF, flat or with classic mouldings" } },
      { k: { sq: "Dorezat", en: "Handles" }, v: { sq: "Të gjata, ari ose druri, ose të rrumbullakëta druri", en: "Long gold or wooden bars, or round wooden pulls" } },
      { k: { sq: "Brendësia", en: "Inside" }, v: { sq: "Rafte, shufra varëse dhe sirtarë, me ose pa LED", en: "Shelves, hanging rails and drawers, with or without LED" } },
      { k: { sq: "Mbyllja", en: "Closing" }, v: { sq: "Aksesorë me mbyllje të butë", en: "Soft-close hardware" } },
    ],
    gallery: [
      { src: W + "wardrobe-white-with-oak-niche-led.webp", alt: { sq: "Garderobë e bardhë deri në tavan, me nishe të hapur lisi dhe LED në tavan", en: "A white built-in wardrobe up to the ceiling with an open oak niche and LED cove lighting" } },
      { src: W + "wardrobe-classic-white-panel-doors.webp", alt: { sq: "Garderobë e bardhë nga dyshemeja te tavani me dyer klasike me panele", en: "A white floor-to-ceiling wardrobe with classic panelled doors" } },
      { src: W + "wardrobe-sage-oak-handles.webp", alt: { sq: "Garderobë gri-jeshile me doreza të gjata druri", en: "A sage-grey wardrobe with long wooden handles" } },
      { src: W + "wardrobe-open-walk-in-led.webp", alt: { sq: "Garderobë e hapur me rafte, shufra varëse të ndriçuara me LED dhe anë druri", en: "An open walk-in wardrobe with shelves, LED-lit hanging rails and a wooden side" } },
      { src: W + "bedroom-italy-wardrobe-round-pulls.webp", alt: { sq: "Garderobë e bardhë me doreza të rrumbullakëta druri, me krevat tapiceri përpara", en: "A white wardrobe with round wooden pulls and an upholstered bed in front" } },
      { src: W + "bedroom-white-cloud-mirror-wardrobe.webp", alt: { sq: "Dhomë gjumi me garderobë me dyer pasqyrë, ndriçim LED dhe perde të tejdukshme", en: "A bedroom with a mirrored wardrobe, LED lighting and sheer curtains" } },
      { src: W + "wardrobe-interior-drawers-shelves.webp", alt: { sq: "Brendësia e një garderobe të bardhë: rafte, shufra varëse dhe sirtarë", en: "Inside a white wardrobe: shelves, hanging rails and drawers" } },
    ],
    faqs: [],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi", en: "Bedrooms" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi me porosi në Tiranë", en: "Made-to-order bedrooms in Tirana" },
    short: { sq: "Krevat tapiceri me bagazh, muri i kokës dhe garderoba.", en: "Upholstered storage beds, headboard walls and wardrobes." },
    intro: {
      sq: "Dhoma gjumi me porosi: krevat tapiceri me bagazh, mure koke me listela druri, tapiceri dhe LED, komodina dhe garderoba në të njëjtin stil.",
      en: "Made-to-order bedrooms: upholstered beds with storage, headboard walls with wooden slats, upholstery and LED, bedside tables and wardrobes in the same style.",
    },
    photo: W + "bedroom-oak-slat-wall-led.webp",
    photoAlt: { sq: "Krevat me kokë të lartë tapiceri, mur me listela lisi dhe ndriçim LED", en: "A bed with a tall upholstered headboard, an oak slat wall and LED lighting" },
    options: [
      { k: { sq: "Krevati", en: "Bed" }, v: { sq: "Tapiceri, me bagazh", en: "Upholstered, with storage" } },
      { k: { sq: "Muri i kokës", en: "Headboard wall" }, v: { sq: "Listela druri, panele tapiceri, ndriçim LED", en: "Wooden slats, upholstered panels, LED lighting" } },
    ],
    gallery: [
      { src: W + "bedroom-oak-slat-wall-led.webp", alt: { sq: "Krevat me kokë të lartë tapiceri, mur me listela lisi dhe ndriçim LED", en: "A bed with a tall upholstered headboard, an oak slat wall and LED lighting" } },
      { src: W + "bedroom-green-wall-upholstered-bed.webp", alt: { sq: "Dhomë gjumi me mur me panele jeshile dhe krevat me kokë tapiceri", en: "A bedroom with a green panelled wall and an upholstered headboard" } },
      { src: W + "bedroom-oak-headboard-desk.webp", alt: { sq: "Dhomë gjumi me mur koke me listela lisi, kokë tapiceri dhe tavolinë pune me televizor", en: "A bedroom with an oak slatted headboard wall, an upholstered headboard and a desk with a TV" }, focus: "35% 50%" },
      { src: W + "partition-white-lattice.webp", alt: { sq: "Ndarëse dekorative e bardhë me motive gjeometrike pranë krevatit", en: "A white decorative lattice partition next to a bed" } },
    ],
    faqs: [],
  },
  {
    slug: "dhoma-femijesh",
    title: { sq: "Dhoma fëmijësh", en: "Kids' rooms" },
    item: { sq: "Dhomë fëmijësh", en: "Kids' room" },
    seoTitle: { sq: "Dhoma fëmijësh me porosi në Tiranë", en: "Made-to-order kids' rooms in Tirana" },
    short: { sq: "Krevate të ngritura me shkallë-sirtarë, tavolina pune dhe garderoba.", en: "Loft beds with storage stairs, desks and wardrobes." },
    intro: {
      sq: "Dhoma fëmijësh me porosi: krevate të ngritura me shkallë që shërbejnë si sirtarë, krevate teke tapiceri, tavolina pune me rafte të ndriçuara dhe garderoba.",
      en: "Made-to-order kids' rooms: loft beds with stairs that double as drawers, upholstered single beds, desks with lit shelves and wardrobes.",
    },
    photo: W + "kids-loft-bed-stairs-storage.webp",
    photoAlt: { sq: "Krevat i ngritur për fëmijë, me shkallë me sirtarë dhe rafte me LED", en: "A children's loft bed with storage stairs and LED-lit shelves" },
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "dhoma-ndenje",
    title: { sq: "Dhoma ndenjeje", en: "Living rooms" },
    item: { sq: "Mur televizori", en: "TV wall" },
    seoTitle: { sq: "Mure televizori dhe mobilje sallonit me porosi në Tiranë", en: "Made-to-order TV walls and living room furniture in Tirana" },
    short: { sq: "Mure televizori me LED, biblioteka dhe divanë.", en: "TV walls with LED lighting, bookcases and sofas." },
    intro: {
      sq: "Mure televizori me panele druri dhe LED të fshehur, vitrina me xham, biblioteka dhe kënde divanësh, sipas murit dhe dhomës suaj.",
      en: "TV walls with wooden panels and hidden LED lighting, glass display cabinets, bookcases and corner sofas, made for your wall and your room.",
    },
    photo: W + "living-tv-wall-oak-led-frame.webp",
    photoAlt: { sq: "Mur televizori me listela lisi, kornizë me LED të fshehur dhe vitrinë me xham", en: "An oak slatted TV wall with a hidden LED frame and a glass display cabinet" },
    options: [
      { k: { sq: "Muri i televizorit", en: "TV wall" }, v: { sq: "Panel druri ose i bardhë, me LED të fshehur", en: "Wood or white panels, with hidden LED" } },
      { k: { sq: "Vitrinat", en: "Display cabinets" }, v: { sq: "Me xham, të ndriçuara", en: "Glass-fronted and lit" } },
      { k: { sq: "Divanët", en: "Sofas" }, v: { sq: "Kënde divanësh me porosi", en: "Corner sofas made to order" } },
    ],
    gallery: [
      { src: W + "living-tv-wall-oak-panel.webp", alt: { sq: "Mur televizori me panel lisi dhe mobilje e ulët e bardhë me lis", en: "A TV wall with an oak panel and a low white-and-oak unit" } },
      { src: W + "sofa-corner-cream-tufted.webp", alt: { sq: "Divan këndor krem me bazë kapitone dhe tavolinë e bardhë e ulët", en: "A cream corner sofa with a tufted base and a low white table" }, focus: "62% 50%" },
      { src: W + "living-bookcase-tv-unit-oak-white.webp", alt: { sq: "Bibliotekë në ngjyrë lisi me vend për televizorin dhe dyer të bardha", en: "An oak-look bookcase with a space for the TV and white doors" } },
      { src: W + "living-tv-wall-unit-white-classic.webp", alt: { sq: "Mobilje televizori e bardhë klasike me rafte", en: "A classic white TV wall unit with shelves" } },
    ],
    faqs: [],
  },
  {
    slug: "hyrje",
    title: { sq: "Hyrje dhe korridore", en: "Entrances and hallways" },
    item: { sq: "Hyrje", en: "Entrance" },
    seoTitle: { sq: "Portmanto dhe mobilje hyrjeje me porosi në Tiranë", en: "Made-to-order hallway units in Tirana" },
    short: { sq: "Portmanto, nishe për këpucë, pasqyra dhe dyer.", en: "Hallway units, shoe niches, mirrors and doors." },
    intro: {
      sq: "Portmanto dhe dollapë hyrjeje, mure me listela druri dhe LED, nishe të ndriçuara për këpucë, konsola me pasqyra dhe dyer të brendshme.",
      en: "Hallway units and entrance cabinets, walls with wooden slats and LED, lit shoe niches, consoles with mirrors and interior doors.",
    },
    photo: W + "entrance-unit-oak-slats-led.webp",
    photoAlt: { sq: "Mobilje hyrjeje me listela lisi, ndriçim LED dhe dollap me cep të rrumbullakët", en: "An entrance unit with oak slats, LED lighting and a rounded cabinet" },
    options: [],
    gallery: [
      { src: W + "entrance-unit-oak-slats-led.webp", alt: { sq: "Mobilje hyrjeje me listela lisi, ndriçim LED dhe dollap me cep të rrumbullakët", en: "An entrance unit with oak slats, LED lighting and a rounded cabinet" } },
      { src: W + "hallway-led-panels-niche.webp", alt: { sq: "Korridor me mure me panele, ndriçim LED në dysheme dhe nishe e ndriçuar", en: "A hallway with panelled walls, LED floor lighting and a lit niche" } },
      { src: W + "entrance-slat-wall-round-mirror.webp", alt: { sq: "Mur me listela lisi, pasqyrë e rrumbullakët dhe raft i varur me sirtar", en: "An oak slat wall with a round mirror and a floating shelf with a drawer" } },
      { src: W + "wardrobe-entry-glass-strip-shoe-niche.webp", alt: { sq: "Dollap i bardhë me shirit xhami, doreza druri dhe nishe e ndriçuar për këpucë", en: "A white cabinet with a glass strip, wooden handles and a lit shoe niche" } },
      { src: W + "console-oval-mirrors.webp", alt: { sq: "Konsolë e vogël me dy pasqyra ovale dhe perde", en: "A small console with two oval mirrors and curtains" } },
      { src: W + "door-white-classic-moulded.webp", alt: { sq: "Derë e brendshme e bardhë klasike me kornizë të zbukuruar", en: "A classic white interior door with a moulded frame" } },
    ],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
