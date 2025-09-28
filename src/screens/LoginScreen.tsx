import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  ActivityIndicator,
  Image,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/theme/useTheme";
import { login } from "@/api/auth";
import { useAuth } from "@/context/AuthContext";
import { KeyboardAvoidingWidget } from "@/components/KeyboardAvoidingWidget";

export default function LoginScreen({ navigation }: any) {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { MakeLogin } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);

    try {
      const res = await login(email, password);
      console.log("User logged in:", res);

      // ✅ Save token + user securely
      if (res?.token) {
        await MakeLogin(res?.token);
        navigation.navigate("AppDrawer", {
          screen: "MainTabs",
          params: { screen: "Home" },
        });
      }
    } catch (err) {
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingWidget>
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 20,
          backgroundColor: theme.colors.bg,
        }}
      >
        <Image
          source={require("../../assets/logo.png")}
          style={{
            width: 100,
            height: 100,
            alignSelf: "center",
            marginBottom: 24,
          }}
          resizeMode="contain"
        />

        <ThemedText
          type="title"
          style={{
            fontSize: 28,
            marginBottom: 32,
            textAlign: "center",
            color: theme.colors.text,
          }}
        >
          Welcome Back
        </ThemedText>

        {/* Email */}
        <TextInput
          placeholder="Email"
          placeholderTextColor={theme.colors.light.textMuted}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 12,
            padding: 14,
            marginBottom: 16,
            color: theme.colors.text,
          }}
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          placeholderTextColor={theme.colors.light.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
            borderWidth: 1,
            borderColor: theme.colors.border,
            borderRadius: 12,
            padding: 14,
            marginBottom: 24,
            color: theme.colors.text,
          }}
        />

        {/* Login Button */}
        <Pressable
          onPress={handleLogin}
          disabled={loading}
          style={{
            backgroundColor: theme.colors.primary,
            padding: 16,
            borderRadius: 12,
            alignItems: "center",
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={{ color: theme.colors.buttonPrimaryText }}>
              Log In
            </ThemedText>
          )}
        </Pressable>

        {/* Register Link */}
        <Pressable
          onPress={() => navigation.navigate("Register")}
          style={{ marginTop: 20 }}
        >
          <ThemedText type="link" style={{ textAlign: "center" }}>
            Don’t have an account? Sign Up
          </ThemedText>
        </Pressable>
      </SafeAreaView>
    </KeyboardAvoidingWidget>
  );
}
