import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const BANNER_HEIGHT = 220;

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: any;
  color: string;
  badge: string;
}

interface Props {
  banners: Banner[];
  onPress?: (banner: Banner) => void;
}

export function HeroBanner({ banners, onPress }: Props) {
  const colors = useColors();
  const [active, setActive] = useState(0);
  const listRef = useRef<FlatList>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAuto = useCallback(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => {
        const next = (prev + 1) % banners.length;
        listRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 3500);
  }, [banners.length]);

  useEffect(() => {
    startAuto();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAuto]);

  const handleScrollEnd = (e: any) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setActive(idx);
    if (timerRef.current) clearInterval(timerRef.current);
    startAuto();
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScrollEnd}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => onPress?.(item)}
            style={{ width }}
          >
            <View style={[styles.banner, { backgroundColor: item.color }]}>
              <Image
                source={item.image}
                style={styles.bannerImage}
                contentFit="cover"
              />
              <LinearGradient
                colors={[
                  "transparent",
                  "rgba(0,0,0,0.15)",
                  "rgba(0,0,0,0.65)",
                ]}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
              />
              <View style={styles.bannerContent}>
                <View style={styles.bannerBadge}>
                  <Text style={styles.bannerBadgeText}>{item.badge}</Text>
                </View>
                <Text style={styles.bannerTitle}>{item.title}</Text>
                <View style={styles.bannerCta}>
                  <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
                  <Feather name="arrow-right" size={16} color="#FFF" />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
      <View style={styles.dots}>
        {banners.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                backgroundColor: i === active ? colors.primary : "rgba(255,255,255,0.5)",
                width: i === active ? 20 : 6,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  banner: {
    height: BANNER_HEIGHT,
    position: "relative",
    overflow: "hidden",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  bannerContent: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
  },
  bannerBadge: {
    backgroundColor: "#FF3A5C",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  bannerBadgeText: {
    color: "#FFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  bannerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#FFF",
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  bannerCta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    fontWeight: "500",
  },
  dots: {
    position: "absolute",
    bottom: 14,
    right: 20,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
});
