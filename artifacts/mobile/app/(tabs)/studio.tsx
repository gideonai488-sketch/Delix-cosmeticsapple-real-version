import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

export default function StudioScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  return (
    <View style={[styles.root, { backgroundColor: colors.background, paddingTop: topPad, paddingBottom: bottomPad }]}>
      <View style={styles.center}>
        <LinearGradient
          colors={["#7C3AED", "#A855F7"]}
          style={styles.iconBox}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Feather name="zap" size={40} color="#FFF" />
        </LinearGradient>
        <Text style={[styles.title, { color: colors.foreground }]}>AI Beauty Studio</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          Discover your perfect beauty match with AI-powered recommendations
        </Text>

        {[
          { icon: "cpu", label: "AI Skin Analysis" },
          { icon: "sliders", label: "Product Matching" },
          { icon: "camera", label: "Virtual Try-On" },
          { icon: "star", label: "Personalized Routine" },
        ].map(({ icon, label }) => (
          <View
            key={icon}
            style={[styles.feature, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <LinearGradient
              colors={["#7C3AED22", "#A855F722"]}
              style={styles.featureIcon}
            >
              <Feather name={icon as any} size={20} color="#7C3AED" />
            </LinearGradient>
            <Text style={[styles.featureLabel, { color: colors.foreground }]}>{label}</Text>
            <View style={[styles.comingSoon, { backgroundColor: "#7C3AED22" }]}>
              <Text style={styles.comingSoonText}>Soon</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
    paddingTop: 40,
  },
  iconBox: {
    width: 90,
    height: 90,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 21,
  },
  feature: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    gap: 12,
  },
  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  featureLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
  },
  comingSoon: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  comingSoonText: {
    color: "#7C3AED",
    fontSize: 10,
    fontWeight: "700",
  },
});
