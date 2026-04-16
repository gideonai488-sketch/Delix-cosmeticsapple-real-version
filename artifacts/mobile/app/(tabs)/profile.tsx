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

function GuestProfile() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
  const bottomPad = Platform.OS === "web" ? 84 + 34 : 80;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: bottomPad }}
      >
        {/* Hero gradient */}
        <LinearGradient
          colors={["#2E0A3A", "#1A0A2E", colors.background]}
          style={[styles.guestHero, { paddingTop: topPad + 20 }]}
        >
          <LinearGradient
            colors={["#E05FA5", "#FF8DC7"]}
            style={styles.guestLogoBox}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Feather name="shopping-bag" size={36} color="#FFF" />
          </LinearGradient>
          <Text style={styles.guestBrand}>DELIX</Text>
          <Text style={styles.guestBrandSub}>COSMETICS</Text>
          <Text style={[styles.guestTagline, { color: "rgba(255,255,255,0.6)" }]}>
            Sign in to unlock your beauty journey
          </Text>
        </LinearGradient>

        {/* Auth buttons */}
        <View style={[styles.guestButtons, { paddingHorizontal: 24 }]}>
          <Pressable
            onPress={() => router.push("/auth/signup")}
            style={({ pressed }) => [styles.createBtn, pressed && { opacity: 0.85 }]}
          >
            <LinearGradient
              colors={["#E05FA5", "#FF8DC7"]}
              style={styles.createGrad}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Feather name="user-plus" size={18} color="#FFF" />
              <Text style={styles.createBtnText}>Create Account</Text>
            </LinearGradient>
          </Pressable>
          <Pressable
            onPress={() => router.push("/auth/login")}
            style={({ pressed }) => [
              styles.signInBtn,
              { borderColor: colors.primary, backgroundColor: colors.secondary },
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.signInText, { color: colors.primary }]}>
              Sign In
            </Text>
          </Pressable>
        </View>

        {/* Benefits */}
        <View style={[styles.benefitsSection, { paddingHorizontal: 24 }]}>
          <Text style={[styles.benefitsTitle, { color: colors.mutedForeground }]}>
            WHY JOIN DELIX?
          </Text>
          {[
            { icon: "package", title: "Track Your Orders", sub: "Real-time delivery updates" },
            { icon: "heart", title: "Save Favourites", sub: "Build your beauty wishlist" },
            { icon: "tag", title: "Exclusive Offers", sub: "Members-only discounts" },
            { icon: "rotate-ccw", title: "Easy Returns", sub: "30-day hassle-free returns" },
            { icon: "star", title: "Earn Rewards", sub: "Points on every purchase" },
          ].map(({ icon, title, sub }) => (
            <View
              key={icon}
              style={[
                styles.benefitItem,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View
                style={[styles.benefitIcon, { backgroundColor: "#E05FA522" }]}
              >
                <Feather name={icon as any} size={20} color="#E05FA5" />
              </View>
              <View style={styles.benefitText}>
                <Text style={[styles.benefitTitle, { color: colors.foreground }]}>
                  {title}
                </Text>
                <Text style={[styles.benefitSub, { color: colors.mutedForeground }]}>
                  {sub}
                </Text>
              </View>
              <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
            </View>
          ))}
        </View>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          Delix Cosmetics v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();

  if (!isAuthenticated) {
    return <GuestProfile />;
  }

  const topPad = Platform.OS === "web" ? insets.top + 67 : insets.top > 0 ? insets.top : 16;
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
        },
      },
    ]);
  };

  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: "Account",
      items: [
        { icon: "user", label: "Edit Profile", subtitle: "Update your information", onPress: () => {} },
        { icon: "map-pin", label: "Addresses", subtitle: "Manage delivery addresses", onPress: () => {} },
        { icon: "credit-card", label: "Payment Methods", subtitle: "Cards and wallets", onPress: () => {} },
      ],
    },
    {
      title: "Orders",
      items: [
        { icon: "package", label: "My Orders", subtitle: "Track your purchases", onPress: () => {} },
        { icon: "rotate-ccw", label: "Returns & Refunds", subtitle: "Manage returns", onPress: () => {} },
      ],
    },
    {
      title: "Preferences",
      items: [
        { icon: "bell", label: "Notifications", subtitle: "Push and email alerts", onPress: () => {} },
        { icon: "moon", label: "Appearance", subtitle: "Dark / light mode", onPress: () => {} },
      ],
    },
    {
      title: "Support",
      items: [
        { icon: "help-circle", label: "Help Center", onPress: () => {} },
        { icon: "message-circle", label: "Contact Us", onPress: () => {} },
        { icon: "log-out", label: "Sign Out", onPress: handleLogout, danger: true },
      ],
    },
  ];

  const initials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: bottomPad }}>
        {/* Header gradient */}
        <LinearGradient
          colors={["#E05FA522", "#E05FA505", colors.background]}
          style={[styles.profileHeader, { paddingTop: topPad + 10 }]}
        >
          <View style={styles.avatarWrap}>
            <LinearGradient
              colors={["#E05FA5", "#FF8DC7"]}
              style={styles.avatar}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.avatarText}>{initials}</Text>
            </LinearGradient>
            <View style={[styles.editAvatarBtn, { backgroundColor: colors.primary }]}>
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
          <View style={[styles.statsRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {[
              { label: "Orders", value: "12" },
              { label: "Cart", value: String(totalItems) },
              { label: "Wishlist", value: String(wishlistItems.length) },
              { label: "Reviews", value: "8" },
            ].map(({ label, value }, i) => (
              <React.Fragment key={label}>
                <View style={styles.stat}>
                  <Text style={[styles.statValue, { color: colors.foreground }]}>{value}</Text>
                  <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
                </View>
                {i < 3 && <View style={[styles.statDivider, { backgroundColor: colors.border }]} />}
              </React.Fragment>
            ))}
          </View>
        </LinearGradient>

        {/* Menu sections */}
        <View style={styles.menuSections}>
          {menuSections.map((section) => (
            <View key={section.title} style={styles.menuSection}>
              <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>
                {section.title.toUpperCase()}
              </Text>
              <View style={[styles.menuGroup, { backgroundColor: colors.card, borderColor: colors.border }]}>
                {section.items.map((item, i) => (
                  <React.Fragment key={item.label}>
                    <Pressable
                      onPress={item.onPress}
                      style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.6 }]}
                    >
                      <View style={[styles.menuIconWrap, { backgroundColor: item.danger ? "#E05FA522" : colors.secondary }]}>
                        <Feather
                          name={item.icon as any}
                          size={18}
                          color={item.danger ? colors.destructive : colors.foreground}
                        />
                      </View>
                      <View style={styles.menuText}>
                        <Text style={[styles.menuLabel, { color: item.danger ? colors.destructive : colors.foreground }]}>
                          {item.label}
                        </Text>
                        {item.subtitle && (
                          <Text style={[styles.menuSub, { color: colors.mutedForeground }]}>
                            {item.subtitle}
                          </Text>
                        )}
                      </View>
                      <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
                    </Pressable>
                    {i < section.items.length - 1 && (
                      <View style={[styles.itemDivider, { backgroundColor: colors.border, marginLeft: 60 }]} />
                    )}
                  </React.Fragment>
                ))}
              </View>
            </View>
          ))}
        </View>

        <Text style={[styles.version, { color: colors.mutedForeground }]}>
          Delix Cosmetics v1.0.0
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },

  // Guest styles
  guestHero: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 32,
    gap: 6,
  },
  guestLogoBox: {
    width: 80,
    height: 80,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  guestBrand: {
    fontSize: 32,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 8,
  },
  guestBrandSub: {
    fontSize: 10,
    fontWeight: "300",
    color: "rgba(255,255,255,0.5)",
    letterSpacing: 6,
    marginTop: -2,
  },
  guestTagline: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
  },
  guestButtons: {
    gap: 12,
    marginTop: 8,
  },
  createBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#E05FA5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  createGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 8,
  },
  createBtnText: { color: "#FFF", fontSize: 16, fontWeight: "700" },
  signInBtn: {
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: "center",
    borderWidth: 1.5,
  },
  signInText: { fontSize: 15, fontWeight: "700" },
  benefitsSection: { marginTop: 32, gap: 10 },
  benefitsTitle: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  benefitIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  benefitText: { flex: 1, gap: 2 },
  benefitTitle: { fontSize: 15, fontWeight: "600" },
  benefitSub: { fontSize: 12 },

  // Authenticated styles
  profileHeader: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  avatarWrap: { position: "relative", marginBottom: 14 },
  avatar: { width: 90, height: 90, borderRadius: 45, justifyContent: "center", alignItems: "center" },
  avatarText: { color: "#FFF", fontSize: 32, fontWeight: "700" },
  editAvatarBtn: { position: "absolute", bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, justifyContent: "center", alignItems: "center", borderWidth: 2, borderColor: "#FFF" },
  userName: { fontSize: 22, fontWeight: "800", letterSpacing: -0.3 },
  userEmail: { fontSize: 14, marginTop: 4 },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 20,
    width: "100%",
  },
  stat: { flex: 1, alignItems: "center", gap: 2 },
  statValue: { fontSize: 20, fontWeight: "800" },
  statLabel: { fontSize: 11, fontWeight: "500" },
  statDivider: { width: 1, height: 32 },
  menuSections: { paddingHorizontal: 20, marginTop: 8, gap: 8 },
  menuSection: { gap: 8 },
  sectionLabel: { fontSize: 11, fontWeight: "700", letterSpacing: 1.5, paddingHorizontal: 4, marginTop: 8 },
  menuGroup: { borderRadius: 16, borderWidth: 1, overflow: "hidden" },
  menuItem: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 14, gap: 12 },
  menuIconWrap: { width: 36, height: 36, borderRadius: 10, justifyContent: "center", alignItems: "center" },
  menuText: { flex: 1, gap: 1 },
  menuLabel: { fontSize: 15, fontWeight: "600" },
  menuSub: { fontSize: 12 },
  itemDivider: { height: StyleSheet.hairlineWidth },
  version: { textAlign: "center", fontSize: 12, marginTop: 24, marginBottom: 8 },
});
