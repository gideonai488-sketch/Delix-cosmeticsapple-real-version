import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";

export default function CartScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity, clearCart } =
    useCart();

  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  const handleCheckout = () => {
    if (items.length === 0) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push("/checkout");
  };

  const handleClear = () => {
    Alert.alert("Clear Cart", "Remove all items?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: clearCart },
    ]);
  };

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
          Cart ({totalItems})
        </Text>
        {items.length > 0 && (
          <Pressable onPress={handleClear}>
            <Text style={[styles.clearText, { color: colors.primary }]}>
              Clear all
            </Text>
          </Pressable>
        )}
      </View>

      {items.length === 0 ? (
        <View style={styles.empty}>
          <View style={[styles.emptyIcon, { backgroundColor: colors.secondary }]}>
            <Feather name="shopping-cart" size={48} color={colors.mutedForeground} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
            Your cart is empty
          </Text>
          <Text style={[styles.emptySub, { color: colors.mutedForeground }]}>
            Discover amazing products and add them to your cart
          </Text>
          <Pressable
            onPress={() => router.push("/(tabs)/explore")}
            style={[styles.shopBtn, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.shopBtnText}>Start Shopping</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 20, paddingBottom: bottomPad + 140 }}
          >
            {items.map((item) => (
              <View
                key={item.product.id}
                style={[
                  styles.cartItem,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Image
                  source={{ uri: item.product.image }}
                  style={styles.itemImage}
                  contentFit="cover"
                />
                <View style={styles.itemInfo}>
                  <Text
                    style={[styles.itemBrand, { color: colors.primary }]}
                    numberOfLines={1}
                  >
                    {item.product.brand}
                  </Text>
                  <Text
                    style={[styles.itemName, { color: colors.foreground }]}
                    numberOfLines={2}
                  >
                    {item.product.name}
                  </Text>
                  {item.selectedSize && (
                    <Text
                      style={[
                        styles.itemVariant,
                        { color: colors.mutedForeground },
                      ]}
                    >
                      Size: {item.selectedSize}
                    </Text>
                  )}
                  <View style={styles.itemBottom}>
                    <Text style={[styles.itemPrice, { color: colors.foreground }]}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </Text>
                    <View style={styles.qtyControl}>
                      <Pressable
                        onPress={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        style={[
                          styles.qtyBtn,
                          { backgroundColor: colors.secondary },
                        ]}
                      >
                        <Feather
                          name="minus"
                          size={14}
                          color={colors.foreground}
                        />
                      </Pressable>
                      <Text
                        style={[styles.qtyText, { color: colors.foreground }]}
                      >
                        {item.quantity}
                      </Text>
                      <Pressable
                        onPress={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        style={[
                          styles.qtyBtn,
                          { backgroundColor: colors.secondary },
                        ]}
                      >
                        <Feather
                          name="plus"
                          size={14}
                          color={colors.foreground}
                        />
                      </Pressable>
                    </View>
                  </View>
                </View>
                <Pressable
                  onPress={() => removeFromCart(item.product.id)}
                  style={styles.removeBtn}
                >
                  <Feather name="x" size={18} color={colors.mutedForeground} />
                </Pressable>
              </View>
            ))}

            {/* Summary */}
            <View
              style={[
                styles.summary,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.summaryTitle, { color: colors.foreground }]}>
                Order Summary
              </Text>
              {[
                { label: "Subtotal", value: `$${totalPrice.toFixed(2)}` },
                {
                  label: "Shipping",
                  value: shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`,
                },
                { label: "Tax (8%)", value: `$${tax.toFixed(2)}` },
              ].map(({ label, value }) => (
                <View key={label} style={styles.summaryRow}>
                  <Text
                    style={[styles.summaryLabel, { color: colors.mutedForeground }]}
                  >
                    {label}
                  </Text>
                  <Text
                    style={[styles.summaryValue, { color: colors.foreground }]}
                  >
                    {value}
                  </Text>
                </View>
              ))}
              <View
                style={[styles.summaryDivider, { backgroundColor: colors.border }]}
              />
              <View style={styles.summaryRow}>
                <Text style={[styles.totalLabel, { color: colors.foreground }]}>
                  Total
                </Text>
                <Text style={[styles.totalValue, { color: colors.primary }]}>
                  ${total.toFixed(2)}
                </Text>
              </View>
              {shipping === 0 && (
                <View
                  style={[
                    styles.freeBadge,
                    { backgroundColor: colors.success + "22" },
                  ]}
                >
                  <Feather name="check-circle" size={14} color={colors.success} />
                  <Text style={[styles.freeText, { color: colors.success }]}>
                    Free shipping applied!
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>

          {/* Checkout Button */}
          <View
            style={[
              styles.checkoutBar,
              {
                backgroundColor: colors.background,
                borderTopColor: colors.border,
                paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 8,
              },
            ]}
          >
            <Pressable
              onPress={handleCheckout}
              style={({ pressed }) => [
                styles.checkoutBtn,
                pressed && { opacity: 0.85 },
              ]}
            >
              <LinearGradient
                colors={["#FF3A5C", "#FF6B6B"]}
                style={styles.checkoutGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.checkoutText}>
                  Checkout · ${total.toFixed(2)}
                </Text>
                <Feather name="arrow-right" size={18} color="#FFF" />
              </LinearGradient>
            </Pressable>
          </View>
        </>
      )}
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
  title: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  clearText: { fontSize: 13, fontWeight: "600" },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: { fontSize: 20, fontWeight: "700" },
  emptySub: { fontSize: 14, textAlign: "center", lineHeight: 20 },
  shopBtn: {
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 8,
  },
  shopBtnText: { color: "#FFF", fontSize: 15, fontWeight: "700" },
  cartItem: {
    flexDirection: "row",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    marginBottom: 12,
  },
  itemImage: {
    width: 100,
    height: 100,
  },
  itemInfo: {
    flex: 1,
    padding: 12,
  },
  itemBrand: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 2,
  },
  itemName: { fontSize: 14, fontWeight: "600", lineHeight: 19, marginBottom: 4 },
  itemVariant: { fontSize: 12, marginBottom: 8 },
  itemBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemPrice: { fontSize: 16, fontWeight: "700" },
  qtyControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  qtyText: { fontSize: 15, fontWeight: "600", minWidth: 20, textAlign: "center" },
  removeBtn: {
    padding: 12,
    justifyContent: "flex-start",
  },
  summary: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginTop: 8,
    gap: 12,
  },
  summaryTitle: { fontSize: 16, fontWeight: "700", marginBottom: 4 },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: { fontSize: 14 },
  summaryValue: { fontSize: 14, fontWeight: "500" },
  summaryDivider: { height: 1 },
  totalLabel: { fontSize: 16, fontWeight: "700" },
  totalValue: { fontSize: 20, fontWeight: "800" },
  freeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 10,
    borderRadius: 10,
  },
  freeText: { fontSize: 13, fontWeight: "600" },
  checkoutBar: {
    position: "absolute",
    bottom: 60,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  checkoutBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#FF3A5C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  checkoutGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 17,
    gap: 8,
  },
  checkoutText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
