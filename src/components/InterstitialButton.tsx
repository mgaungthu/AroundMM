import React, { memo, useCallback, useMemo } from "react";
import { Pressable, View, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useAds } from "@/hooks/useAds";
import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";

type ListingItem = {
  id: number | string;
  slug: string;
  title: string;
  address?: string;
  categories?: string;
  thumbnail?: string;
};

type Props = {
  item?: ListingItem; // <-- now optional; we’ll guard
  adKey?: string;
  threshold?: number;
  routeName?: string;
};

function InterstitialButtonBase({
  item,
  adKey = "listing",
  threshold = 5,
  routeName = "ListingDetail",
}: Props) {
  const nav = useNavigation<any>();
  const { theme } = useTheme();
  const { maybeShowInterstitialOnAction } = useAds();

  // Normalize + guard
  const data = useMemo(() => item ?? null, [item]);

  const handlePress = useCallback(() => {
    // No data? Do nothing (prevents crash)
    if (!data) return;

    // Count toward interstitial threshold
    maybeShowInterstitialOnAction(adKey, threshold);

    // Navigate only if we have the essentials
    if (data.slug != null && data.id != null) {
      nav.navigate(
        routeName as never,
        { slug: data.slug, id: data.id } as never
      );
    }
  }, [data, adKey, threshold, nav, routeName, maybeShowInterstitialOnAction]);

  // In dev, help surface the problem
  if (__DEV__ && !data) {
    console.warn(
      "[InterstitialButton] `item` prop is undefined. Did you pass `item={item}`?"
    );
  }

  // Render a safe placeholder state if item is missing to avoid crashing
  const title = data?.title ?? "Loading…";
  const address = data?.address ?? undefined;
  const categories = data?.categories ?? undefined;
  const thumbnail = data?.thumbnail ?? undefined;

  return (
    <Pressable
      onPress={handlePress}
      disabled={!data} // disable press when data is missing
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        {
          flex: 1,
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.md,
          borderWidth: 1,
          borderColor: theme.colors.border,
          overflow: "hidden",
          opacity: pressed ? 0.96 : 1,
          ...theme.shadow.card,
        },
      ]}
    >
      <View
        style={{
          width: "100%",
          aspectRatio: 4 / 3,
          backgroundColor: theme.colors.bg,
        }}
      >
        {thumbnail ? (
          <Image
            source={{ uri: thumbnail }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : null}
      </View>

      <View style={{ padding: theme.spacing.sm }}>
        <ThemedText style={{ fontWeight: "600" }}>{title}</ThemedText>

        {!!address && (
          <ThemedText style={{ color: theme.colors.textMuted, marginTop: 2 }}>
            {address}
          </ThemedText>
        )}

        {!!categories && (
          <ThemedText
            style={{
              color: theme.colors.textMuted,
              marginTop: 4,
              fontSize: 12,
            }}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {categories}
          </ThemedText>
        )}
      </View>
    </Pressable>
  );
}

export const InterstitialButton = memo(InterstitialButtonBase);
