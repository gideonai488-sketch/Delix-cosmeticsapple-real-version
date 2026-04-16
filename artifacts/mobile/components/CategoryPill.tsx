import { SymbolView } from "expo-symbols";
import { Feather } from "@expo/vector-icons";
import React from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { Category } from "@/data/products";
import { useColors } from "@/hooks/useColors";

interface Props {
  category: Category;
  isActive: boolean;
  onPress: () => void;
}

const ICON_MAP: Record<string, string> = {
  grid: "grid",
  shirt: "triangle",
  footprint: "map-pin",
  laptop: "monitor",
  sparkles: "star",
  house: "home",
  "figure.walk": "activity",
  bag: "shopping-bag",
};

export function CategoryPill({ category, isActive, onPress }: Props) {
  const colors = useColors();

  return (
    <Pressable onPress={onPress} style={styles.wrapper}>
      <View
        style={[
          styles.circle,
          {
            backgroundColor: isActive
              ? category.color
              : colors.secondary,
            borderWidth: isActive ? 0 : 1,
            borderColor: colors.border,
          },
        ]}
      >
        <Feather
          name={(ICON_MAP[category.icon] || "grid") as any}
          size={22}
          color={isActive ? "#FFF" : colors.mutedForeground}
        />
      </View>
      <Text
        style={[
          styles.label,
          {
            color: isActive ? category.color : colors.mutedForeground,
            fontWeight: isActive ? "700" : "500",
          },
        ]}
        numberOfLines={1}
      >
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: "center",
    gap: 8,
    minWidth: 64,
  },
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontSize: 11,
    textAlign: "center",
  },
});
