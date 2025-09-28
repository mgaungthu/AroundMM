import React from "react";
import { View, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/theme/useTheme";
import { Linking } from "react-native";

interface Props {
  urls: string[];
}

export const SocialIcons: React.FC<Props> = ({ urls }) => {
  const { theme } = useTheme();
  const iconFor = (u: string): keyof typeof Ionicons.glyphMap => {
    const L = u.toLowerCase();
    if (L.includes("facebook")) return "logo-facebook";
    if (L.includes("twitter") || L.includes("x.com")) return "logo-twitter";
    if (L.includes("instagram")) return "logo-instagram";
    if (L.includes("youtube")) return "logo-youtube";
    if (L.includes("linkedin")) return "logo-linkedin";
    if (L.includes("t.me") || L.includes("telegram")) return "paper-plane-outline";
    return "globe-outline";
  };
  return (
    <View style={{ flexDirection: "row", gap: 14, flexWrap: "wrap" }}>
      {urls.map((u, i) => (
        <Pressable
          key={i}
          onPress={() => Linking.openURL(u)}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            borderWidth: 1,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name={iconFor(u)} size={20} color={theme.colors.text} />
        </Pressable>
      ))}
    </View>
  );
};