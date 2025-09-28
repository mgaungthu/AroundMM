import { View, FlatList, ActivityIndicator } from "react-native";

import { useRoute, useNavigation } from "@react-navigation/native";
import { useQuery } from "@tanstack/react-query";
import { fetchListingsByCategory } from "../api/listings";
import { HorizontalCard } from "@/components/HorizontalCard";
import { useTheme } from "@/theme/useTheme";
import { ThemedText } from "@/components/ThemedText";

export default function CategoryScreen() {
  const route = useRoute<any>();
  const nav = useNavigation<any>();
  const { id } = route.params as { id: string };
  const { data, isLoading } = useQuery({
    queryKey: ["category", id],
    queryFn: () => fetchListingsByCategory(id, { page: 1, pageSize: 50 }),
  });
  const { theme } = useTheme();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.bg }}>
        <ActivityIndicator />
        <ThemedText>Loading…</ThemedText>
      </View>
    );
  }

  if (data?.data?.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: theme.colors.bg }}>
        <ThemedText>No listings found.</ThemedText>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <FlatList
        data={data?.data || []}
        keyExtractor={(x) => x.title}
        contentContainerStyle={{ paddingHorizontal: 15, paddingVertical: 10 }}
        renderItem={({ item }) => (
          <View>
            <HorizontalCard
            key={item.id}
            item={item} 
            adKey="categoryscreen"
            threshold={5}
            />
          </View>
        )}
      />
    </View>
  );
}
