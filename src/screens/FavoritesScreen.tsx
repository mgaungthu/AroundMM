// src/screens/FavoritesScreen.tsx
import React, { useEffect } from "react";
import { View, FlatList, Text, SafeAreaView } from "react-native";
import { useFavoritesStore } from "../store/useFavoritesStore";
import { InterstitialButton } from "../components/InterstitialButton";
import AdBanner from "@/components/AdBanner";
import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";

export default function FavoritesScreen() {
  
  const { theme } = useTheme();
  const { favorites, fetchAll, loading } = useFavoritesStore();

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return (
    <SafeAreaView style={{ flex: 1}}>
      <AdBanner key="home-banner" />
      <View style={{paddingHorizontal: theme.spacing.md}}>
      <ThemedText
        style={{
          fontSize: 18,
          fontWeight: "700",
        }}
      >
        Favourite List
      </ThemedText>
      </View>
      <View style={{ flex: 1, padding: 12 }}>
        {loading ? (
          <Text>Loading…</Text>
        ) : favorites.length === 0 ? (
          <Text>No saved places yet.</Text>
        ) : (
          <FlatList
            data={favorites}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item, index }) => {
              // Only render on even index, then take item + next one
              if (index % 2 !== 0) return null;

              const secondItem = favorites[index + 1];

              return (
                <View style={{ flexDirection: "row", marginBottom: 12 }}>
                  <View style={{ flex: 1, marginRight: 6 }}>
                    <InterstitialButton
                      item={{
                        id: item.listing_id,
                        slug: item.listing_slug,
                        title: item.listing_title,
                        address: item.address,
                        categories: item.categories,
                        thumbnail: item.thumbnail,
                      }}
                      adKey="favorites"
                      routeName="ListingDetail"
                    />
                  </View>

                  {secondItem && (
                    <View style={{ flex: 1, marginLeft: 6 }}>
                      <InterstitialButton
                        item={{
                          id: secondItem.listing_id,
                          slug: secondItem.listing_slug,
                          title: secondItem.listing_title,
                          address: secondItem.address,
                          categories: secondItem.categories,
                          thumbnail: secondItem.thumbnail,
                        }}
                        adKey="favorites"
                        routeName="ListingDetail"
                      />
                    </View>
                  )}
                </View>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
