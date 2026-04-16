import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";

type Step = "shipping" | "payment" | "review";

const STEPS: Step[] = ["shipping", "payment", "review"];

export default function CheckoutScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<Step>("shipping");
  const [loading, setLoading] = useState(false);
  const [placed, setPlaced] = useState(false);

  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "United States",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
  });

  const shippingFee = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shippingFee + tax;

  const stepIndex = STEPS.indexOf(step);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (step === "shipping") setStep("payment");
    else if (step === "payment") setStep("review");
  };

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (step === "payment") setStep("shipping");
    else if (step === "review") setStep("payment");
    else router.back();
  };

  const handlePlaceOrder = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    setLoading(false);
    setPlaced(true);
  };

  if (placed) {
    return (
      <View
        style={[styles.root, { backgroundColor: colors.background, paddingBottom: bottomPad }]}
      >
        <View style={styles.successContainer}>
          <LinearGradient
            colors={["#10B981", "#34D399"]}
            style={styles.successIcon}
          >
            <Feather name="check" size={48} color="#FFF" />
          </LinearGradient>
          <Text style={[styles.successTitle, { color: colors.foreground }]}>
            Order Placed!
          </Text>
          <Text style={[styles.successSub, { color: colors.mutedForeground }]}>
            Your order has been placed successfully. You'll receive a confirmation
            email shortly.
          </Text>
          <View style={styles.orderNumberBox}>
            <Text style={[styles.orderLabel, { color: colors.mutedForeground }]}>
              Order Number
            </Text>
            <Text style={[styles.orderNumber, { color: colors.foreground }]}>
              #ORD-{Date.now().toString().slice(-8)}
            </Text>
          </View>
          <Pressable
            onPress={() => router.replace("/(tabs)/home")}
            style={[styles.continueShopping, { backgroundColor: colors.primary }]}
          >
            <Text style={styles.continueText}>Continue Shopping</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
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
        <Pressable onPress={handleBack} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>Checkout</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Step indicator */}
      <View style={[styles.stepper, { borderBottomColor: colors.border }]}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <View style={styles.stepItem}>
              <View
                style={[
                  styles.stepCircle,
                  {
                    backgroundColor:
                      i <= stepIndex ? colors.primary : colors.secondary,
                    borderColor:
                      i <= stepIndex ? colors.primary : colors.border,
                  },
                ]}
              >
                {i < stepIndex ? (
                  <Feather name="check" size={12} color="#FFF" />
                ) : (
                  <Text
                    style={[
                      styles.stepNum,
                      { color: i <= stepIndex ? "#FFF" : colors.mutedForeground },
                    ]}
                  >
                    {i + 1}
                  </Text>
                )}
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  {
                    color:
                      i <= stepIndex ? colors.primary : colors.mutedForeground,
                    fontWeight: i === stepIndex ? "700" : "400",
                  },
                ]}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </View>
            {i < STEPS.length - 1 && (
              <View
                style={[
                  styles.stepLine,
                  {
                    backgroundColor:
                      i < stepIndex ? colors.primary : colors.border,
                  },
                ]}
              />
            )}
          </React.Fragment>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 + bottomPad }}
        keyboardShouldPersistTaps="handled"
      >
        {/* SHIPPING FORM */}
        {step === "shipping" && (
          <View style={styles.formSection}>
            <Text style={[styles.formTitle, { color: colors.foreground }]}>
              Shipping Address
            </Text>
            {[
              { label: "Full Name", key: "name", placeholder: "John Doe" },
              { label: "Address", key: "address", placeholder: "123 Main St" },
              { label: "City", key: "city", placeholder: "New York" },
              { label: "State", key: "state", placeholder: "NY" },
              { label: "ZIP Code", key: "zip", placeholder: "10001" },
            ].map(({ label, key, placeholder }) => (
              <View key={key} style={styles.field}>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>
                  {label}
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.secondary,
                      borderColor: colors.border,
                      color: colors.foreground,
                    },
                  ]}
                  placeholder={placeholder}
                  placeholderTextColor={colors.mutedForeground}
                  value={(shipping as any)[key]}
                  onChangeText={(t) =>
                    setShipping((prev) => ({ ...prev, [key]: t }))
                  }
                />
              </View>
            ))}
          </View>
        )}

        {/* PAYMENT FORM */}
        {step === "payment" && (
          <View style={styles.formSection}>
            <Text style={[styles.formTitle, { color: colors.foreground }]}>
              Payment Details
            </Text>
            <View
              style={[
                styles.cardPreview,
                { backgroundColor: "#1A1A2E" },
              ]}
            >
              <LinearGradient
                colors={["#E05FA533", "#A78BFA33"]}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              />
              <View style={styles.cardChip}>
                <Feather name="credit-card" size={28} color="#FBBF24" />
              </View>
              <Text style={styles.cardNumberPreview}>
                {payment.cardNumber
                  ? payment.cardNumber.replace(/(\d{4})/g, "$1 ").trim()
                  : "•••• •••• •••• ••••"}
              </Text>
              <View style={styles.cardPreviewBottom}>
                <View>
                  <Text style={styles.cardPreviewLabel}>CARDHOLDER</Text>
                  <Text style={styles.cardPreviewValue}>
                    {payment.cardName || "YOUR NAME"}
                  </Text>
                </View>
                <View>
                  <Text style={styles.cardPreviewLabel}>EXPIRES</Text>
                  <Text style={styles.cardPreviewValue}>
                    {payment.expiry || "MM/YY"}
                  </Text>
                </View>
              </View>
            </View>

            {[
              {
                label: "Card Number",
                key: "cardNumber",
                placeholder: "1234 5678 9012 3456",
                keyboard: "numeric" as const,
                maxLen: 16,
              },
              {
                label: "Cardholder Name",
                key: "cardName",
                placeholder: "John Doe",
                keyboard: "default" as const,
                maxLen: 40,
              },
            ].map(({ label, key, placeholder, keyboard, maxLen }) => (
              <View key={key} style={styles.field}>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>
                  {label}
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.secondary,
                      borderColor: colors.border,
                      color: colors.foreground,
                    },
                  ]}
                  placeholder={placeholder}
                  placeholderTextColor={colors.mutedForeground}
                  value={(payment as any)[key]}
                  onChangeText={(t) =>
                    setPayment((prev) => ({ ...prev, [key]: t }))
                  }
                  keyboardType={keyboard}
                  maxLength={maxLen}
                />
              </View>
            ))}
            <View style={styles.rowFields}>
              {[
                {
                  label: "Expiry",
                  key: "expiry",
                  placeholder: "MM/YY",
                  maxLen: 5,
                },
                { label: "CVV", key: "cvv", placeholder: "•••", maxLen: 4 },
              ].map(({ label, key, placeholder, maxLen }) => (
                <View key={key} style={[styles.field, { flex: 1 }]}>
                  <Text style={[styles.label, { color: colors.mutedForeground }]}>
                    {label}
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: colors.secondary,
                        borderColor: colors.border,
                        color: colors.foreground,
                      },
                    ]}
                    placeholder={placeholder}
                    placeholderTextColor={colors.mutedForeground}
                    value={(payment as any)[key]}
                    onChangeText={(t) =>
                      setPayment((prev) => ({ ...prev, [key]: t }))
                    }
                    keyboardType="numeric"
                    maxLength={maxLen}
                    secureTextEntry={key === "cvv"}
                  />
                </View>
              ))}
            </View>
          </View>
        )}

        {/* REVIEW */}
        {step === "review" && (
          <View style={styles.formSection}>
            <Text style={[styles.formTitle, { color: colors.foreground }]}>
              Review Order
            </Text>

            {/* Items */}
            {items.map((item) => (
              <View
                key={item.product.id}
                style={[
                  styles.reviewItem,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[styles.reviewItemName, { color: colors.foreground }]}
                  numberOfLines={1}
                >
                  {item.product.name}
                </Text>
                <Text
                  style={[
                    styles.reviewItemQty,
                    { color: colors.mutedForeground },
                  ]}
                >
                  x{item.quantity}
                </Text>
                <Text style={[styles.reviewItemPrice, { color: colors.foreground }]}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}

            {/* Totals */}
            <View
              style={[
                styles.totalBox,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              {[
                { label: "Subtotal", val: `$${totalPrice.toFixed(2)}` },
                {
                  label: "Shipping",
                  val: shippingFee === 0 ? "Free" : `$${shippingFee.toFixed(2)}`,
                },
                { label: "Tax", val: `$${tax.toFixed(2)}` },
              ].map(({ label, val }) => (
                <View key={label} style={styles.totalRow}>
                  <Text
                    style={[styles.totalRowLabel, { color: colors.mutedForeground }]}
                  >
                    {label}
                  </Text>
                  <Text
                    style={[styles.totalRowVal, { color: colors.foreground }]}
                  >
                    {val}
                  </Text>
                </View>
              ))}
              <View
                style={[styles.totalDivider, { backgroundColor: colors.border }]}
              />
              <View style={styles.totalRow}>
                <Text style={[styles.grandLabel, { color: colors.foreground }]}>
                  Total
                </Text>
                <Text style={[styles.grandValue, { color: colors.primary }]}>
                  ${total.toFixed(2)}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom Button */}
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
          onPress={step === "review" ? handlePlaceOrder : handleNext}
          disabled={loading}
          style={({ pressed }) => [
            styles.nextBtn,
            pressed && { opacity: 0.85 },
          ]}
        >
          <LinearGradient
            colors={
              step === "review"
                ? ["#10B981", "#34D399"]
                : ["#E05FA5", "#FF8DC7"]
            }
            style={styles.nextGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <>
                <Text style={styles.nextText}>
                  {step === "review" ? "Place Order" : "Continue"}
                </Text>
                <Feather
                  name={step === "review" ? "check" : "arrow-right"}
                  size={18}
                  color="#FFF"
                />
              </>
            )}
          </LinearGradient>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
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
  backBtn: { padding: 4 },
  title: { fontSize: 18, fontWeight: "700" },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  stepItem: { alignItems: "center", gap: 4 },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
  stepNum: { fontSize: 12, fontWeight: "700" },
  stepLabel: { fontSize: 11 },
  stepLine: { flex: 1, height: 1, marginBottom: 16, marginHorizontal: 4 },
  formSection: { gap: 16 },
  formTitle: { fontSize: 20, fontWeight: "800", marginBottom: 4 },
  field: { gap: 6 },
  label: { fontSize: 12, fontWeight: "600", letterSpacing: 0.3 },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 50,
    fontSize: 16,
  },
  rowFields: { flexDirection: "row", gap: 12 },
  cardPreview: {
    borderRadius: 20,
    padding: 20,
    height: 160,
    overflow: "hidden",
    gap: 12,
    marginBottom: 8,
  },
  cardChip: { alignSelf: "flex-start" },
  cardNumberPreview: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 2,
    flex: 1,
    textAlignVertical: "center",
  },
  cardPreviewBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardPreviewLabel: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  cardPreviewValue: {
    color: "#FFF",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
  },
  reviewItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  reviewItemName: { flex: 1, fontSize: 14, fontWeight: "600" },
  reviewItemQty: { fontSize: 13 },
  reviewItemPrice: { fontSize: 14, fontWeight: "700" },
  totalBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalRowLabel: { fontSize: 14 },
  totalRowVal: { fontSize: 14, fontWeight: "500" },
  totalDivider: { height: 1 },
  grandLabel: { fontSize: 16, fontWeight: "700" },
  grandValue: { fontSize: 20, fontWeight: "800" },
  bottomBar: {
    position: "absolute",
    bottom: 60,
    left: 0,
    right: 0,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  nextBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#E05FA5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  nextGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 17,
    gap: 8,
  },
  nextText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  successContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    paddingHorizontal: 40,
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#10B981",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  successSub: {
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
  },
  orderNumberBox: {
    alignItems: "center",
    gap: 4,
  },
  orderLabel: { fontSize: 12, fontWeight: "600", letterSpacing: 1 },
  orderNumber: { fontSize: 20, fontWeight: "800", letterSpacing: 1 },
  continueShopping: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    marginTop: 8,
  },
  continueText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
});
