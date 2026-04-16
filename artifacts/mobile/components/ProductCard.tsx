import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Product } from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

interface Props {
  product: Product;
  style?: object;
}

function StarRating({ rating, count }: { rating: number; count: string }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={sr.row}>
      {stars.map((s) => (
        <Feather
          key={s}
          name="star"
          size={11}
          color={s <= Math.round(rating) ? "#FFC107" : "#E0E0E0"}
        />
      ))}
      {count !== "0" && (
        <Text style={sr.count}>({count})</Text>
      )}
    </View>
  );
}

const sr = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 2 },
  count: { fontSize: 10, color: "#999", marginLeft: 2 },
});

export function ProductCard({ product, style }: Props) {
  const colors = useColors();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);

  const handlePress = () => {
    router.push({ pathname: "/product/[id]", params: { id: product.id } });
  };

  const handleAddToCart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    addToCart(product, 1);
  };

  const handleWishlist = () => {
    Haptics.selectionAsync();
    toggleWishlist(product);
  };

  const badgeText = product.badge || (product.discount ? `${product.discount}% OFF` : product.isNew ? "NEW" : null);
  const isBadgeLong = badgeText && badgeText.length > 8;
  const badgeBg = badgeText === "BEST VALUE"
    ? "#FF6B35"
    : badgeText === "BESTSELLER"
    ? "#FF6B35"
    : badgeText?.includes("FORMULATION")
    ? "#FF6B35"
    : colors.primary;

  const savings = product.originalPrice && product.originalPrice > product.price
    ? (product.originalPrice - product.price).toFixed(2)
    : null;

  return (
    <Pressable
      onPress={handlePress}
      style={[styles.card, { width: CARD_WIDTH }, style]}
    >
      {/* Image area */}
      <View style={styles.imageWrap}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="cover"
        />

        {/* Top-left discount/label badge */}
        {badgeText && (
          <View style={[styles.topLeftBadge, { backgroundColor: badgeBg }]}>
            <Text style={[styles.topLeftBadgeText, isBadgeLong && { fontSize: 7 }]} numberOfLines={1}>
              {badgeText}
            </Text>
          </View>
        )}

        {/* Top-right: discount % pill + heart */}
        <View style={styles.topRight}>
          {product.discount ? (
            <View style={styles.discountPill}>
              <Text style={styles.discountPillText}>-{product.discount}%</Text>
            </View>
          ) : null}
          <Pressable onPress={handleWishlist} style={styles.heartBtn} hitSlop={8}>
            <Feather name="heart" size={14} color={wishlisted ? colors.primary : "#555"} />
          </Pressable>
        </View>

        {/* Viewers badge */}
        {product.viewers && product.viewers > 0 ? (
          <View style={styles.viewersBadge}>
            <View style={styles.viewersDot} />
            <Text style={styles.viewersText}>{product.viewers} viewing</Text>
          </View>
        ) : null}
      </View>

      {/* Info area */}
      <View style={styles.info}>
        <Text style={styles.category}>{product.category.toUpperCase()}</Text>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>

        <StarRating rating={product.rating} count={product.reviewCount} />

        <View style={styles.priceRow}>
          <Text style={[styles.price, { color: colors.primary }]}>
            ₵{product.price.toFixed(2)}
          </Text>
          {product.originalPrice && product.originalPrice > product.price && (
            <Text style={styles.originalPrice}>₵{product.originalPrice.toFixed(2)}</Text>
          )}
        </View>

        <Pressable
          onPress={handleAddToCart}
          style={[
            styles.addBtn,
            { backgroundColor: inCart ? colors.success : colors.primary },
          ]}
        >
          <Feather name={inCart ? "check" : "shopping-cart"} size={13} color="#FFF" />
          <Text style={styles.addBtnText}>{inCart ? "Added" : "Add"}</Text>
        </Pressable>

        {savings && (
          <View style={styles.savingsBadge}>
            <Feather name="zap" size={10} color="#F59E0B" />
            <Text style={styles.savingsText} numberOfLines={1}>
              Save ₵{savings} · Limited offer
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  imageWrap: {
    height: 160,
    position: "relative",
    backgroundColor: "#F5F5F5",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  topLeftBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    maxWidth: 90,
  },
  topLeftBadgeText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  topRight: {
    position: "absolute",
    top: 8,
    right: 8,
    alignItems: "center",
    gap: 6,
  },
  discountPill: {
    backgroundColor: "#22C55E",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
  },
  discountPillText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "800",
  },
  heartBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  viewersBadge: {
    position: "absolute",
    bottom: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(30,30,30,0.75)",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 20,
  },
  viewersDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#22C55E",
  },
  viewersText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "600",
  },
  info: {
    padding: 10,
    gap: 5,
  },
  category: {
    fontSize: 9,
    color: "#999",
    fontWeight: "600",
    letterSpacing: 0.8,
  },
  name: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1A1A1A",
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  price: {
    fontSize: 16,
    fontWeight: "800",
  },
  originalPrice: {
    fontSize: 12,
    color: "#AAAAAA",
    textDecorationLine: "line-through",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    paddingVertical: 9,
    borderRadius: 10,
    marginTop: 2,
  },
  addBtnText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "700",
  },
  savingsBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFFBEB",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  savingsText: {
    fontSize: 9,
    color: "#92400E",
    fontWeight: "600",
    flex: 1,
  },
});
