import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Platform,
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
  horizontal?: boolean;
}

export function ProductCard({ product, style, horizontal }: Props) {
  const colors = useColors();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [imgError, setImgError] = useState(false);

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);

  const handlePress = () => {
    router.push({ pathname: "/product/[id]", params: { id: product.id } });
  };

  const handleAddToCart = (e: any) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e: any) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (horizontal) {
    return (
      <Pressable
        onPress={handlePress}
        style={[
          styles.horizontal,
          { backgroundColor: colors.card, borderColor: colors.border },
          style,
        ]}
      >
        <Image
          source={{ uri: product.image }}
          style={styles.horizontalImage}
          contentFit="cover"
        />
        <View style={styles.horizontalContent}>
          <Text style={[styles.brand, { color: colors.primary }]}>
            {product.brand}
          </Text>
          <Text
            style={[styles.name, { color: colors.foreground }]}
            numberOfLines={2}
          >
            {product.name}
          </Text>
          <View style={styles.ratingRow}>
            <Feather name="star" size={12} color="#FBBF24" />
            <Text style={[styles.rating, { color: colors.mutedForeground }]}>
              {product.rating} ({product.reviews})
            </Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.foreground }]}>
              ${product.price.toFixed(2)}
            </Text>
            {product.originalPrice && product.originalPrice > product.price && (
              <Text
                style={[styles.original, { color: colors.mutedForeground }]}
              >
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>
        </View>
        <Pressable onPress={handleWishlist} style={styles.wishlistBtnH}>
          <Feather
            name="heart"
            size={18}
            color={wishlisted ? colors.primary : colors.mutedForeground}
          />
        </Pressable>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          width: CARD_WIDTH,
        },
        style,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="cover"
          onError={() => setImgError(true)}
        />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.4)"]}
          style={StyleSheet.absoluteFill}
        />
        {product.discount ? (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>-{product.discount}%</Text>
          </View>
        ) : product.isNew ? (
          <View style={[styles.badge, { backgroundColor: "#10B981" }]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        ) : null}
        <Pressable onPress={handleWishlist} style={styles.wishlistBtn}>
          <Feather
            name="heart"
            size={16}
            color={wishlisted ? colors.primary : "#FFF"}
          />
        </Pressable>
        {Platform.OS !== "web" && (
          <Pressable
            onPress={handleAddToCart}
            style={[
              styles.addBtn,
              { backgroundColor: inCart ? colors.success : colors.primary },
            ]}
          >
            <Feather
              name={inCart ? "check" : "shopping-bag"}
              size={14}
              color="#FFF"
            />
          </Pressable>
        )}
      </View>
      <View style={styles.info}>
        <Text
          style={[styles.cardBrand, { color: colors.primary }]}
          numberOfLines={1}
        >
          {product.brand}
        </Text>
        <Text
          style={[styles.cardName, { color: colors.foreground }]}
          numberOfLines={2}
        >
          {product.name}
        </Text>
        <View style={styles.cardBottom}>
          <Text style={[styles.cardPrice, { color: colors.foreground }]}>
            ${product.price.toFixed(2)}
          </Text>
          <View style={styles.starRow}>
            <Feather name="star" size={11} color="#FBBF24" />
            <Text style={[styles.cardRating, { color: colors.mutedForeground }]}>
              {product.rating}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    marginBottom: 12,
  },
  imageContainer: {
    position: "relative",
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  wishlistBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  addBtn: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    padding: 12,
  },
  cardBrand: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 2,
  },
  cardName: {
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 18,
    marginBottom: 6,
  },
  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: "700",
  },
  starRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  cardRating: {
    fontSize: 12,
  },
  // Horizontal card
  horizontal: {
    flexDirection: "row",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    marginBottom: 12,
  },
  horizontalImage: {
    width: 110,
    height: 110,
  },
  horizontalContent: {
    flex: 1,
    padding: 12,
    justifyContent: "center",
  },
  brand: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 2,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 19,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 6,
  },
  rating: {
    fontSize: 12,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
  },
  original: {
    fontSize: 13,
    textDecorationLine: "line-through",
  },
  wishlistBtnH: {
    justifyContent: "center",
    paddingRight: 12,
  },
});
