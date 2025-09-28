import React from "react";
import { Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  onPress?: () => void;
}

export const Row: React.FC<Props> = ({ icon, text, onPress }) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 10,
      }}
    >
      <Ionicons name={icon} size={20} color={theme.colors.text} />
      <Text style={{ color: theme.colors.text }}>{text}</Text>
    </Pressable>
  );
};