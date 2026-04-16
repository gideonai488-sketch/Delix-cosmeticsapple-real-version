import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { PRODUCTS } from "@/data/products";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [addedAnim] = useState(new Animated.Value(1));

  if (!product) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.foreground }}>Product not found</Text>
      </View>
    );
  }

  const inCart = isInCart(product.id);
  const wishlisted = isWishlisted(product.id);
  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleAddToCart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addToCart(product, 1, selectedSize, selectedColor);
    Animated.sequence([
      Animated.timing(addedAnim, {
        toValue: 0.92,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.spring(addedAnim, {
        toValue: 1,
        tension: 200,
        friction: 10,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + bottomPad }}
      >
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            contentFit="cover"
          />
          <LinearGradient
            colors={["rgba(0,0,0,0.4)", "transparent"]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.4 }}
          />
          {/* Back Button */}
          <Pressable
            onPress={() => router.back()}
            style={[
              styles.backBtn,
              { top: topPad, backgroundColor: "rgba(0,0,0,0.3)" },
            ]}
          >
            <Feather name="arrow-left" size={22} color="#FFF" />
          </Pressable>
          {/* Wishlist */}
          <Pressable
            onPress={() => toggleWishlist(product)}
            style={[
              styles.wishBtn,
              {
                top: topPad,
                backgroundColor: wishlisted
                  ? colors.primary
                  : "rgba(0,0,0,0.3)",
              },
            ]}
          >
            <Feather
              name="heart"
              size={20}
              color={wishlisted ? "#FFF" : "#FFF"}
            />
          </Pressable>
          {/* Badges */}
          {product.discount && (
            <View style={[styles.discountBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.discountText}>-{product.discount}%</Text>
            </View>
          )}
        </View>

        <View style={[styles.content, { backgroundColor: colors.background }]}>
          {/* Brand & Name */}
          <View style={styles.productHeader}>
            <View style={styles.productHeaderLeft}>
              <Text style={[styles.brand, { color: colors.primary }]}>
                {product.brand}
              </Text>
              <Text style={[styles.productName, { color: colors.foreground }]}>
                {product.name}
              </Text>
            </View>
            <View style={styles.ratingBadge}>
              <Feather name="star" size={14} color="#FBBF24" />
              <Text style={[styles.rating, { color: colors.foreground }]}>
                {product.rating}
              </Text>
            </View>
          </View>

          {/* Price */}
          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.foreground }]}>
              ${product.price.toFixed(2)}
            </Text>
            {product.originalPrice && product.originalPrice > product.price && (
              <Text style={[styles.originalPrice, { color: colors.mutedForeground }]}>
                ${product.originalPrice.toFixed(2)}
              </Text>
            )}
            <Text style={[styles.reviewCount, { color: colors.mutedForeground }]}>
              ({product.reviews} reviews)
            </Text>
          </View>

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <View style={styles.optionSection}>
              <Text style={[styles.optionTitle, { color: colors.foreground }]}>
                Size
              </Text>
              <View style={styles.optionRow}>
                {product.sizes.map((size) => (
                  <Pressable
                    key={size}
                    onPress={() => setSelectedSize(size)}
                    style={[
                      styles.sizeChip,
                      {
                        backgroundColor:
                          selectedSize === size ? colors.primary : colors.secondary,
                        borderColor:
                          selectedSize === size ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.sizeText,
                        {
                          color:
                            selectedSize === size ? "#FFF" : colors.foreground,
                        },
                      ]}
                    >
                      {size}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <View style={styles.optionSection}>
              <Text style={[styles.optionTitle, { color: colors.foreground }]}>
                Color:{" "}
                <Text style={{ color: colors.mutedForeground }}>
                  {selectedColor}
                </Text>
              </Text>
              <View style={styles.optionRow}>
                {product.colors.map((color) => (
                  <Pressable
                    key={color}
                    onPress={() => setSelectedColor(color)}
                    style={[
                      styles.colorChip,
                      {
                        backgroundColor:
                          selectedColor === color ? colors.primary : colors.secondary,
                        borderColor:
                          selectedColor === color ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.colorText,
                        {
                          color:
                            selectedColor === color ? "#FFF" : colors.foreground,
                        },
                      ]}
                    >
                      {color}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Description */}
          <View style={styles.descSection}>
            <Text style={[styles.optionTitle, { color: colors.foreground }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: colors.mutedForeground }]}>
              {product.description}
            </Text>
          </View>

          {/* Tags */}
          {product.tags && (
            <View style={styles.tagsRow}>
              {product.tags.map((tag) => (
                <View
                  key={tag}
                  style={[
                    styles.tag,
                    { backgroundColor: colors.secondary, borderColor: colors.border },
                  ]}
                >
                  <Text style={[styles.tagText, { color: colors.mutedForeground }]}>
                    #{tag}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Delivery info */}
          <View
            style={[
              styles.deliveryInfo,
              { backgroundColor: colors.secondary, borderColor: colors.border },
            ]}
          >
            {[
              { icon: "truck", text: "Free delivery on orders over $100" },
              { icon: "rotate-ccw", text: "30-day easy returns" },
              { icon: "shield", text: "Authenticity guaranteed" },
            ].map(({ icon, text }) => (
              <View key={icon} style={styles.deliveryRow}>
                <Feather name={icon as any} size={16} color={colors.primary} />
                <Text style={[styles.deliveryText, { color: colors.foreground }]}>
                  {text}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={[
          styles.bottomBar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: Platform.OS === "web" ? 34 : bottomPad + 8,
          },
        ]}
      >
        <Pressable
          onPress={() => {
            toggleWishlist(product);
          }}
          style={[
            styles.wishlistBarBtn,
            {
              backgroundColor: wishlisted ? colors.primary + "22" : colors.secondary,
              borderColor: wishlisted ? colors.primary : colors.border,
            },
          ]}
        >
          <Feather
            name="heart"
            size={22}
            color={wishlisted ? colors.primary : colors.mutedForeground}
          />
        </Pressable>
        <Animated.View
          style={[styles.addBtnWrap, { transform: [{ scale: addedAnim }] }]}
        >
          <Pressable
            onPress={handleAddToCart}
            style={({ pressed }) => [
              styles.addBtn,
              pressed && { opacity: 0.85 },
            ]}
          >
            <LinearGradient
              colors={inCart ? ["#10B981", "#34D399"] : ["#FF3A5C", "#FF6B6B"]}
              style={styles.addGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Feather
                name={inCart ? "check" : "shopping-bag"}
                size={18}
                color="#FFF"
              />
              <Text style={styles.addBtnText}>
                {inCart ? "Added to Cart" : "Add to Cart"}
              </Text>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  notFound: { flex: 1, justifyContent: "center", alignItems: "center" },
  imageContainer: {
    height: 400,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  backBtn: {
    position: "absolute",
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  wishBtn: {
    position: "absolute",
    right: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },
  discountBadge: {
    position: "absolute",
    bottom: 16,
    left: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  discountText: {
    color: "#FFF",
    fontSize: 13,
    fontWeight: "700",
  },
  content: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -24,
    padding: 24,
    gap: 20,
  },
  productHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  productHeaderLeft: { flex: 1, gap: 4 },
  brand: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  productName: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.3,
    lineHeight: 30,
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FBBF2422",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  rating: { fontSize: 14, fontWeight: "700" },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  price: {
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: -0.5,
  },
  originalPrice: {
    fontSize: 18,
    textDecorationLine: "line-through",
  },
  reviewCount: {
    fontSize: 13,
    marginLeft: 4,
  },
  optionSection: { gap: 10 },
  optionTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  sizeChip: {
    minWidth: 48,
    height: 40,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
    borderWidth: 1,
  },
  sizeText: { fontSize: 14, fontWeight: "600" },
  colorChip: {
    paddingHorizontal: 14,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  colorText: { fontSize: 13, fontWeight: "600" },
  descSection: { gap: 8 },
  description: {
    fontSize: 15,
    lineHeight: 24,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  tagText: { fontSize: 12, fontWeight: "500" },
  deliveryInfo: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  deliveryText: {
    fontSize: 14,
    fontWeight: "500",
  },
  bottomBar: {
    position: "absolute",
    bottom: 60,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  wishlistBarBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  addBtnWrap: { flex: 1 },
  addBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#FF3A5C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  addGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 8,
  },
  addBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
