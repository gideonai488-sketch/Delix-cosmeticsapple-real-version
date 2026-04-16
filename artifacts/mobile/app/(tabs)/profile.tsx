import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useColors } from "@/hooks/useColors";

interface MenuItem {
  icon: string;
  label: string;
  subtitle?: string;
  onPress: () => void;
  danger?: boolean;
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  const topPad =
    Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          await logout();
          router.replace("/splash");
        },
      },
    ]);
  };

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: "Account",
      items: [
        {
          icon: "user",
          label: "Edit Profile",
          subtitle: "Update your information",
          onPress: () => {},
        },
        {
          icon: "map-pin",
          label: "Addresses",
          subtitle: "Manage delivery addresses",
          onPress: () => {},
        },
        {
          icon: "credit-card",
          label: "Payment Methods",
          subtitle: "Cards and wallets",
          onPress: () => {},
        },
      ],
    },
    {
      title: "Orders",
      items: [
        {
          icon: "package",
          label: "My Orders",
          subtitle: "Track your purchases",
          onPress: () => {},
        },
        {
          icon: "refresh-cw",
          label: "Returns & Refunds",
          subtitle: "Manage returns",
          onPress: () => {},
        },
      ],
    },
    {
      title: "Preferences",
      items: [
        {
          icon: "bell",
          label: "Notifications",
          subtitle: "Push and email alerts",
          onPress: () => {},
        },
        {
          icon: "moon",
          label: "Appearance",
          subtitle: "Dark / light mode",
          onPress: () => {},
        },
        {
          icon: "globe",
          label: "Language & Region",
          onPress: () => {},
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          icon: "help-circle",
          label: "Help Center",
          onPress: () => {},
        },
        {
          icon: "message-circle",
          label: "Contact Us",
          onPress: () => {},
        },
        {
          icon: "log-out",
          label: "Sign Out",
          onPress: handleLogout,
          danger: true,
        },
      ],
    },
  ];

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Header gradient */}
        <LinearGradient
          colors={["#FF3A5C22", "#FF3A5C05"]}
          style={[styles.profileHeader, { paddingTop: topPad + 10 }]}
        >
          {/* Avatar */}
          <View style={styles.avatarWrap}>
            <LinearGradient
              colors={["#FF3A5C", "#FF6B6B"]}
              style={styles.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.avatarText}>{initials}</Text>
            </LinearGradient>
            <View
              style={[styles.editAvatarBtn, { backgroundColor: colors.primary }]}
            >
              <Feather name="camera" size={12} color="#FFF" />
            </View>
          </View>

          <Text style={[styles.userName, { color: colors.foreground }]}>
            {user?.name || "Guest"}
          </Text>
          <Text style={[styles.userEmail, { color: colors.mutedForeground }]}>
            {user?.email}
          </Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            {[
              { label: "Orders", value: "12" },
              { label: "Cart", value: String(totalItems) },
              { label: "Wishlist", value: String(wishlistItems.length) },
              { label: "Reviews", value: "8" },
            ].map(({ label, value }, i) => (
              <React.Fragment key={label}>
                <View style={styles.stat}>
                  <Text style={[styles.statValue, { color: colors.foreground }]}>
                    {value}
                  </Text>
                  <Text
                    style={[styles.statLabel, { color: colors.mutedForeground }]}
                  >
                    {label}
                  </Text>
                </View>
                {i < 3 && (
                  <View
                    style={[styles.statDivider, { backgroundColor: colors.border }]}
                  />
                )}
              </React.Fragment>
            ))}
          </View>
        </LinearGradient>

        {/* Menu sections */}
        <View style={styles.menuSections}>
          {menuSections.map((section) => (
            <View key={section.title} style={styles.menuSection}>
              <Text
                style={[styles.sectionTitle, { color: colors.mutedForeground }]}
              >
                {section.title.toUpperCase()}
              </Text>
              <View
                style={[
                  styles.menuGroup,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                  },
                ]}
              >
                {section.items.map((item, i) => (
                  <React.Fragment key={item.label}>
                    <Pressable
                      onPress={item.onPress}
                      style={({ pressed }) => [
                        styles.menuItem,
                        pressed && { opacity: 0.6 },
                      ]}
                    >
                      <View
                        style={[
                          styles.menuIconWrap,
                          {
                            backgroundColor: item.danger
                              ? "#FF3A5C22"
                              : colors.secondary,
                          },
                        ]}
                      >
                        <Feather
                          name={item.icon as any}
                          size={18}
                          color={item.danger ? colors.destructive : colors.foreground}
                        />
                      </View>
                      <View style={styles.menuText}>
                        <Text
                          style={[
                            styles.menuLabel,
                            {
                              color: item.danger
                                ? colors.destructive
                                : colors.foreground,
                            },
                          ]}
                        >
                          {item.label}
                        </Text>
                        {item.subtitle && (
                          <Text
                            style={[
                              styles.menuSub,
                              { color: colors.mutedForeground },
                            ]}
                          >
                            {item.subtitle}
                          </Text>
                        )}
                      </View>
                      <Feather
                        name="chevron-right"
                        size={16}
                        color={colors.mutedForeground}
                      />
                    </Pressable>
                    {i < section.items.length - 1 && (
                      <View
                        style={[
                          styles.itemDivider,
                          {
                            backgroundColor: colors.border,
                            marginLeft: 60,
                          },
                        ]}
                      />
                    )}
                  </React.Fragment>
                ))}
              </View>
            </View>
          ))}
        </View>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          ShopApp v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  avatarWrap: {
    position: "relative",
    marginBottom: 14,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "700",
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  userName: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  userEmail: {
    fontSize: 14,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: "100%",
  },
  stat: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "500",
  },
  statDivider: {
    width: 1,
    height: 32,
  },
  menuSections: {
    paddingHorizontal: 20,
    marginTop: 8,
    gap: 8,
  },
  menuSection: { gap: 8 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    paddingHorizontal: 4,
    marginTop: 8,
  },
  menuGroup: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  menuText: { flex: 1, gap: 1 },
  menuLabel: { fontSize: 15, fontWeight: "600" },
  menuSub: { fontSize: 12 },
  itemDivider: { height: StyleSheet.hairlineWidth },
  version: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 24,
    marginBottom: 8,
  },
});
