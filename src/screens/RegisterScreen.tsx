import React, { useState } from "react";
import {
  View,
  TextInput,
  Pressable,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/theme/useTheme";
import PhoneInput from "@/components/register/PhoneInput";
import { api } from "@/api/client";
import { useAuth } from "@/context/AuthContext";
import { register } from "@/api/auth";
import Toast from "react-native-toast-message";

interface RegisterForm {
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  phone_code: string;
  phone: string;
  country_code: string;
  country: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterScreen() {
  const { theme } = useTheme();
  const nav = useNavigation<any>();
  const { MakeLogin } = useAuth();

  const [form, setForm] = useState<RegisterForm>({
    firstname: "",
    lastname: "",
    username: "",
    email: "",
    phone_code: "",
    phone: "",
    country_code: "",
    country: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const updateField = (field: keyof RegisterForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    const newErrors: string[] = [];
    if (!form.firstname.trim())
      newErrors.push("The firstname field is required.");
    if (!form.lastname.trim())
      newErrors.push("The lastname field is required.");
    if (!form.username.trim())
      newErrors.push("The username field is required.");
    if (!form.email.trim()) newErrors.push("The email field is required.");
    if (!form.phone_code.trim())
      newErrors.push("The phone code field is required.");
    if (!form.phone.trim()) newErrors.push("The phone field is required.");
    if (!form.country_code.trim())
      newErrors.push("The country code field is required.");
    if (!form.country.trim()) newErrors.push("The country field is required.");
    if (!form.password.trim())
      newErrors.push("The password field is required.");
    if (!form.confirmPassword.trim())
      newErrors.push("The confirm password field is required.");
    if (form.password !== form.confirmPassword)
      newErrors.push("The password and confirm password fields must match.");
    return newErrors;
  };

  const handlePhoneChange = (data: {
    phone_code: string;
    phone: string;
    country_code: string;
    country: string;
  }) => {
    setForm((prev) => ({ ...prev, ...data }));
  };

  const handleRegister = async () => {
    const errors = validate();
    if (errors.length > 0) {
      setErrors(errors);
      return;
    }
    setSubmitting(true);
    console.log(form);

    // Prepare payload: copy form, rename confirmPassword to password_confirmation, remove confirmPassword
    const payload = {
      ...form,
      password_confirmation: form.confirmPassword,
    };
    delete (payload as any).confirmPassword;

    try {
      const { data } = await register(payload);
      console.log("✅ Registered:", data);
      if (data?.token) {
        await MakeLogin(data.token);
        Alert.alert("Success", "User registered successfully.");
        Toast.show({
          type: "success",
          text1: "Account`s created.",
          text2: `User registered successfully.`,
        });
        // @ts-ignore
        nav.navigate("AppDrawer", {
          screen: "MainTabs",
          params: { screen: "Home" },
        });
      }
    } catch (e) {
      console.error("Register error:", e);
    }
    setSubmitting(false);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 10 }}
        style={{ backgroundColor: theme.colors.bg, padding: 16 }}
      >
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View>
            {(
              [
                { key: "firstname", label: "First Name" },
                { key: "lastname", label: "Last Name" },
                { key: "username", label: "Username" },
                { key: "email", label: "Email" },
              ] as const
            ).map(({ key, label }) => (
              <TextInput
                key={key}
                style={{
                  borderWidth: 1,
                  borderColor: theme.colors.border,
                  padding: 10,
                  borderRadius: 6,
                  marginBottom: 12,
                  color: theme.colors.text,
                }}
                placeholder={label}
                placeholderTextColor={theme.colors.textMuted}
                value={form[key]}
                onChangeText={(v) => updateField(key, v)}
                autoCapitalize="none"
              />
            ))}

            <PhoneInput onChange={handlePhoneChange} theme={theme} />
            {/* Password field */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: theme.colors.border,
                borderRadius: 6,
                marginBottom: 12,
              }}
            >
              <TextInput
                style={{
                  flex: 1,
                  padding: 10,
                  color: theme.colors.text,
                }}
                placeholder="Password"
                placeholderTextColor={theme.colors.textMuted}
                value={form.password}
                secureTextEntry={!showPassword}
                onChangeText={(v) => updateField("password", v)}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowPassword((prev) => !prev)}
                style={{ paddingHorizontal: 10, paddingVertical: 8 }}
              >
                <Ionicons
                  name={showPassword ? "eye-off" : "eye"}
                  size={22}
                  color={theme.colors.textMuted}
                />
              </TouchableOpacity>
            </View>

            {/* Confirm Password field */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1,
                borderColor: theme.colors.border,
                borderRadius: 6,
                marginBottom: 12,
              }}
            >
              <TextInput
                style={{
                  flex: 1,
                  padding: 10,
                  color: theme.colors.text,
                }}
                placeholder="Confirm Password"
                placeholderTextColor={theme.colors.textMuted}
                value={form.confirmPassword}
                secureTextEntry={!showConfirmPassword}
                onChangeText={(v) => updateField("confirmPassword", v)}
                autoCapitalize="none"
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword((prev) => !prev)}
                style={{ paddingHorizontal: 10, paddingVertical: 8 }}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={22}
                  color={theme.colors.textMuted}
                />
              </TouchableOpacity>
            </View>

            {errors.length > 0 && (
              <View style={{ marginBottom: 16 }}>
                {errors.map((err, i) => (
                  <ThemedText key={i} style={{ color: theme.colors.danger }}>
                    {err}
                  </ThemedText>
                ))}
              </View>
            )}
          </View>

          <View>
            <Pressable
              onPress={handleRegister}
              disabled={submitting}
              style={({ pressed }) => [
                {
                  padding: 14,
                  borderRadius: 6,
                  alignItems: "center",
                  backgroundColor: pressed
                    ? theme.colors.primary + "cc"
                    : theme.colors.primary,
                },
                submitting && { backgroundColor: theme.colors.border },
              ]}
            >
              <ThemedText
                style={{
                  color: theme.colors.buttonPrimaryText,
                  fontWeight: "600",
                }}
              >
                {submitting ? "Registering..." : "Register"}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
