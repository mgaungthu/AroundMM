import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
}

export const PillRow: React.FC<Props> = ({ icon, title, value }) => {
  const { theme } = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 14,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Ionicons name={icon} size={22} color={theme.colors.primary} />
        <Text style={{ color: theme.colors.text, fontWeight: "600" }}>
          {title}
        </Text>
      </View>
      {value ? (
        <Text style={{ color: theme.colors.text }}>{value}</Text>
      ) : (
        <Ionicons
          name="chevron-forward"
          size={18}
          color={theme.colors.light.inactive}
        />
      )}
    </View>
  );
};