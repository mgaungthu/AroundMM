import React, { useMemo } from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";

interface Props {
  value: number;
}

export const RatingStars: React.FC<Props> = ({ value }) => {
  const { theme } = useTheme();

  const stars = useMemo(() => {
    const arr = [];
    for (let i = 1; i <= 5; i++) {
      const diff = value - i;
      const name =
        diff >= 0 ? "star" : diff > -1 ? "star-half" : "star-outline";
      arr.push(
        <Ionicons
          key={i}
          name={name as any}
          size={16}
          color={theme.colors.warning || "#F59E0B"}
          style={{ marginRight: 2 }}
        />
      );
    }
    return arr;
  }, [value]);
  return <View style={{ flexDirection: "row", alignItems: "center" }}>{stars}</View>;
};