import { useState, useEffect } from "react";
import {
  View,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

import { useQuery } from "@tanstack/react-query";
import { fetchListings } from "../api/listings";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";
import { HorizontalCard } from "@/components/HorizontalCard";
import AdBanner from "@/components/AdBanner";

export default function SearchScreen() {
  const nav = useNavigation<any>();
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [radius, setRadius] = useState("");
  const [page, setPage] = useState(1);
  const [listings, setListings] = useState<any[]>([]);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [sortModalVisible, setSortModalVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Newest To Oldest");

  const { theme } = useTheme();

  const { data, isFetching, isLoading } = useQuery({
    queryKey: ["search", q, category, radius, page, selectedSort],
    queryFn: () =>
      fetchListings({
        search: q,
        category: category,
        radius: radius ? Number(radius) : undefined,
        page,
        pageSize: 30,
        sort: selectedSort,
      }),
    enabled: true,
  });

  useEffect(() => {
    if (page === 1) {
      console.log(data);
      setListings(data?.data || []);
    } else if (data?.data) {
      setListings((prev) => [...prev, ...data.data]);
    }
  }, [data, page]);

  const onEndReached = () => {
    if (!isFetching && data?.data?.length === 30) {
      setPage((prev) => prev + 1);
    }
  };

  // Reset page and listings when filters or sort change
  useEffect(() => {
    setPage(1);
  }, [q, category, radius, selectedSort]);

  // Local states for modal inputs
  const [tempQ, setTempQ] = useState(q);
  const [tempCategory, setTempCategory] = useState(category);
  const [tempRadius, setTempRadius] = useState(radius);

  const openFilterModal = () => {
    setTempQ(q);
    setTempCategory(category);
    setTempRadius(radius);
    setFilterModalVisible(true);
  };

  const applyFilters = () => {
    setQ(tempQ);
    setCategory(tempCategory);
    setRadius(tempRadius);
    setFilterModalVisible(false);
  };

  const cancelFilters = () => {
    setFilterModalVisible(false);
  };

  const sortOptions = [
    "Newest To Oldest",
    "Oldest To New",
    "Alphabetically [a-z]",
    "Alphabetically [z-a]",
  ];

  const selectSortOption = (option: string) => {
    setSelectedSort(option);
    setSortModalVisible(false);
  };

  const resetFilters = () => {
    setQ("");
    setCategory("");
    setRadius("");
    setSelectedSort("Newest To Oldest");
    setPage(1);
    // setListings([]);
    // Reset modal temp states
    setTempQ("");
    setTempCategory("");
    setTempRadius("");
    // Close modals if open
    setFilterModalVisible(false);
    setSortModalVisible(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <AdBanner key="search-banner" />
        {/* Filter/Sort/Reset buttons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            paddingVertical: 10,
            borderBottomWidth: 1,
            borderBottomColor: theme.colors.primary,
            backgroundColor: theme.colors.primary,
          }}
        >
          <TouchableOpacity
            style={{ alignItems: "center" }}
            onPress={openFilterModal}
          >
            <Ionicons name="filter-sharp" size={24} color="#fff" />
            <Text style={{ fontSize: 12, marginTop: 2, color: "#fff" }}>
              Filter
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ alignItems: "center" }}
            onPress={() => setSortModalVisible(true)}
          >
            <Ionicons name="stats-chart-sharp" size={24} color="#fff" />
            <Text style={{ fontSize: 12, marginTop: 2, color: "#fff" }}>
              Sort
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ alignItems: "center" }}
            onPress={resetFilters}
          >
            <Ionicons name="refresh-sharp" size={24} color="#fff" />
            <Text style={{ fontSize: 12, marginTop: 2, color: "#fff" }}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>

        {/* Header showing total results */}
        <View
          style={{
            paddingHorizontal: 15,
            paddingVertical: 8,
            backgroundColor: "#fff",
            borderBottomWidth: 1,
            borderBottomColor: "#ddd",
          }}
        >
          <Text style={{ fontWeight: "600", fontSize: 16 }}>
            {data?.total ? `${data.total} Results found` : "0 Results found"}
          </Text>
        </View>

        {isLoading ? (
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={{ marginTop: 10 }}>Loading…</Text>
          </View>
        ) : (
          <FlatList
            data={listings}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <HorizontalCard
               key={item.id}
              item={item} 
              adKey="searchscreen"
              threshold={5}
              />
            )}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: 15, paddingVertical: 10 }}
          />
        )}

        <Modal
          visible={filterModalVisible}
          transparent
          animationType="fade"
          onRequestClose={cancelFilters}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <TextInput
                placeholder="Search query"
                value={tempQ}
                onChangeText={setTempQ}
                style={styles.input}
                autoFocus
              />
              <TextInput
                placeholder="Category"
                value={tempCategory}
                onChangeText={setTempCategory}
                style={styles.input}
              />
              <TextInput
                placeholder="Radius (km)"
                value={tempRadius}
                onChangeText={setTempRadius}
                keyboardType="numeric"
                style={styles.input}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 15,
                }}
              >
                <TouchableOpacity
                  onPress={applyFilters}
                  style={styles.buttonApply}
                >
                  <Text style={{ color: "#fff", fontWeight: "600" }}>
                    Apply
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={cancelFilters}
                  style={styles.buttonCancel}
                >
                  <Text style={{ color: "#333", fontWeight: "600" }}>
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        <Modal
          visible={sortModalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setSortModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.sortModalContent}>
              <View style={styles.sortHeader}>
                <Text style={styles.sortTitle}>Sort By</Text>
                <TouchableOpacity onPress={() => setSortModalVisible(false)}>
                  <MaterialIcons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.sortOptionRow}
                  onPress={() => selectSortOption(option)}
                >
                  <Text style={styles.sortOptionText}>{option}</Text>
                  {selectedSort === option ? (
                    <MaterialIcons name="check-box" size={24} color="#111" />
                  ) : (
                    <MaterialIcons
                      name="check-box-outline-blank"
                      size={24}
                      color="#999"
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    fontSize: 16,
  },
  buttonApply: {
    flex: 1,
    backgroundColor: "#111",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginRight: 10,
  },
  buttonCancel: {
    flex: 1,
    backgroundColor: "#eee",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  sortModalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 15,
    elevation: 5,
  },
  sortHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingBottom: 8,
  },
  sortTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
  sortOptionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  sortOptionText: {
    fontSize: 16,
    color: "#333",
  },
});
