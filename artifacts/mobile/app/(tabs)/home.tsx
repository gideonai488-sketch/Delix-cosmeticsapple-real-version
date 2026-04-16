import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryPill } from "@/components/CategoryPill";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { TrendingHero } from "@/components/TrendingHero";
import { useCart } from "@/context/CartContext";
import {
  CATEGORIES,
  PRODUCTS,
  getBestSellers,
  getFeaturedProducts,
  getNewArrivals,
  getProductsByCategory,
  getTrendingProducts,
} from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState("all");

  const trending = getTrendingProducts(5);
  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();
  const filtered = getProductsByCategory(activeCategory);
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
        bounces={true}
      >
        {/* Hero — full bleed, no header above it */}
        <TrendingHero products={trending} cartCount={totalItems} />

        {/* Categories row */}
        <View style={[styles.categoriesSection, { backgroundColor: colors.background }]}>
          <View style={styles.sectionTitleRow}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
              Categories
            </Text>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <CategoryPill
                category={item}
                isActive={activeCategory === item.id}
                onPress={() => setActiveCategory(item.id)}
              />
            )}
          />
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <SectionHeader
            title="New Arrivals"
            onSeeAll={() => router.push("/(tabs)/explore")}
          />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={newArrivals}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.hList}
            renderItem={({ item }) => (
              <ProductCard product={item} style={{ width: 175, marginRight: 12 }} />
            )}
          />
        </View>

        {/* Promo Banner */}
        <Pressable style={styles.promoBannerWrap}>
          <LinearGradient
            colors={["#6D1D7E", "#C94FC7"]}
            style={styles.promoBanner}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View>
              <Text style={styles.promoTag}>LIMITED OFFER</Text>
              <Text style={styles.promoTitle}>Beauty Edit</Text>
              <Text style={styles.promoSub}>Up to 40% off skincare</Text>
            </View>
            <View style={styles.promoCircle}>
              <Text style={styles.promoPercent}>40%</Text>
              <Text style={styles.promoOff}>OFF</Text>
            </View>
          </LinearGradient>
        </Pressable>

        {/* Best Sellers */}
        <View style={styles.section}>
          <SectionHeader
            title="Best Sellers"
            onSeeAll={() => router.push("/(tabs)/explore")}
          />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={bestSellers}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.hList}
            renderItem={({ item }) => (
              <ProductCard product={item} style={{ width: 175, marginRight: 12 }} />
            )}
          />
        </View>

        {/* Featured */}
        <View style={styles.section}>
          <SectionHeader
            title="Editor's Picks"
            onSeeAll={() => router.push("/(tabs)/explore")}
          />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={featured}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.hList}
            renderItem={({ item }) => (
              <ProductCard product={item} style={{ width: 175, marginRight: 12 }} />
            )}
          />
        </View>

        {/* Second promo banner */}
        <Pressable style={styles.promoBannerWrap}>
          <LinearGradient
            colors={["#1A0A2E", "#4A1560"]}
            style={styles.promoWide}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View style={styles.promoWideLeft}>
              <Text style={styles.promoTag}>CLEAN BEAUTY</Text>
              <Text style={[styles.promoTitle, { fontSize: 20 }]}>
                Cruelty-Free{"\n"}Always
              </Text>
              <Pressable
                onPress={() => router.push("/(tabs)/explore")}
                style={styles.promoLearnBtn}
              >
                <Text style={styles.promoLearnText}>Explore</Text>
                <Feather name="arrow-right" size={12} color="#FFF" />
              </Pressable>
            </View>
            <View style={styles.promoIconWrap}>
              <Feather name="heart" size={48} color="rgba(255,255,255,0.15)" />
            </View>
          </LinearGradient>
        </Pressable>

        {/* Filtered Products Grid */}
        <View style={styles.section}>
          <SectionHeader
            title={
              activeCategory === "all"
                ? "All Products"
                : CATEGORIES.find((c) => c.id === activeCategory)?.name || "Products"
            }
          />
          <View style={styles.grid}>
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  categoriesSection: {
    paddingTop: 20,
    paddingBottom: 4,
  },
  sectionTitleRow: {
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: -0.3,
  },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  section: {
    marginTop: 28,
  },
  hList: {
    paddingHorizontal: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
    justifyContent: "space-between",
  },
  promoBannerWrap: {
    marginHorizontal: 20,
    marginTop: 28,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#6D1D7E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  promoBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 22,
  },
  promoWide: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 22,
    minHeight: 110,
  },
  promoWideLeft: {
    flex: 1,
    gap: 6,
  },
  promoIconWrap: {
    marginLeft: 16,
  },
  promoLearnBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  promoLearnText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  promoTag: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 2,
  },
  promoTitle: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
    lineHeight: 28,
  },
  promoSub: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginTop: 2,
  },
  promoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  promoPercent: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "900",
    lineHeight: 24,
  },
  promoOff: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 11,
    fontWeight: "700",
  },
});
