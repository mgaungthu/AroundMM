import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Modal, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemedText } from "../ThemedText";

const COUNTRIES = [
  { name: "Thailand", code: "TH", dialCode: "+66", flag: "🇹🇭" },
  { name: "Myanmar", code: "MM", dialCode: "+95", flag: "🇲🇲" },
  { name: "United States", code: "US", dialCode: "+1", flag: "🇺🇸" },
];

interface Props {
  onChange: (data: { phone_code: string; phone: string; country_code: string; country: string }) => void;
  theme:any
}

export default function PhoneInput({ onChange , theme}: Props) {
  const [selected, setSelected] = useState(COUNTRIES[0]);
  const [phone, setPhone] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [search, setSearch] = useState("");

  const handleSelect = (country: typeof COUNTRIES[number]) => {
    setSelected(country);
    setModalVisible(false);
    onChange({
      phone_code: country.dialCode,
      phone,
      country_code: country.code,
      country: country.name,
    });
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    onChange({
      phone_code: selected.dialCode,
      phone: value,
      country_code: selected.code,
      country: selected.name,
    });
  };

  const filteredCountries = COUNTRIES.filter(
    (country) =>
      country.name.toLowerCase().includes(search.toLowerCase()) ||
      country.dialCode.includes(search)
  );

  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.selector}>
        <ThemedText style={{ fontSize: 20 }}>{selected.flag}</ThemedText>
        <ThemedText style={{ marginLeft: 6 }}>{selected.dialCode}</ThemedText>
      </TouchableOpacity>

      <TextInput
        testID="phone-input"
        style={styles.phoneInput}
        placeholder="Phone Number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={handlePhoneChange}
      />

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.bg }}>
          <TouchableOpacity
            onPress={() => setModalVisible(false)}
            style={{ alignSelf: "flex-end", padding: 16 }}
          >
            <ThemedText style={{ fontSize: 16, color: "#007AFF" }}>Close</ThemedText>
          </TouchableOpacity>
          <TextInput
            style={styles.searchInput}
            placeholder="Search country"
            value={search}
            onChangeText={setSearch}
          />
          <FlatList
            data={filteredCountries}
            keyExtractor={(item) => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.countryItem} onPress={() => handleSelect(item)}>
                <ThemedText style={{ fontSize: 20 }}>{item.flag}</ThemedText>
                <ThemedText style={{ marginLeft: 8 }}>{item.name} ({item.dialCode})</ThemedText>
              </TouchableOpacity>
            )}
          />
        </SafeAreaView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  selector: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 8, 
    borderRightWidth:0.8,
    paddingEnd:10 
  },
  phoneInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 6,
  },
  countryItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    margin: 12,
    borderRadius: 6,
  },
});