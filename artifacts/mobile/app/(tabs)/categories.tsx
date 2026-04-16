import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CATEGORIES } from "@/data/products";
import { useColors } from "@/hooks/useColors";

export default function CategoriesScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  const cats = CATEGORIES.filter((c) => c.id !== "all");

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad }]}>
        <Text style={[styles.title, { color: colors.foreground }]}>Categories</Text>
        <Text style={[styles.subtitle, { color: colors.mutedForeground }]}>
          {cats.length} categories
        </Text>
      </View>

      <FlatList
        data={cats}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={[styles.list, { paddingBottom: bottomPad }]}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push("/(tabs)/home")}
            style={({ pressed }) => [
              styles.catCard,
              { opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Image
              source={{ uri: item.image }}
              style={styles.catImage}
              contentFit="cover"
            />
            <View style={[styles.catOverlay, { backgroundColor: item.color + "DD" }]}>
              <Text style={styles.catName}>{item.name}</Text>
              <Text style={styles.catCount}>{item.count} products</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: 16,
    gap: 12,
  },
  row: {
    gap: 12,
    justifyContent: "space-between",
  },
  catCard: {
    flex: 1,
    height: 130,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: "#FFF",
  },
  catImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  catOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
  },
  catName: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "800",
  },
  catCount: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 11,
    marginTop: 1,
  },
});
