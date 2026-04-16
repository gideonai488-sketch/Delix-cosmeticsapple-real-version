import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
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

import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import {
  HERO_BANNERS,
  PRODUCTS,
  getTrendingProducts,
  HeroBanner,
} from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const HERO_W = width - 32;

// ── Hero Carousel ───────────────────────────────────────────────────────────
function HeroCarousel() {
  const colors = useColors();
  const [active, setActive] = useState(0);
  const listRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % HERO_BANNERS.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 4000);
  }, []);

  useEffect(() => {
    start();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [start]);

  const onScrollEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / HERO_W);
    setActive(idx);
    if (timerRef.current) clearInterval(timerRef.current);
    start();
  };

  return (
    <View style={hero.wrap}>
      <FlatList
        ref={listRef}
        data={HERO_BANNERS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        keyExtractor={(item) => item.id}
        snapToInterval={HERO_W}
        decelerationRate="fast"
        renderItem={({ item }: { item: HeroBanner }) => (
          <View style={[hero.card, { width: HERO_W }]}>
            <Image source={{ uri: item.image }} style={hero.img} contentFit="cover" />
            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.65)"]}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0.3 }}
              end={{ x: 0, y: 1 }}
            />
            <View style={hero.content}>
              <Text style={hero.tag}>{item.tag}</Text>
              <Text style={hero.title}>{item.title}</Text>
              <Text style={hero.sub}>{item.subtitle}</Text>
              <Pressable style={hero.btn}>
                <Text style={hero.btnText}>{item.cta}</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
      {/* Dots */}
      <View style={hero.dots}>
        {HERO_BANNERS.map((_, i) => (
          <View
            key={i}
            style={[
              hero.dot,
              { backgroundColor: i === active ? "#E84040" : "#D0C4BB", width: i === active ? 18 : 6 },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const hero = StyleSheet.create({
  wrap: { marginHorizontal: 16, marginBottom: 8 },
  card: { height: 200, borderRadius: 18, overflow: "hidden", position: "relative" },
  img: { width: "100%", height: "100%" },
  content: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, gap: 4 },
  tag: { color: "rgba(255,255,255,0.75)", fontSize: 10, fontWeight: "700", letterSpacing: 1.5 },
  title: { color: "#FFF", fontSize: 22, fontWeight: "900", lineHeight: 26 },
  sub: { color: "rgba(255,255,255,0.8)", fontSize: 12, lineHeight: 16 },
  btn: { alignSelf: "flex-start", marginTop: 6, backgroundColor: "#E84040", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  btnText: { color: "#FFF", fontSize: 13, fontWeight: "700" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 5, marginTop: 10 },
  dot: { height: 5, borderRadius: 3 },
});

// ── Trending Card (large single product) ────────────────────────────────────
function TrendingCard() {
  const colors = useColors();
  const { addToCart } = useCart();
  const trending = getTrendingProducts(5);
  const [active, setActive] = useState(0);
  const listRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const start = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % trending.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 4500);
  }, [trending.length]);

  useEffect(() => {
    start();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [start]);

  const onScrollEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / (width - 32));
    setActive(idx);
    if (timerRef.current) clearInterval(timerRef.current);
    start();
  };

  const CARD_W = width - 32;

  return (
    <View>
      <FlatList
        ref={listRef}
        data={trending}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScrollEnd}
        keyExtractor={(item) => item.id}
        snapToInterval={CARD_W}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <View style={[tc.card, { width: CARD_W }]}>
            <Image source={{ uri: item.image }} style={tc.img} contentFit="cover" />
            <LinearGradient
              colors={["transparent", "rgba(15,10,20,0.9)"]}
              style={StyleSheet.absoluteFill}
              start={{ x: 0, y: 0.35 }}
              end={{ x: 0, y: 1 }}
            />
            {/* Badge */}
            {item.badge && (
              <View style={[tc.badge, { backgroundColor: "#FF6B35" }]}>
                <Text style={tc.badgeText}>{item.badge}</Text>
              </View>
            )}
            <View style={tc.content}>
              <Text style={tc.category}>{item.category.toUpperCase()}</Text>
              <Text style={tc.name} numberOfLines={2}>{item.name}</Text>
              <View style={tc.stars}>
                {[1,2,3,4,5].map((s) => (
                  <Feather key={s} name="star" size={13} color={s <= Math.round(item.rating) ? "#FFC107" : "#555"} />
                ))}
                {item.reviewCount !== "0" && (
                  <Text style={tc.reviewCount}>({item.reviewCount})</Text>
                )}
              </View>
              <View style={tc.priceRow}>
                <Text style={tc.price}>₵{item.price.toFixed(2)}</Text>
                {item.originalPrice && item.originalPrice > item.price && (
                  <Text style={tc.origPrice}>₵{item.originalPrice.toFixed(2)}</Text>
                )}
              </View>
              <View style={tc.actions}>
                <Pressable
                  onPress={() => addToCart(item, 1)}
                  style={tc.addBtn}
                >
                  <Feather name="shopping-cart" size={14} color="#FFF" />
                  <Text style={tc.addBtnText}>Add to Cart</Text>
                </Pressable>
                <Pressable
                  onPress={() => router.push({ pathname: "/product/[id]", params: { id: item.id } })}
                  style={tc.viewBtn}
                >
                  <Feather name="play" size={14} color="#FFF" />
                  <Text style={tc.viewBtnText}>View</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
      {/* Dots */}
      <View style={tc.dots}>
        {trending.map((_, i) => (
          <View
            key={i}
            style={[tc.dot, { backgroundColor: i === active ? "#E84040" : "#D0C4BB", width: i === active ? 18 : 6 }]}
          />
        ))}
      </View>
    </View>
  );
}

const tc = StyleSheet.create({
  card: { height: 300, borderRadius: 0, overflow: "hidden", position: "relative", marginHorizontal: 16, borderRadius: 18 },
  img: { width: "100%", height: "100%" },
  badge: { position: "absolute", top: 12, right: 12, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  badgeText: { color: "#FFF", fontSize: 10, fontWeight: "800" },
  content: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, gap: 6 },
  category: { color: "rgba(255,255,255,0.65)", fontSize: 10, fontWeight: "700", letterSpacing: 1.2 },
  name: { color: "#FFF", fontSize: 22, fontWeight: "800", lineHeight: 26 },
  stars: { flexDirection: "row", alignItems: "center", gap: 2 },
  reviewCount: { color: "rgba(255,255,255,0.6)", fontSize: 11, marginLeft: 4 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  price: { color: "#FFF", fontSize: 22, fontWeight: "800" },
  origPrice: { color: "rgba(255,255,255,0.5)", fontSize: 14, textDecorationLine: "line-through" },
  actions: { flexDirection: "row", gap: 10, marginTop: 4 },
  addBtn: { flex: 1, backgroundColor: "#E84040", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12, borderRadius: 10 },
  addBtnText: { color: "#FFF", fontSize: 14, fontWeight: "700" },
  viewBtn: { backgroundColor: "rgba(255,255,255,0.18)", flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  viewBtnText: { color: "#FFF", fontSize: 14, fontWeight: "700" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 5, marginTop: 12 },
  dot: { height: 5, borderRadius: 3 },
});

// ── Flash Deals Countdown ────────────────────────────────────────────────────
function FlashDeals() {
  const [secs, setSecs] = useState(15 * 3600 + 57 * 60 + 28);

  useEffect(() => {
    const id = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const h = String(Math.floor(secs / 3600)).padStart(2, "0");
  const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");

  return (
    <Pressable style={fd.wrap}>
      <LinearGradient
        colors={["#E84040", "#FF6B35"]}
        style={fd.inner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <View style={fd.left}>
          <Feather name="zap" size={16} color="#FFF" />
          <View>
            <Text style={fd.label}>Flash Deals</Text>
            <Text style={fd.sub}>Ending soon!</Text>
          </View>
        </View>
        <View style={fd.timer}>
          {[h, m, s].map((v, i) => (
            <React.Fragment key={i}>
              <View style={fd.box}><Text style={fd.boxText}>{v}</Text></View>
              {i < 2 && <Text style={fd.colon}>:</Text>}
            </React.Fragment>
          ))}
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const fd = StyleSheet.create({
  wrap: { marginHorizontal: 16, borderRadius: 14, overflow: "hidden" },
  inner: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16 },
  left: { flexDirection: "row", alignItems: "center", gap: 10 },
  label: { color: "#FFF", fontSize: 15, fontWeight: "800" },
  sub: { color: "rgba(255,255,255,0.75)", fontSize: 11 },
  timer: { flexDirection: "row", alignItems: "center", gap: 4 },
  box: { backgroundColor: "rgba(0,0,0,0.25)", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  boxText: { color: "#FFF", fontSize: 16, fontWeight: "800", minWidth: 22, textAlign: "center" },
  colon: { color: "#FFF", fontSize: 16, fontWeight: "800" },
});

// ── Main Home Screen ─────────────────────────────────────────────────────────
export default function HomeScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { totalItems } = useCart();
  const [search, setSearch] = useState("");

  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 90;

  const allProducts = PRODUCTS;
  const filtered = search
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      )
    : allProducts;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: topPad, backgroundColor: colors.background }]}>
        <View style={styles.headerRow}>
          <View style={styles.logoRow}>
            <Text style={styles.flame}>🔥</Text>
            <Text style={[styles.brandText, { color: colors.foreground }]}>
              DELIX COSMETICS
            </Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable
              onPress={() => router.push("/(tabs)/studio")}
              style={styles.aiMatchBtn}
            >
              <LinearGradient
                colors={["#7C3AED", "#A855F7"]}
                style={styles.aiMatchGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Feather name="zap" size={13} color="#FFF" />
                <Text style={styles.aiMatchText}>AI Match</Text>
              </LinearGradient>
            </Pressable>
            <Pressable style={styles.bellBtn}>
              <Feather name="bell" size={20} color={colors.foreground} />
            </Pressable>
          </View>
        </View>

        {/* Search bar */}
        <View style={[styles.searchBar, { backgroundColor: colors.secondary }]}>
          <Feather name="search" size={16} color={colors.mutedForeground} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search skincare products..."
            placeholderTextColor={colors.mutedForeground}
            style={[styles.searchInput, { color: colors.foreground }]}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")}>
              <Feather name="x" size={15} color={colors.mutedForeground} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {!search && (
          <>
            {/* Hero Carousel */}
            <HeroCarousel />

            {/* Trending Now */}
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleRow}>
                <Feather name="trending-up" size={16} color={colors.primary} />
                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                  Trending Now
                </Text>
              </View>
              <View style={[styles.top5Badge, { backgroundColor: colors.primary }]}>
                <Text style={styles.top5Text}>TOP 5</Text>
              </View>
            </View>

            <TrendingCard />

            {/* Flash Deals */}
            <View style={styles.sectionGap}>
              <FlashDeals />
            </View>
          </>
        )}

        {/* All Products grid */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            {search ? `Results for "${search}"` : "All Products"}
          </Text>
          <Text style={[styles.itemCount, { color: colors.primary }]}>
            {filtered.length} items
          </Text>
        </View>

        <View style={styles.grid}>
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
          {filtered.length === 0 && (
            <View style={styles.emptyWrap}>
              <Feather name="search" size={40} color={colors.mutedForeground} />
              <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
                No products found
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
    zIndex: 10,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  flame: { fontSize: 18 },
  brandText: {
    fontSize: 17,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  aiMatchBtn: {
    borderRadius: 20,
    overflow: "hidden",
  },
  aiMatchGrad: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  aiMatchText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "700",
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 24,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
    margin: 0,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 14,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  top5Badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  top5Text: {
    color: "#FFF",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
  },
  itemCount: {
    fontSize: 13,
    fontWeight: "700",
  },
  sectionGap: {
    marginTop: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 12,
    justifyContent: "space-between",
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 60,
    gap: 12,
    width: "100%",
  },
  emptyText: {
    fontSize: 15,
  },
});
