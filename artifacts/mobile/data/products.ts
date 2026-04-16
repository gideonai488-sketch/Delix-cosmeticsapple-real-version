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
  { id: "all", name: "All", icon: "grid", color: "#FF3A5C", count: 120 },
  { id: "fashion", name: "Fashion", icon: "shirt", color: "#A78BFA", count: 45 },
  { id: "sneakers", name: "Sneakers", icon: "footprint", color: "#34D399", count: 28 },
  { id: "electronics", name: "Tech", icon: "laptop", color: "#60A5FA", count: 22 },
  { id: "beauty", name: "Beauty", icon: "sparkles", color: "#F472B6", count: 18 },
  { id: "home", name: "Home", icon: "house", color: "#FB923C", count: 15 },
  { id: "sports", name: "Sports", icon: "figure.walk", color: "#4ADE80", count: 12 },
  { id: "accessories", name: "Accessories", icon: "bag", color: "#FBBF24", count: 20 },
];

export const HERO_BANNERS = [
  {
    id: "hero1",
    title: "Summer Collection",
    subtitle: "Up to 50% off",
    image: require("../assets/images/hero_fashion.png"),
    color: "#1A0A2E",
    badge: "NEW ARRIVAL",
  },
  {
    id: "hero2",
    title: "Sneaker Drop",
    subtitle: "Fresh kicks just landed",
    image: require("../assets/images/hero_sneakers.png"),
    color: "#0A1A2E",
    badge: "HOT",
  },
  {
    id: "hero3",
    title: "Tech Essentials",
    subtitle: "Premium gadgets await",
    image: require("../assets/images/hero_electronics.png"),
    color: "#0A1A12",
    badge: "DEALS",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p001",
    name: "Oversized Linen Blazer",
    brand: "ARKEN",
    price: 189.99,
    originalPrice: 259.99,
    discount: 27,
    rating: 4.8,
    reviews: 342,
    category: "fashion",
    subcategory: "blazers",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80",
    description: "A relaxed, oversized blazer crafted from premium linen. Perfect for effortless style.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Cream", "Black", "Sage"],
    inStock: true,
    isFeatured: true,
    isNew: true,
    tags: ["summer", "blazer", "linen"],
  },
  {
    id: "p002",
    name: "Air Max Pulse",
    brand: "NIKE",
    price: 149.99,
    rating: 4.9,
    reviews: 1203,
    category: "sneakers",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    description: "Inspired by the underground music scene, the Air Max Pulse delivers unmatched comfort.",
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["Black/White", "Red/Black", "Blue/White"],
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: "p003",
    name: "Pro Display XDR",
    brand: "APPLE",
    price: 4999.99,
    rating: 4.9,
    reviews: 589,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80",
    description: "Apple Pro Display XDR. A 32-inch Retina 6K display that's impossibly beautiful.",
    inStock: true,
    isFeatured: true,
    tags: ["display", "apple", "professional"],
  },
  {
    id: "p004",
    name: "Velvet Mini Dress",
    brand: "ZARA",
    price: 79.99,
    originalPrice: 120.00,
    discount: 33,
    rating: 4.6,
    reviews: 218,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80",
    description: "Luxurious velvet mini dress with a flattering silhouette. Perfect for evening wear.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Burgundy", "Black", "Midnight Blue"],
    inStock: true,
    isNew: true,
  },
  {
    id: "p005",
    name: "Ultra Boost 24",
    brand: "ADIDAS",
    price: 189.99,
    rating: 4.7,
    reviews: 876,
    category: "sneakers",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80",
    description: "Experience unrivaled energy return with Boost midsole technology.",
    sizes: ["6", "7", "8", "9", "10", "11"],
    colors: ["Core Black", "Cloud White", "Solar Red"],
    inStock: true,
    isBestSeller: true,
  },
  {
    id: "p006",
    name: "AirPods Pro 3",
    brand: "APPLE",
    price: 249.99,
    rating: 4.9,
    reviews: 2341,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80",
    description: "Next-level Active Noise Cancellation and Transparency mode.",
    colors: ["White", "Space Gray"],
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: "p007",
    name: "Rose Serum Complex",
    brand: "TATCHA",
    price: 98.00,
    rating: 4.8,
    reviews: 654,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400&q=80",
    description: "Japanese botanical ingredients meet skincare science for radiant, dewy skin.",
    inStock: true,
    isNew: true,
  },
  {
    id: "p008",
    name: "Merino Cashmere Sweater",
    brand: "COS",
    price: 145.00,
    rating: 4.7,
    reviews: 289,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
    description: "Premium merino-cashmere blend for ultimate softness and warmth.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Oatmeal", "Charcoal", "Navy"],
    inStock: true,
  },
  {
    id: "p009",
    name: "Smart Yoga Mat",
    brand: "LULULEMON",
    price: 88.00,
    rating: 4.6,
    reviews: 412,
    category: "sports",
    image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=400&q=80",
    description: "5mm reversible mat with superior grip and superior cushioning.",
    colors: ["Midnight Navy", "Blush Pink", "Sage"],
    inStock: true,
  },
  {
    id: "p010",
    name: "Leather Crossbody",
    brand: "POLENE",
    price: 395.00,
    originalPrice: 395.00,
    rating: 4.9,
    reviews: 178,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&q=80",
    description: "Structured full-grain leather crossbody with an iconic silhouette.",
    colors: ["Cognac", "Black", "Greige"],
    inStock: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "p011",
    name: "Mango Wood Coffee Table",
    brand: "WEST ELM",
    price: 549.00,
    rating: 4.5,
    reviews: 94,
    category: "home",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    description: "Live edge mango wood top brings organic warmth to your space.",
    inStock: true,
  },
  {
    id: "p012",
    name: "Jordan 1 Retro High",
    brand: "JORDAN",
    price: 180.00,
    rating: 4.8,
    reviews: 3421,
    category: "sneakers",
    image: "https://images.unsplash.com/photo-1556906781-9a412961d28e?w=400&q=80",
    description: "The shoe that started it all. Classic basketball heritage meets street style.",
    sizes: ["6", "7", "8", "9", "10", "11", "12", "13"],
    colors: ["Chicago", "Bred", "Royal"],
    inStock: true,
    isBestSeller: true,
    isFeatured: true,
  },
];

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
