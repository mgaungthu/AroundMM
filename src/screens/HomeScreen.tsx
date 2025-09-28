import { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Pressable,
  Image,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchCategories, fetchListings } from "../api/listings";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";
import { Ionicons } from "@expo/vector-icons";
import AdBanner from "@/components/AdBanner";
import { InterstitialButton } from "@/components/InterstitialButton";

import { useAds } from "../hooks/useAds";

export default function HomeScreen() {
  const nav = useNavigation<any>();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const { theme } = useTheme();

  // ✅ useAds hook
  const {
    maybeShowInterstitialOnAction,
    showRewardedWithCooldown,
    rewardedNextInMs,
  } = useAds();

  // ✅ Interstitial: every 5 clicks on "Create"
  const onCreatePress = () => {
    // your create logic here ...
    maybeShowInterstitialOnAction("homescreen", 5);
  };

  // ✅ Rewarded: once per hour
  const onWatchRewardPress = async () => {
    await showRewardedWithCooldown(
      (amount) => {
        console.log("🎉 Reward earned", amount);
        // grant credits/coins here
      },
      (msRemaining) => {
        console.log("⏳ Wait", Math.ceil(msRemaining / 60000), "min left");
      }
    );
  };

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["listings", { page }],
    queryFn: () => fetchListings({ page, pageSize: 20 }),
  });

  const listings = data?.data ?? [];





  const renderCategory = ({ item }: any) => {
    // Map unsupported icon formats to valid Ionicons names
    const iconMap: Record<string, string> = {
      "bi bi-truck-flatbed": "car-outline", // fallback mapping
      "bi bi-cloud-fog-fill": "cloud-outline",
      "bi bi-display-fill": "desktop-outline",
      "bi bi-truck": "bus-outline",
      "bi bi-shop": "storefront-outline",
      "bi bi-signpost": "map-outline",
      "bi bi-diagram-3-fill": "git-network-outline",
      "bi bi-wrench": "construct-outline",
    };
    let iconName: string | undefined;
    if (typeof item.icon === "string" && item.icon in iconMap) {
      iconName = iconMap[item.icon];
    }
    if (!item.details?.name) {
      return null;
    }

    const decodeHtml = (str: string) =>
  str.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
    return (
      <Pressable
        onPress={() => nav.navigate("Category", { id: item.id, name: item.name })}
        style={{
          backgroundColor: theme.colors.buttonPrimaryBg,
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: theme.colors.border,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {iconName && (
            <Ionicons
              name={iconName as any}
              size={18}
              color={theme.colors.buttonPrimaryText}
              style={{ marginRight: 6 }}
            />
          )}
          <ThemedText style={{ color: theme.colors.buttonPrimaryText }}>
            {item.details?.name ? decodeHtml(item.details.name) : ""}
          </ThemedText>
        </View>
      </Pressable>
    );
  };

  const renderListingCard = ({ item }: any) => (
    <InterstitialButton
      key={item.id}
      item={item}
      adKey="homescreen"
      threshold={5}
    />
  );

  const gridData = listings.filter((item: any) => {
    const title = item.title ?? ""; // safe fallback
    const location = item.address ?? item.location ?? ""; // use address if it’s real API, else demoListings.location
    const q = search.toLowerCase();

    return (
      title.toLowerCase().includes(q) || location.toLowerCase().includes(q)
    );
  });

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      {/* ⚠️ Give AdBanner a stable key to avoid “child already has a parent” crashes */}
      <AdBanner key="home-banner" />

      {/* Actions Row: Create + Watch Reward */}
      <View
        style={{
          flexDirection: "row",
          gap: 10,
          paddingHorizontal: theme.spacing.md,
          marginTop: theme.spacing.sm,
        }}
      >
        <Pressable
          onPress={onCreatePress}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 12,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.primary,
          }}
        >
          <ThemedText
            style={{ color: theme.colors.buttonPrimaryText, fontWeight: "700" }}
          >
            Create (Interstitial ×5)
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={onWatchRewardPress}
          style={{
            flex: 1,
            alignItems: "center",
            paddingVertical: 12,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surface,
            borderWidth: 1,
            borderColor: theme.colors.border,
          }}
        >
          <ThemedText style={{ color: theme.colors.text, fontWeight: "700" }}>
            Watch Reward
          </ThemedText>
        </Pressable>
      </View>

      {/* Optional: show cooldown hint */}
      {rewardedNextInMs > 0 && (
        <ThemedText
          style={{
            textAlign: "center",
            marginTop: 6,
            color: theme.colors.textMuted,
          }}
        >
          Next reward in ~{Math.ceil(rewardedNextInMs / 60000)} min
        </ThemedText>
      )}

      <TextInput
        placeholder="Search listings..."
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: theme.colors.surface,
          color: theme.colors.text,
          borderRadius: theme.radius.md,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderWidth: 1,
          borderColor: theme.colors.border,
          marginHorizontal: theme.spacing.md,
          marginTop: theme.spacing.sm,
          marginBottom: theme.spacing.sm,
        }}
        placeholderTextColor={theme.colors.textMuted}
      />

      {/* Categories */}
      <View style={{ paddingVertical: theme.spacing.md }}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(x: any) => x.id}
          contentContainerStyle={{
            gap: theme.spacing.sm,
            paddingHorizontal: theme.spacing.md,
          }}
          renderItem={renderCategory}
        />
      </View>

      {/* Latest Listings (2-column grid) */}
      <View style={{ flex: 1, paddingHorizontal: theme.spacing.md }}>
        <ThemedText
          style={{
            fontSize: 18,
            fontWeight: "700",
            marginBottom: theme.spacing.sm,
          }}
        >
          Latest Listings
        </ThemedText>
        {isLoading ? (
          // 🔄 Show loader while fetching
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <ThemedText style={{ marginTop: 8, color: theme.colors.textMuted }}>
              Loading listings…
            </ThemedText>
          </View>
        ) : (
          <FlatList
            data={gridData}
            keyExtractor={(x: any) => x.id}
            numColumns={2}
            columnWrapperStyle={{ gap: theme.spacing.md }}
            contentContainerStyle={{
              paddingBottom: theme.spacing.xl,
              gap: theme.spacing.md,
            }}
            showsVerticalScrollIndicator={false}
            renderItem={renderListingCard}
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
