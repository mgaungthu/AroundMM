import React from "react";
import { View, Pressable, Text } from "react-native";
import { useTheme } from "@/theme/useTheme";

type Segment = "Description" | "Location" | "Additional";

interface Props {
  value: Segment;
  onChange: (v: Segment) => void;
}

export const Segments: React.FC<Props> = ({ value, onChange }) => {
  const { theme } = useTheme();
  const items: Segment[] = ["Description", "Location", "Additional"];
  return (
    <View
      style={{
        flexDirection: "row",
        borderTopWidth: 1,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
      }}
    >
      {items.map((t) => {
        const active = value === t;
        return (
          <Pressable
            key={t}
            onPress={() => onChange(t)}
            style={{
              flex: 1,
              paddingVertical: 12,
              alignItems: "center",
              borderTopWidth: 3,
              borderTopColor: active ? theme.colors.primary : "transparent",
            }}
          >
            <Text
              style={{
                fontWeight: active ? "700" : "500",
                color: active
                  ? theme.colors.primary
                  : theme.colors.light.inactive,
              }}
            >
              {t}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};