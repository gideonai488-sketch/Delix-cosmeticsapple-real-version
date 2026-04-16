import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CategoryPill } from "@/components/CategoryPill";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES, PRODUCTS, getProductsByCategory } from "@/data/products";
import { useColors } from "@/hooks/useColors";

type SortOption = "popular" | "price_asc" | "price_desc" | "newest" | "rating";

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low", value: "price_asc" },
  { label: "Price: High", value: "price_desc" },
  { label: "Newest", value: "newest" },
  { label: "Top Rated", value: "rating" },
];

export default function ExploreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [sort, setSort] = useState<SortOption>("popular");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  let products = getProductsByCategory(activeCategory);

  if (search.trim()) {
    const q = search.toLowerCase();
    products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  products = [...products].sort((a, b) => {
    if (sort === "price_asc") return a.price - b.price;
    if (sort === "price_desc") return b.price - a.price;
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return b.reviews - a.reviews;
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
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
        <Text style={[styles.title, { color: colors.foreground }]}>
          Explore
        </Text>
        {/* Search Bar */}
        <View
          style={[
            styles.searchBar,
            { backgroundColor: colors.secondary, borderColor: colors.border },
          ]}
        >
          <Feather name="search" size={18} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground }]}
            placeholder="Search products, brands..."
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Feather name="x" size={16} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Categories */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoriesList}
          style={styles.categoriesRow}
          renderItem={({ item }) => (
            <CategoryPill
              category={item}
              isActive={activeCategory === item.id}
              onPress={() => setActiveCategory(item.id)}
            />
          )}
        />

        {/* Filter row */}
        <View style={styles.filterRow}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sortList}
          >
            {SORT_OPTIONS.map((opt) => (
              <Pressable
                key={opt.value}
                onPress={() => setSort(opt.value)}
                style={[
                  styles.sortChip,
                  {
                    backgroundColor:
                      sort === opt.value ? colors.primary : colors.secondary,
                    borderColor:
                      sort === opt.value ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.sortChipText,
                    {
                      color:
                        sort === opt.value ? "#FFF" : colors.mutedForeground,
                    },
                  ]}
                >
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <View style={styles.viewToggle}>
            {(["grid", "list"] as const).map((mode) => (
              <Pressable
                key={mode}
                onPress={() => setViewMode(mode)}
                style={[
                  styles.viewBtn,
                  {
                    backgroundColor:
                      viewMode === mode ? colors.primary : colors.secondary,
                  },
                ]}
              >
                <Feather
                  name={mode === "grid" ? "grid" : "list"}
                  size={14}
                  color={viewMode === mode ? "#FFF" : colors.mutedForeground}
                />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Results count */}
        <View style={styles.resultCount}>
          <Text style={[styles.resultText, { color: colors.mutedForeground }]}>
            {products.length} results
          </Text>
        </View>

        {/* Products */}
        {viewMode === "grid" ? (
          <View style={styles.grid}>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </View>
        ) : (
          <View style={styles.list}>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} horizontal />
            ))}
          </View>
        )}

        {products.length === 0 && (
          <View style={styles.empty}>
            <Feather name="search" size={48} color={colors.muted} />
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              No results found
            </Text>
            <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
              Try different keywords or browse categories
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 48,
    gap: 10,
  },
  searchInput: { flex: 1, fontSize: 15 },
  categoriesRow: { marginTop: 16 },
  categoriesList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    paddingRight: 20,
  },
  sortList: {
    paddingHorizontal: 20,
    gap: 8,
    flex: 1,
  },
  sortChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  sortChipText: { fontSize: 12, fontWeight: "600" },
  viewToggle: {
    flexDirection: "row",
    gap: 4,
    marginLeft: 8,
  },
  viewBtn: {
    width: 34,
    height: 34,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  resultCount: {
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 8,
  },
  resultText: { fontSize: 12, fontWeight: "500" },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
    justifyContent: "space-between",
  },
  list: {
    paddingHorizontal: 20,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySub: {
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: 40,
  },
});
