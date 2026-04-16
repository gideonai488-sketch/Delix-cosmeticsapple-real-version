export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[];
  description: string;
  sizes?: string[];
  colors?: string[];
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  count: number;
}

export const CATEGORIES: Category[] = [
  { id: "all", name: "All", icon: "grid", color: "#E05FA5", count: 120 },
  { id: "skincare", name: "Skincare", icon: "sparkles", color: "#F472B6", count: 45 },
  { id: "makeup", name: "Makeup", icon: "star", color: "#A78BFA", count: 38 },
  { id: "fragrance", name: "Fragrance", icon: "wind", color: "#60A5FA", count: 22 },
  { id: "haircare", name: "Haircare", icon: "scissors", color: "#34D399", count: 28 },
  { id: "bodycare", name: "Body", icon: "droplet", color: "#FB923C", count: 18 },
  { id: "wellness", name: "Wellness", icon: "heart", color: "#4ADE80", count: 14 },
  { id: "tools", name: "Tools", icon: "tool", color: "#FBBF24", count: 16 },
];

export const PRODUCTS: Product[] = [
  {
    id: "p001",
    name: "Luminous Glow Serum",
    brand: "DELIX",
    price: 89.99,
    originalPrice: 129.99,
    discount: 31,
    rating: 4.9,
    reviews: 2847,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    description: "Our hero brightening serum with Vitamin C complex and hyaluronic acid. Visibly reduces dark spots and gives an instant luminous glow in 14 days.",
    inStock: true,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    tags: ["vitamin-c", "brightening", "bestseller"],
  },
  {
    id: "p002",
    name: "Velvet Matte Lipstick",
    brand: "DELIX",
    price: 34.99,
    rating: 4.8,
    reviews: 3621,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1586495777744-4e6232bf2ebb?w=400&q=80",
    description: "Long-lasting velvet matte formula that stays put all day. Enriched with vitamin E for comfortable, hydrating wear.",
    colors: ["Rose Nude", "Berry Bold", "Coral Kiss", "Ruby Red", "Dusty Mauve"],
    inStock: true,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    tags: ["matte", "longwear", "vegan"],
  },
  {
    id: "p003",
    name: "Rose Eau de Parfum",
    brand: "DELIX",
    price: 145.00,
    rating: 4.9,
    reviews: 1892,
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&q=80",
    description: "A delicate floral fragrance built on Bulgarian rose, jasmine petals, and warm sandalwood. Your signature scent.",
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isFeatured: true,
    isTrending: true,
    isNew: true,
    tags: ["floral", "rose", "luxury"],
  },
  {
    id: "p004",
    name: "Hydra-Boost Moisturizer",
    brand: "DELIX",
    price: 64.99,
    originalPrice: 84.99,
    discount: 24,
    rating: 4.7,
    reviews: 4102,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=400&q=80",
    description: "72-hour deep hydration with ceramide complex and squalane. For all skin types, fragrance-free.",
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    tags: ["hydrating", "ceramide", "fragrance-free"],
  },
  {
    id: "p005",
    name: "Brow Sculptor Pencil",
    brand: "DELIX",
    price: 26.99,
    rating: 4.8,
    reviews: 2218,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1631214524020-3c69888b8f1e?w=400&q=80",
    description: "Micro-precision tip for hair-like strokes. Waterproof formula that lasts all day.",
    colors: ["Blonde", "Brunette", "Auburn", "Dark Brown", "Ebony"],
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ["brows", "waterproof", "micro-precision"],
  },
  {
    id: "p006",
    name: "Repair & Shine Hair Mask",
    brand: "DELIX",
    price: 42.00,
    rating: 4.6,
    reviews: 1478,
    category: "haircare",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&q=80",
    description: "Intensive repair mask with keratin and argan oil. Transforms dry, damaged hair in one application.",
    inStock: true,
    isNew: true,
    isFeatured: true,
    tags: ["repair", "keratin", "argan"],
  },
  {
    id: "p007",
    name: "Retinol Night Cream",
    brand: "DELIX",
    price: 98.00,
    rating: 4.9,
    reviews: 3315,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80",
    description: "Encapsulated retinol 0.3% for maximum efficacy with minimum irritation. Wake up to visibly smoother skin.",
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ["retinol", "anti-aging", "night"],
  },
  {
    id: "p008",
    name: "Satin Foundation SPF 30",
    brand: "DELIX",
    price: 52.00,
    originalPrice: 68.00,
    discount: 24,
    rating: 4.7,
    reviews: 5892,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
    description: "Buildable, skin-like coverage with SPF 30. Available in 40 inclusive shades. All-day wear.",
    colors: ["Fair 01", "Light 05", "Medium 12", "Tan 20", "Deep 35", "Rich 40"],
    inStock: true,
    isBestSeller: true,
    tags: ["foundation", "spf30", "inclusive"],
  },
  {
    id: "p009",
    name: "Lavender Body Butter",
    brand: "DELIX",
    price: 38.00,
    rating: 4.8,
    reviews: 987,
    category: "bodycare",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80",
    description: "Rich body butter with shea, cocoa, and lavender oil. Leaves skin silky smooth for 24 hours.",
    inStock: true,
    isNew: true,
    tags: ["lavender", "shea", "hydrating"],
  },
  {
    id: "p010",
    name: "Jade Facial Roller",
    brand: "DELIX",
    price: 58.00,
    rating: 4.5,
    reviews: 742,
    category: "tools",
    image: "https://images.unsplash.com/photo-1601049539558-d6c0d5e8a3ed?w=400&q=80",
    description: "Authentic jade stone facial roller to boost circulation, reduce puffiness, and enhance product absorption.",
    inStock: true,
    isNew: true,
    tags: ["jade", "tool", "depuffing"],
  },
  {
    id: "p011",
    name: "Collagen Peptide Gummies",
    brand: "DELIX",
    price: 44.99,
    rating: 4.6,
    reviews: 1203,
    category: "wellness",
    image: "https://images.unsplash.com/photo-1559181567-c3190ded31de?w=400&q=80",
    description: "Marine collagen peptides with vitamin C and biotin. Supports skin elasticity from the inside out.",
    inStock: true,
    isFeatured: true,
    tags: ["collagen", "supplement", "gummies"],
  },
  {
    id: "p012",
    name: "Precision Contour Palette",
    brand: "DELIX",
    price: 72.00,
    originalPrice: 95.00,
    discount: 24,
    rating: 4.8,
    reviews: 2134,
    category: "makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80",
    description: "6-shade palette for sculpting, highlighting, and blending. Buildable pigments for every skin tone.",
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
    tags: ["contour", "palette", "highlight"],
  },
  {
    id: "p013",
    name: "Cleansing Balm Melt",
    brand: "DELIX",
    price: 48.00,
    rating: 4.9,
    reviews: 3891,
    category: "skincare",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&q=80",
    description: "Melts away makeup, SPF, and impurities without stripping. Transforms into a silky oil with water.",
    inStock: true,
    isBestSeller: true,
    tags: ["cleansing", "balm", "double-cleanse"],
  },
  {
    id: "p014",
    name: "Oud Wood Parfum",
    brand: "DELIX",
    price: 185.00,
    rating: 4.9,
    reviews: 621,
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80",
    description: "A warm, smoky oud with amber, cedar, and vanilla. An intimate, unisex scent for the bold.",
    sizes: ["50ml", "100ml"],
    inStock: true,
    isFeatured: true,
    isNew: true,
    tags: ["oud", "woody", "unisex"],
  },
  {
    id: "p015",
    name: "Scalp Revive Oil",
    brand: "DELIX",
    price: 55.00,
    rating: 4.7,
    reviews: 889,
    category: "haircare",
    image: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400&q=80",
    description: "Nourishing scalp oil with rosemary, peppermint, and castor oil. Promotes healthy hair growth.",
    inStock: true,
    isNew: true,
    tags: ["scalp", "rosemary", "growth"],
  },
];

export function getTrendingProducts(limit = 5): Product[] {
  return PRODUCTS.filter((p) => p.isTrending).slice(0, limit);
}

export function getProductsByCategory(categoryId: string): Product[] {
  if (categoryId === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getNewArrivals(): Product[] {
  return PRODUCTS.filter((p) => p.isNew);
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller);
}
