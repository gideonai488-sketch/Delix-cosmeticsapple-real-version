export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  reviewCount: string;
  category: string;
  subcategory?: string;
  image: string;
  description: string;
  sizes?: string[];
  colors?: string[];
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
  badge?: string;
  viewers?: number;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  image: string;
  count: number;
}

export interface HeroBanner {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  cta: string;
}

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: "h1",
    title: "Glow Like Never Before",
    subtitle: "Discover premium skincare essentials curated just for you",
    tag: "NEW COLLECTION",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=800&q=80",
    cta: "Shop Collection",
  },
  {
    id: "h2",
    title: "Clean Beauty",
    subtitle: "100% natural ingredients, dermatologist tested",
    tag: "CLEAN BEAUTY",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80",
    cta: "Explore Now",
  },
  {
    id: "h3",
    title: "Summer Essentials",
    subtitle: "Stay radiant all season with our bestselling SPF range",
    tag: "SUMMER EDIT",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=800&q=80",
    cta: "Shop Now",
  },
];

export const CATEGORIES: Category[] = [
  { id: "all", name: "All", icon: "grid", color: "#E84040", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80", count: 120 },
  { id: "skincare", name: "Skincare", icon: "droplet", color: "#F472B6", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80", count: 45 },
  { id: "makeup", name: "Makeup", icon: "star", color: "#A78BFA", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&q=80", count: 38 },
  { id: "fragrance", name: "Fragrance", icon: "wind", color: "#60A5FA", image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80", count: 22 },
  { id: "haircare", name: "Haircare", icon: "scissors", color: "#34D399", image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=300&q=80", count: 28 },
  { id: "bodycare", name: "Body", icon: "droplet", color: "#FB923C", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&q=80", count: 18 },
  { id: "wellness", name: "Wellness", icon: "heart", color: "#4ADE80", image: "https://images.unsplash.com/photo-1559181567-c3190ded31de?w=300&q=80", count: 14 },
  { id: "tools", name: "Tools", icon: "tool", color: "#FBBF24", image: "https://images.unsplash.com/photo-1601049539558-d6c0d5e8a3ed?w=300&q=80", count: 16 },
];

export const PRODUCTS: Product[] = [
  {
    id: "p001",
    name: "Sunset Eyeshadow Palette",
    brand: "DELIX",
    price: 0.45,
    originalPrice: 0.78,
    discount: 42,
    rating: 4.8,
    reviews: 1247,
    reviewCount: "1.2k",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80",
    description: "18 richly pigmented shades from matte to shimmer. Long-lasting, blendable formula for any look.",
    inStock: true,
    isFeatured: true,
    badge: "42% OFF",
    viewers: 3,
    tags: ["eyeshadow", "palette", "pigmented"],
  },
  {
    id: "p002",
    name: "Instant Glow Face Mask",
    brand: "DELIX",
    price: 0.10,
    originalPrice: 0.16,
    discount: 40,
    rating: 4.9,
    reviews: 4512,
    reviewCount: "4.5k",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&q=80",
    description: "Hydrating sheet mask infused with hyaluronic acid and niacinamide for an instant glow.",
    inStock: true,
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    badge: "BEST VALUE",
    viewers: 3,
    tags: ["mask", "hydrating", "brightening"],
  },
  {
    id: "p003",
    name: "Velvet Matte Lipstick Set",
    brand: "DELIX",
    price: 0.53,
    originalPrice: 0.98,
    discount: 46,
    rating: 4.9,
    reviews: 1923,
    reviewCount: "1.9k",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1586495777744-4e6232bf2ebb?w=400&q=80",
    description: "Set of 5 long-lasting velvet matte lipsticks in bestselling shades.",
    inStock: true,
    isBestSeller: true,
    isTrending: true,
    badge: "BESTSELLER",
    viewers: 3,
    tags: ["lipstick", "matte", "set"],
  },
  {
    id: "p004",
    name: "Vitamin C Brightening Serum",
    brand: "DELIX",
    price: 0.37,
    originalPrice: 0.73,
    discount: 49,
    rating: 4.9,
    reviews: 3821,
    reviewCount: "3.8k",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80",
    description: "Stabilized 15% Vitamin C serum for visible brightening and dark spot reduction in 2 weeks.",
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    badge: "50% OFF",
    viewers: 5,
    tags: ["vitamin-c", "brightening", "serum"],
  },
  {
    id: "p005",
    name: "Vitamin C Face Cream",
    brand: "DELIX",
    price: 0.82,
    originalPrice: 1.23,
    discount: 33,
    rating: 4.8,
    reviews: 0,
    reviewCount: "0",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=400&q=80",
    description: "Rich moisturizing cream with Vitamin C complex. Brightens and hydrates for 24 hours.",
    inStock: true,
    isNew: true,
    badge: "-33%",
    viewers: 3,
    tags: ["vitamin-c", "moisturizer"],
  },
  {
    id: "p006",
    name: "Delix Magnesium Complex 500mg",
    brand: "DELIX",
    price: 2.46,
    originalPrice: 3.28,
    discount: 25,
    rating: 0,
    reviews: 0,
    reviewCount: "0",
    category: "wellness",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80",
    description: "Advanced magnesium glycinate formula for relaxation, sleep support, and muscle recovery.",
    inStock: true,
    isNew: true,
    badge: "ADVANCED FORMULATION",
    viewers: 3,
    tags: ["supplement", "magnesium"],
  },
  {
    id: "p007",
    name: "Hydra-Glow Moisturizer",
    brand: "DELIX",
    price: 0.45,
    originalPrice: 0.78,
    discount: 31,
    rating: 4.8,
    reviews: 2100,
    reviewCount: "2.1k",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80",
    description: "72-hour deep hydration with ceramide complex and squalane. For all skin types.",
    inStock: true,
    isBestSeller: true,
    viewers: 3,
    tags: ["moisturizer", "ceramide"],
  },
  {
    id: "p008",
    name: "Flawless Silk Foundation",
    brand: "DELIX",
    price: 0.34,
    originalPrice: 0.52,
    discount: 35,
    rating: 4.7,
    reviews: 16200,
    reviewCount: "16k",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80",
    description: "Buildable medium-to-full coverage with a natural satin finish. SPF 30.",
    inStock: true,
    isBestSeller: true,
    viewers: 2,
    tags: ["foundation", "spf"],
  },
  {
    id: "p009",
    name: "Rose Repair Hair Mask",
    brand: "DELIX",
    price: 0.42,
    originalPrice: 0.68,
    discount: 38,
    rating: 4.6,
    reviews: 1478,
    reviewCount: "1.5k",
    category: "haircare",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&q=80",
    description: "Intensive repair mask with keratin and rose oil. Transforms dry, damaged hair.",
    inStock: true,
    isNew: true,
    badge: "-38%",
    viewers: 2,
    tags: ["hair-mask", "keratin"],
  },
  {
    id: "p010",
    name: "Jade Gua Sha Tool",
    brand: "DELIX",
    price: 0.58,
    originalPrice: 0.89,
    discount: 35,
    rating: 4.5,
    reviews: 742,
    reviewCount: "742",
    category: "tools",
    image: "https://images.unsplash.com/photo-1601049539558-d6c0d5e8a3ed?w=400&q=80",
    description: "Authentic jade gua sha for facial sculpting, depuffing, and lymphatic drainage.",
    inStock: true,
    isNew: true,
    viewers: 1,
    tags: ["gua-sha", "jade"],
  },
  {
    id: "p011",
    name: "Retinol Night Renewal Cream",
    brand: "DELIX",
    price: 0.98,
    originalPrice: 1.45,
    discount: 32,
    rating: 4.9,
    reviews: 3315,
    reviewCount: "3.3k",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&q=80",
    description: "0.3% encapsulated retinol for overnight renewal. Wake up to smoother, plumper skin.",
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    badge: "-32%",
    viewers: 4,
    tags: ["retinol", "night-cream"],
  },
  {
    id: "p012",
    name: "Precision Contour Palette",
    brand: "DELIX",
    price: 0.72,
    originalPrice: 1.10,
    discount: 35,
    rating: 4.8,
    reviews: 2134,
    reviewCount: "2.1k",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&q=80",
    description: "6-shade sculpt and highlight palette for every skin tone. Buildable coverage.",
    inStock: true,
    isTrending: true,
    isFeatured: true,
    viewers: 3,
    tags: ["contour", "palette"],
  },
  {
    id: "p013",
    name: "Rose Eau de Parfum",
    brand: "DELIX",
    price: 1.45,
    originalPrice: 2.20,
    discount: 34,
    rating: 4.9,
    reviews: 1892,
    reviewCount: "1.9k",
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&q=80",
    description: "Bulgarian rose and jasmine with warm sandalwood base. Your signature scent.",
    sizes: ["30ml", "50ml", "100ml"],
    inStock: true,
    isTrending: true,
    isNew: true,
    badge: "-34%",
    viewers: 2,
    tags: ["rose", "floral"],
  },
  {
    id: "p014",
    name: "Lavender Body Butter",
    brand: "DELIX",
    price: 0.38,
    originalPrice: 0.59,
    discount: 36,
    rating: 4.8,
    reviews: 987,
    reviewCount: "987",
    category: "bodycare",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80",
    description: "Rich shea and cocoa butter with lavender. Leaves skin silky soft for 24 hours.",
    inStock: true,
    isNew: true,
    viewers: 2,
    tags: ["body-butter", "lavender"],
  },
  {
    id: "p015",
    name: "Collagen Peptide Gummies",
    brand: "DELIX",
    price: 0.44,
    originalPrice: 0.72,
    discount: 39,
    rating: 4.6,
    reviews: 1203,
    reviewCount: "1.2k",
    category: "wellness",
    image: "https://images.unsplash.com/photo-1559181567-c3190ded31de?w=400&q=80",
    description: "Marine collagen with Vitamin C and biotin. Supports skin elasticity from within.",
    inStock: true,
    isFeatured: true,
    viewers: 3,
    tags: ["collagen", "supplement"],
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
