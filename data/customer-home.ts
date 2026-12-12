export type EquipmentCategory = "Cameras" | "Lenses" | "Tripods" | "Accessories";

export type EquipmentItem = {
  id: string;
  name: string;
  category: EquipmentCategory;
  pricePerDay: number;
  description: string;
  specification: string;
  image: string;
  alt: string;
};

export type EquipmentPackage = {
  id: string;
  name: string;
  note: string;
  includes: string[];
  pricePerDay: number;
  image: string;
  alt: string;
  feature?: boolean;
};

// Temporary homepage sample data. These listings and prices are not live inventory.
export const sampleEquipment: EquipmentItem[] = [
  {
    id: "sony-a7-iii",
    name: "Sony A7 III",
    category: "Cameras",
    pricePerDay: 150000,
    description: "A full-frame mirrorless body for portraits, travel, and low-light scenes.",
    specification: "24.2 MP · Full-frame · 4K video",
    image: "photo-1516035069371-29a1b244cc32",
    alt: "Mirrorless camera body ready for a photography shoot",
  },
  {
    id: "canon-eos-r50",
    name: "Canon EOS R50",
    category: "Cameras",
    pricePerDay: 120000,
    description: "A light, approachable mirrorless camera for everyday creative work.",
    specification: "24.2 MP · APS-C · 4K video",
    image: "photo-1502920917128-1aa500764cbd",
    alt: "Compact digital camera photographed on a neutral surface",
  },
  {
    id: "sony-fe-50mm",
    name: "Sony FE 50mm f/1.8",
    category: "Lenses",
    pricePerDay: 60000,
    description: "A natural perspective and a bright aperture for thoughtful portraits.",
    specification: "50 mm · f/1.8 · Full-frame mount",
    image: "photo-1510127034890-ba27508e9f1c",
    alt: "Camera lens photographed in a warm studio setting",
  },
  {
    id: "sigma-30mm",
    name: "Sigma 30mm f/1.4",
    category: "Lenses",
    pricePerDay: 75000,
    description: "A fast standard prime suited to street scenes and available light.",
    specification: "30 mm · f/1.4 · APS-C mount",
    image: "photo-1500634245200-e5245c7574ef",
    alt: "Photography lens detail with a softly lit background",
  },
  {
    id: "manfrotto-compact",
    name: "Manfrotto Compact Tripod",
    category: "Tripods",
    pricePerDay: 35000,
    description: "A practical support for steady frames at home or on location.",
    specification: "Compact legs · Quick setup · Travel size",
    image: "photo-1502982720700-bfff97f2ecac",
    alt: "Tripod supporting a camera during an outdoor shoot",
  },
  {
    id: "godox-led-light",
    name: "Godox LED Light",
    category: "Accessories",
    pricePerDay: 40000,
    description: "A compact continuous light for shaping a simple portrait setup.",
    specification: "Continuous LED · Adjustable output · Compact body",
    image: "photo-1516724562728-afc824a36e84",
    alt: "Photography accessories arranged for a small studio shoot",
  },
];

export const equipmentCategories: {
  name: EquipmentCategory;
  description: string;
  image: string;
  alt: string;
}[] = [
  { name: "Cameras", description: "The body behind every frame.", image: "photo-1516035069371-29a1b244cc32", alt: "Mirrorless camera body" },
  { name: "Lenses", description: "A different point of view.", image: "photo-1510127034890-ba27508e9f1c", alt: "Camera lens in warm studio light" },
  { name: "Tripods", description: "Steady frames, wherever you go.", image: "photo-1502982720700-bfff97f2ecac", alt: "Camera mounted on a tripod outdoors" },
  { name: "Accessories", description: "Small tools, useful details.", image: "photo-1516724562728-afc824a36e84", alt: "Photography accessories laid out together" },
];

export const equipmentPackages: EquipmentPackage[] = [
  {
    id: "starter-creator",
    name: "Starter Creator",
    note: "A considered first kit for getting comfortable behind the camera.",
    includes: ["1 Camera", "1 Kit Lens", "1 Tripod"],
    pricePerDay: 200000,
    image: "photo-1502920917128-1aa500764cbd",
    alt: "Camera and lens arranged for a starter photography kit",
  },
  {
    id: "content-creator",
    name: "Content Creator",
    note: "A flexible setup for video, portraits, and stories made on the move.",
    includes: ["1 Mirrorless Camera", "1 Prime Lens", "1 Tripod", "1 Accessory"],
    pricePerDay: 275000,
    image: "photo-1516035069371-29a1b244cc32",
    alt: "Mirrorless camera with lens for a content creation setup",
    feature: true,
  },
  {
    id: "professional-setup",
    name: "Professional Setup",
    note: "A fuller equipment selection for longer, more involved shoot days.",
    includes: ["1 Professional Camera", "1 Zoom Lens", "1 Tripod", "Supporting Accessories"],
    pricePerDay: 400000,
    image: "photo-1516724562728-afc824a36e84",
    alt: "Photography equipment prepared for a professional shoot",
  },
];

export const rentalSteps = [
  { number: "01", title: "Explore equipment", description: "Browse cameras, lenses, tripods, and accessories." },
  { number: "02", title: "Choose your dates", description: "Set a rental period that fits your shoot." },
  { number: "03", title: "Complete payment", description: "Review the borrowing details and payment." },
  { number: "04", title: "Pick up & create", description: "Collect your equipment and get to making." },
];

export const getLensReasons = [
  { number: "01", title: "Quality equipment", description: "Choose from named camera, lens, and support gear." },
  { number: "02", title: "Flexible rental options", description: "Pick a borrowing period that suits your project." },
  { number: "03", title: "Curated packages", description: "Start with a considered kit when choosing piece by piece feels like too much." },
  { number: "04", title: "A simpler process", description: "Browse, set your dates, and prepare for pickup in a clear sequence." },
];

export function equipmentImageUrl(id: string, width: number) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

export function formatRupiah(amount: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}
