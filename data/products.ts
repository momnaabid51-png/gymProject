export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice?: number | null;
  category: string; // category slug
  images: string[];
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  features: string[];
  specs: Record<string, string>;
  badges?: ("POPULAR" | "ON SALE" | "NEW")[];
};

export const categories: Category[] = [
  { id: "cat-dumbbells", name: "Dumbbells", slug: "dumbbells" },
  { id: "cat-racks", name: "Racks & Storage", slug: "racks-storage" },
  { id: "cat-benches", name: "Benches", slug: "benches" },
  { id: "cat-cardio", name: "Cardio", slug: "cardio" },
  { id: "cat-weights", name: "Weights & Bars", slug: "weights-bars" },
];

export const products: Product[] = [
  {
    id: "prod-1",
    name: "Rubber Hex Dumbbell Pair",
    slug: "rubber-hex-dumbbell-pair",
    description:
      "Commercial-grade rubber hex dumbbells engineered for daily abuse. The low-odour virgin rubber heads protect your floors and equipment, while the contoured chrome handle delivers a secure, comfortable grip set after set. Sold as a matched pair.",
    price: 17.99,
    compareAtPrice: 25.0,
    category: "dumbbells",
    images: [
      "/products/rubber-hex-dumbbell.webp",
      "/products/rubber-hex-dumbbell-2.webp",
      "/products/rubber-hex-dumbbell-3.webp",
    ],
    inStock: true,
    stockCount: 240,
    rating: 4.8,
    reviewCount: 132,
    features: [
      "Virgin rubber encased heads protect floors",
      "Ergonomic knurled chrome handle",
      "Hexagonal shape stops rolling",
      "Available 1kg–50kg",
    ],
    specs: {
      Material: "Virgin rubber / chrome handle",
      Sold: "Per pair",
      Warranty: "1 year minimum",
      Grip: "Knurled chrome",
    },
    badges: ["ON SALE", "POPULAR"],
  },
  {
    id: "prod-2",
    name: "3-Tier Hex Dumbbell Rack",
    slug: "3-tier-hex-dumbbell-rack",
    description:
      "A heavy-duty 3-tier rack that keeps your dumbbell set organised, accessible and off the floor. The angled saddles make racking effortless and the welded steel frame is built to hold a full commercial set.",
    price: 549.99,
    compareAtPrice: 629.0,
    category: "racks-storage",
    images: [
      "/products/3-tier-dumbbell-rack.webp",
      "/products/3-tier-dumbbell-rack-2.webp",
      "/products/3-tier-dumbbell-rack-3.webp",
    ],
    inStock: true,
    stockCount: 18,
    rating: 4.9,
    reviewCount: 47,
    features: [
      "Welded heavy-gauge steel frame",
      "Angled saddles for easy racking",
      "Holds a full 5–30kg set",
      "Powder-coated scratch-resistant finish",
    ],
    specs: {
      Material: "Powder-coated steel",
      Tiers: "3",
      Capacity: "Up to 10 pairs",
      Warranty: "1 year minimum",
    },
    badges: ["ON SALE"],
  },
  {
    id: "prod-3",
    name: "Vertical Dumbbell Rack",
    slug: "vertical-dumbbell-rack",
    description:
      "A compact vertical dumbbell rack designed for studios and home gyms where floor space is at a premium. Tiered saddles store your dumbbells neatly while keeping every weight within easy reach.",
    price: 249.99,
    compareAtPrice: 299.0,
    category: "racks-storage",
    images: [
      "/products/vertical-dumbbell-rack.webp",
      "/products/vertical-dumbbell-rack-2.webp",
      "/products/vertical-dumbbell-rack-3.webp",
    ],
    inStock: true,
    stockCount: 26,
    rating: 4.7,
    reviewCount: 38,
    features: [
      "Space-saving vertical footprint",
      "Tiered rubber-lined saddles",
      "Stable wide base",
      "Holds 2.5–15kg sets",
    ],
    specs: {
      Material: "Powder-coated steel",
      Footprint: "Compact",
      Capacity: "Up to 6 pairs",
      Warranty: "1 year minimum",
    },
    badges: ["ON SALE"],
  },
  {
    id: "prod-4",
    name: "Dumbbell Storage Rack",
    slug: "dumbbell-storage-rack",
    description:
      "Keep your training floor tidy with this robust dumbbell storage rack. The two-tier design accommodates a wide range of dumbbell sizes and the reinforced base keeps everything stable under load.",
    price: 449.99,
    compareAtPrice: 519.0,
    category: "racks-storage",
    images: [
      "/products/dumbbell-storage-rack.webp",
      "/products/dumbbell-storage-rack-2.webp",
      "/products/dumbbell-storage-rack-3.webp",
    ],
    inStock: true,
    stockCount: 12,
    rating: 4.8,
    reviewCount: 29,
    features: [
      "Two-tier storage design",
      "Reinforced stabilising base",
      "Fits mixed dumbbell sizes",
      "Commercial-grade construction",
    ],
    specs: {
      Material: "Powder-coated steel",
      Tiers: "2",
      Capacity: "Up to 8 pairs",
      Warranty: "1 year minimum",
    },
  },
  {
    id: "prod-5",
    name: "Adjustable Weight Bench",
    slug: "adjustable-weight-bench",
    description:
      "A fully adjustable weight bench built for serious pressing. Multiple incline, flat and decline positions let you train every angle, and the high-density padding keeps you supported through heavy sets.",
    price: 189.99,
    compareAtPrice: 239.0,
    category: "benches",
    images: [
      "/products/adjustable-weight-bench.jpg",
      "/products/adjustable-weight-bench-2.webp",
      "/products/adjustable-weight-bench-3.webp",
    ],
    inStock: true,
    stockCount: 34,
    rating: 4.9,
    reviewCount: 84,
    features: [
      "7 back-pad incline positions",
      "High-density anti-slip padding",
      "Heavy-duty steel frame",
      "Compact folding design",
    ],
    specs: {
      Positions: "Flat / incline / decline",
      "Max load": "300kg",
      Padding: "High-density foam",
      Warranty: "1 year minimum",
    },
    badges: ["POPULAR"],
  },
  {
    id: "prod-6",
    name: "Commercial Cardio Machine",
    slug: "commercial-cardio-machine",
    description:
      "Bring the gym floor home with our commercial cardio machine. Quiet, smooth and built for continuous use, it's the centrepiece of any serious cardio setup.",
    price: 1199.0,
    compareAtPrice: 1399.0,
    category: "cardio",
    images: [
      "/products/cardio-equipment-row.jpg",
      "/products/cardio-equipment-row-2.webp",
      "/products/cardio-equipment-row-3.webp",
    ],
    inStock: false,
    stockCount: 0,
    rating: 4.6,
    reviewCount: 21,
    features: [
      "Commercial continuous-duty motor",
      "Low-impact cushioned deck",
      "Programmable workout modes",
      "Quiet, smooth operation",
    ],
    specs: {
      Use: "Commercial / home",
      "Max user": "150kg",
      Power: "Continuous-duty",
      Warranty: "1 year minimum",
    },
    badges: ["NEW"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, limit);
}

export function getCategoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
