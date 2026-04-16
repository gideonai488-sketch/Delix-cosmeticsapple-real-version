import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs, router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useCart } from "@/context/CartContext";
import { useColors } from "@/hooks/useColors";

const TAB_HEIGHT = 62;

function CustomTabBar({ state, descriptors, navigation }: any) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { totalItems } = useCart();

  const tabs = [
    { name: "home", label: "Home", icon: "home" },
    { name: "categories", label: "Categories", icon: "grid" },
    { name: "studio", label: "Studio", icon: "zap", isCenter: true },
    { name: "cart", label: "Cart", icon: "shopping-cart" },
    { name: "profile", label: "Profile", icon: "user" },
  ];

  const bottomPad = Platform.OS === "ios" ? insets.bottom : Platform.OS === "web" ? 34 : 0;

  return (
    <View
      style={[
        tb.container,
        {
          backgroundColor: colors.card,
          paddingBottom: bottomPad,
          height: TAB_HEIGHT + bottomPad,
          borderTopColor: colors.border,
          shadowColor: "#000",
        },
      ]}
    >
      {tabs.map((tab) => {
        const routeIndex = state.routes.findIndex((r: any) => r.name === tab.name);
        const isFocused = state.index === routeIndex;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: state.routes[routeIndex]?.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(tab.name);
          }
        };

        if (tab.isCenter) {
          return (
            <Pressable key={tab.name} onPress={onPress} style={tb.centerWrap}>
              <View style={tb.centerOuter}>
                <LinearGradient
                  colors={["#7C3AED", "#A855F7"]}
                  style={tb.centerBtn}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Feather name="zap" size={26} color="#FFF" />
                </LinearGradient>
              </View>
              <Text style={[tb.centerLabel, { color: isFocused ? "#7C3AED" : colors.mutedForeground }]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        }

        const isActive = isFocused;
        const iconColor = isActive ? colors.primary : colors.mutedForeground;

        return (
          <Pressable key={tab.name} onPress={onPress} style={tb.tab}>
            {isActive && <View style={[tb.activeBar, { backgroundColor: colors.primary }]} />}
            <View style={{ position: "relative" }}>
              <Feather name={tab.icon as any} size={22} color={iconColor} />
              {tab.name === "cart" && totalItems > 0 && (
                <View style={[tb.badge, { backgroundColor: colors.primary }]}>
                  <Text style={tb.badgeText}>{totalItems > 9 ? "9+" : totalItems}</Text>
                </View>
              )}
            </View>
            <Text style={[tb.label, { color: iconColor, fontWeight: isActive ? "700" : "500" }]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const tb = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderTopWidth: StyleSheet.hairlineWidth,
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 12,
    paddingTop: 6,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 2,
    gap: 3,
    position: "relative",
  },
  activeBar: {
    position: "absolute",
    top: -8,
    width: 28,
    height: 3,
    borderRadius: 2,
    alignSelf: "center",
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.1,
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -9,
    minWidth: 15,
    height: 15,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: { color: "#FFF", fontSize: 8, fontWeight: "800" },
  centerWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 2,
    gap: 3,
  },
  centerOuter: {
    marginTop: -24,
    borderRadius: 26,
    backgroundColor: "#FFF",
    padding: 3,
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  centerBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
  },
  centerLabel: {
    fontSize: 10,
    letterSpacing: 0.1,
  },
});

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="categories" />
      <Tabs.Screen name="studio" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="profile" />
      {/* Hide old tabs */}
      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="wishlist" options={{ href: null }} />
    </Tabs>
  );
}
