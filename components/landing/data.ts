export const categories = [
  { name: "Cameras", description: "The body behind every frame.", image: "photo-1516035069371-29a1b244cc32", alt: "Black mirrorless camera on a warm studio surface", className: "category-camera" },
  { name: "Lenses", description: "A new point of view, every time.", image: "photo-1510127034890-ba27508e9f1c", alt: "Camera lens in a photographer's hands", className: "category-lens" },
  { name: "Tripods", description: "Steady frames, wherever you go.", image: "photo-1502982720700-bfff97f2ecac", alt: "Photographer working with a camera on location", className: "category-tripod" },
  { name: "Accessories", description: "The little things that make it work.", image: "photo-1516724562728-afc824a36e84", alt: "Photography gear arranged for a shoot", className: "category-accessories" },
];

export const equipment = [
  { name: "Sony Alpha A7 III", category: "FULL-FRAME CAMERA", price: "$850", image: "photo-1516035069371-29a1b244cc32", alt: "Sony style mirrorless camera body" },
  { name: "Canon EOS R50", category: "CREATOR CAMERA", price: "$650", image: "photo-1502920917128-1aa500764cbd", alt: "Compact camera ready for a shoot" },
  { name: "Sony FE 50mm f/1.8", category: "PRIME LENS", price: "$250", image: "photo-1510127034890-ba27508e9f1c", alt: "Portrait lens detail" },
  { name: "Sigma 30mm f/1.4", category: "WIDE PRIME LENS", price: "$300", image: "photo-1500634245200-e5245c7574ef", alt: "Camera lens for a creative shoot" },
  { name: "Manfrotto Compact", category: "TRIPOD", price: "$180", image: "photo-1502982720700-bfff97f2ecac", alt: "Tripod and camera in the field" },
];

export const packages = [
  { name: "Starter Creator", note: "A first kit with room to grow.", pieces: "Camera + Kit Lens", price: "$990", image: "photo-1502920917128-1aa500764cbd", featured: false },
  { name: "Content Creator", note: "For stories made on the move.", pieces: "Camera + Lens + Tripod", price: "$1,450", image: "photo-1516035069371-29a1b244cc32", featured: true },
  { name: "Professional Setup", note: "A considered kit for bigger days.", pieces: "Camera + Lens + Tripod + Accessories", price: "$2,100", image: "photo-1516724562728-afc824a36e84", featured: false },
];

export const imageUrl = (id: string, width: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
