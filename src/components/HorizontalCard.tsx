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
  item?: ListingItem;
  adKey?: string;
  threshold?: number;
  routeName?: string;
};

function HorizontalCardBase({
  item,
  adKey = "listing",
  threshold = 5,
  routeName = "ListingDetail",
}: Props) {
  const nav = useNavigation<any>();
  const { theme } = useTheme();
  const { maybeShowInterstitialOnAction } = useAds();

  const data = useMemo(() => item ?? null, [item]);

  const handlePress = useCallback(() => {
    if (!data) return;
    maybeShowInterstitialOnAction(adKey, threshold);
    if (data.slug != null && data.id != null) {
      nav.navigate(routeName as never, { slug: data.slug, id: data.id } as never);
    }
  }, [data, adKey, threshold, nav, routeName, maybeShowInterstitialOnAction]);

  const title = data?.title ?? "Loading…";
  const address = data?.address ?? undefined;
  const categories = data?.categories ?? undefined;
  const thumbnail = data?.thumbnail ?? undefined;

  return (
    <Pressable
      onPress={handlePress}
      disabled={!data}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        {
          flexDirection: "row",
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
      {thumbnail ? (
        <Image
          source={{ uri: thumbnail }}
          style={{
            width: 100,
            height: 100,
            backgroundColor: theme.colors.bg,
            borderTopLeftRadius: theme.radius.md,
            borderBottomLeftRadius: theme.radius.md,
          }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={{
            width: 100,
            height: 100,
            backgroundColor: theme.colors.bg,
            borderTopLeftRadius: theme.radius.md,
            borderBottomLeftRadius: theme.radius.md,
          }}
        />
      )}

      <View style={{ flex: 1, padding: theme.spacing.sm, justifyContent: "center" }}>
        <ThemedText style={{ fontWeight: "600" }}>{title}</ThemedText>
        {!!address && (
          <ThemedText style={{ color: theme.colors.textMuted, marginTop: 2 }}>
            {address}
          </ThemedText>
        )}
        {!!categories && (
          <ThemedText
            style={{ color: theme.colors.textMuted, marginTop: 4, fontSize: 12 }}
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

export const HorizontalCard = memo(HorizontalCardBase);