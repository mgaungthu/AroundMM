import React from "react";
import { Text } from "react-native";
import { useTheme } from "@/theme/useTheme";

export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();
  return (
    <Text style={{ fontSize: 18, fontWeight: "700", color: theme.colors.text }}>
      {children}
    </Text>
  );
};