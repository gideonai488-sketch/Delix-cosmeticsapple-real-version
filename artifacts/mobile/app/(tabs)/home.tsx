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
import { HeroBanner } from "@/components/HeroBanner";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import {
  CATEGORIES,
  HERO_BANNERS,
  PRODUCTS,
  getBestSellers,
  getFeaturedProducts,
  getNewArrivals,
  getProductsByCategory,
} from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState("all");

  const featured = getFeaturedProducts();
  const newArrivals = getNewArrivals();
  const bestSellers = getBestSellers();
  const filtered = getProductsByCategory(activeCategory);

  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  const firstName = user?.name?.split(" ")[0] || "Shopper";

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Sticky Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: topPad,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <View style={styles.headerLeft}>
          <Text style={[styles.greeting, { color: colors.mutedForeground }]}>
            Good morning,
          </Text>
          <Text style={[styles.headerName, { color: colors.foreground }]}>
            {firstName}
          </Text>
        </View>
        <View style={styles.headerRight}>
          <Pressable
            onPress={() => router.push("/cart")}
            style={[styles.iconBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather name="shopping-cart" size={20} color={colors.foreground} />
            {totalItems > 0 && (
              <View
                style={[styles.badge, { backgroundColor: colors.primary }]}
              >
                <Text style={styles.badgeText}>{totalItems}</Text>
              </View>
            )}
          </Pressable>
          <Pressable
            style={[styles.iconBtn, { backgroundColor: colors.secondary }]}
          >
            <Feather name="bell" size={20} color={colors.foreground} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Hero Banner */}
        <HeroBanner banners={HERO_BANNERS} />

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <SectionHeader title="Categories" />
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

        {/* Featured Products */}
        <View style={styles.section}>
          <SectionHeader
            title="Featured"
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
            colors={["#7C3AED", "#A78BFA"]}
            style={styles.promoBanner}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <View>
              <Text style={styles.promoTag}>EXCLUSIVE OFFER</Text>
              <Text style={styles.promoTitle}>Flash Sale</Text>
              <Text style={styles.promoSub}>Up to 70% off today only</Text>
            </View>
            <View style={styles.promoCircle}>
              <Text style={styles.promoPercent}>70%</Text>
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

        {/* All Products by category */}
        <View style={styles.section}>
          <SectionHeader title={activeCategory === "all" ? "All Products" : CATEGORIES.find(c => c.id === activeCategory)?.name || "Products"} />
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
  header: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerLeft: { gap: 1 },
  greeting: { fontSize: 12, fontWeight: "500" },
  headerName: { fontSize: 20, fontWeight: "800", letterSpacing: -0.3 },
  headerRight: {
    flexDirection: "row",
    gap: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "700",
  },
  categoriesSection: {
    marginTop: 20,
    marginBottom: 8,
  },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  section: {
    marginTop: 24,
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
    marginTop: 24,
    borderRadius: 20,
    overflow: "hidden",
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  promoBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  promoTag: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  promoTitle: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 2,
  },
  promoSub: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  promoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  promoPercent: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 26,
  },
  promoOff: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    fontWeight: "700",
  },
});
