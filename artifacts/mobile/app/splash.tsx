import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const insets = useSafeAreaInsets();
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;
  const btnTranslateY = useRef(new Animated.Value(30)).current;
  const ring1Scale = useRef(new Animated.Value(0)).current;
  const ring2Scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.delay(200),
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(ring1Scale, {
          toValue: 1,
          tension: 40,
          friction: 8,
          delay: 100,
          useNativeDriver: true,
        }),
        Animated.spring(ring2Scale, {
          toValue: 1,
          tension: 30,
          friction: 8,
          delay: 200,
          useNativeDriver: true,
        }),
      ]),
      Animated.delay(100),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.delay(400),
      Animated.parallel([
        Animated.timing(btnOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.spring(btnTranslateY, {
          toValue: 0,
          tension: 60,
          friction: 10,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const goToAuth = (type: "login" | "signup") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(type === "login" ? "/auth/login" : "/auth/signup");
  };

  return (
    <LinearGradient
      colors={["#0A0A1A", "#1A0A2E", "#2E1040"]}
      style={[styles.container, { paddingBottom: insets.bottom + 30 }]}
    >
      {/* Decorative circles */}
      <View style={styles.decorCircles}>
        <Animated.View
          style={[
            styles.ring1,
            { transform: [{ scale: ring1Scale }] },
          ]}
        />
        <Animated.View
          style={[
            styles.ring2,
            { transform: [{ scale: ring2Scale }] },
          ]}
        />
      </View>

      <View style={styles.center}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <LinearGradient
            colors={["#FF3A5C", "#FF6B6B"]}
            style={styles.logoBox}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Feather name="shopping-bag" size={40} color="#FFF" />
          </LinearGradient>
        </Animated.View>

        {/* App name */}
        <Animated.Text style={[styles.appName, { opacity: textOpacity }]}>
          SHOPIFY
        </Animated.Text>
        <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
          Discover · Shop · Love
        </Animated.Text>

        {/* Feature pills */}
        <Animated.View style={[styles.pills, { opacity: taglineOpacity }]}>
          {["Free Returns", "24/7 Support", "Premium Brands"].map((f) => (
            <View key={f} style={styles.pill}>
              <Feather name="check" size={10} color="#FF3A5C" />
              <Text style={styles.pillText}>{f}</Text>
            </View>
          ))}
        </Animated.View>
      </View>

      {/* Buttons */}
      <Animated.View
        style={[
          styles.buttons,
          {
            opacity: btnOpacity,
            transform: [{ translateY: btnTranslateY }],
            paddingBottom: Platform.OS === "web" ? 34 : 0,
          },
        ]}
      >
        <Pressable
          onPress={() => goToAuth("signup")}
          style={({ pressed }) => [
            styles.primaryBtn,
            pressed && { opacity: 0.85 },
          ]}
        >
          <LinearGradient
            colors={["#FF3A5C", "#FF6B6B"]}
            style={styles.primaryGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.primaryBtnText}>Get Started</Text>
            <Feather name="arrow-right" size={18} color="#FFF" />
          </LinearGradient>
        </Pressable>
        <Pressable
          onPress={() => goToAuth("login")}
          style={({ pressed }) => [
            styles.secondaryBtn,
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.secondaryBtnText}>
            Already have an account?{" "}
            <Text style={styles.secondaryBtnHighlight}>Sign In</Text>
          </Text>
        </Pressable>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
  },
  decorCircles: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  ring1: {
    position: "absolute",
    width: 340,
    height: 340,
    borderRadius: 170,
    borderWidth: 1,
    borderColor: "rgba(255,58,92,0.15)",
  },
  ring2: {
    position: "absolute",
    width: 520,
    height: 520,
    borderRadius: 260,
    borderWidth: 1,
    borderColor: "rgba(255,58,92,0.08)",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  logoContainer: {
    marginBottom: 8,
  },
  logoBox: {
    width: 100,
    height: 100,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#FF3A5C",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  appName: {
    fontSize: 40,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 8,
  },
  tagline: {
    fontSize: 14,
    color: "rgba(255,255,255,0.55)",
    letterSpacing: 2,
    fontWeight: "500",
  },
  pills: {
    flexDirection: "row",
    gap: 8,
    marginTop: 16,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  pillText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 11,
    fontWeight: "500",
  },
  buttons: {
    width: "100%",
    paddingHorizontal: 24,
    gap: 16,
  },
  primaryBtn: {
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#FF3A5C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  primaryGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    gap: 8,
  },
  primaryBtnText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  secondaryBtn: {
    alignItems: "center",
    paddingVertical: 8,
  },
  secondaryBtnText: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 14,
  },
  secondaryBtnHighlight: {
    color: "#FF3A5C",
    fontWeight: "700",
  },
});
