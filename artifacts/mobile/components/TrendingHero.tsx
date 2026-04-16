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
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const HERO_HEIGHT = 520;

interface Props {
  products: Product[];
  cartCount: number;
}

export function TrendingHero({ products, cartCount }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [active, setActive] = useState(0);
  const listRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top;

  const startAuto = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % products.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 4000);
  }, [products.length]);

  useEffect(() => {
    startAuto();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startAuto]);

  const handleScrollEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActive(idx);
    if (timerRef.current) clearInterval(timerRef.current);
    startAuto();
  };

  const current = products[active];
  const inCart = current ? isInCart(current.id) : false;
  const wishlisted = current ? isWishlisted(current.id) : false;

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={products}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push({ pathname: "/product/[id]", params: { id: item.id } })}
            style={{ width }}
          >
            <View style={styles.slide}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                contentFit="cover"
              />
              {/* Deep gradient from bottom for text legibility */}
              <LinearGradient
                colors={["transparent", "rgba(10,7,13,0.25)", "rgba(10,7,13,0.85)", "#0A070D"]}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0.3 }}
                end={{ x: 0, y: 1 }}
              />
            </View>
          </Pressable>
        )}
      />

      {/* Floating top bar — brand name + cart */}
      <View style={[styles.topBar, { paddingTop: topPad + 12 }]}>
        <View>
          <Text style={styles.brandNameSmall}>DELIX</Text>
          <Text style={styles.brandSub}>COSMETICS</Text>
        </View>
        <View style={styles.topBarRight}>
          <Pressable
            onPress={() => router.push("/(tabs)/cart")}
            style={styles.floatBtn}
          >
            <Feather name="shopping-bag" size={20} color="#FFF" />
            {cartCount > 0 && (
              <View style={[styles.floatBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.floatBadgeText}>{cartCount > 9 ? "9+" : cartCount}</Text>
              </View>
            )}
          </Pressable>
          <Pressable style={styles.floatBtn}>
            <Feather name="search" size={20} color="#FFF" onPress={() => router.push("/(tabs)/explore")} />
          </Pressable>
        </View>
      </View>

      {/* Product info at bottom of hero */}
      {current && (
        <View style={styles.bottomOverlay}>
          {/* Dots */}
          <View style={styles.dots}>
            {products.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: i === active ? colors.primary : "rgba(255,255,255,0.35)",
                    width: i === active ? 22 : 6,
                  },
                ]}
              />
            ))}
          </View>

          {/* Trending badge */}
          <View style={[styles.trendingBadge, { backgroundColor: colors.primary }]}>
            <Feather name="trending-up" size={11} color="#FFF" />
            <Text style={styles.trendingText}>TRENDING #{active + 1}</Text>
          </View>

          <Text style={styles.productBrand}>{current.brand}</Text>
          <Text style={styles.productName} numberOfLines={2}>{current.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.productPrice}>${current.price.toFixed(2)}</Text>
            {current.originalPrice && current.originalPrice > current.price && (
              <Text style={styles.originalPrice}>${current.originalPrice.toFixed(2)}</Text>
            )}
            <View style={styles.ratingPill}>
              <Feather name="star" size={11} color="#FBBF24" />
              <Text style={styles.ratingText}>{current.rating}</Text>
            </View>
          </View>

          <View style={styles.heroActions}>
            <Pressable
              onPress={() => router.push({ pathname: "/product/[id]", params: { id: current.id } })}
              style={styles.shopNowBtn}
            >
              <LinearGradient
                colors={["#E05FA5", "#FF8DC7"]}
                style={styles.shopNowGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.shopNowText}>Shop Now</Text>
                <Feather name="arrow-right" size={15} color="#FFF" />
              </LinearGradient>
            </Pressable>
            <Pressable
              onPress={() => toggleWishlist(current)}
              style={[
                styles.wishBtn,
                { backgroundColor: wishlisted ? colors.primary : "rgba(255,255,255,0.15)" },
              ]}
            >
              <Feather name="heart" size={18} color="#FFF" />
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: HERO_HEIGHT,
    position: "relative",
    backgroundColor: "#0A070D",
  },
  slide: {
    width,
    height: HERO_HEIGHT,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  brandNameSmall: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 6,
    lineHeight: 24,
  },
  brandSub: {
    fontSize: 9,
    fontWeight: "300",
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 5,
    marginTop: 1,
  },
  topBarRight: {
    flexDirection: "row",
    gap: 10,
    marginTop: 2,
  },
  floatBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  floatBadge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  floatBadgeText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "800",
  },
  bottomOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 8,
  },
  dots: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    marginBottom: 8,
  },
  dot: {
    height: 5,
    borderRadius: 3,
  },
  trendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  trendingText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  productBrand: {
    fontSize: 12,
    fontWeight: "700",
    color: "rgba(255,255,255,0.65)",
    letterSpacing: 2,
  },
  productName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  productPrice: {
    fontSize: 22,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  originalPrice: {
    fontSize: 15,
    color: "rgba(255,255,255,0.5)",
    textDecorationLine: "line-through",
  },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    marginLeft: 4,
  },
  ratingText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  heroActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  shopNowBtn: {
    flex: 1,
    borderRadius: 14,
    overflow: "hidden",
  },
  shopNowGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    gap: 6,
  },
  shopNowText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "700",
  },
  wishBtn: {
    width: 50,
    height: 50,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
});
