import { ReactNode } from "react";
import { KeyboardAvoidingView, Platform } from "react-native";

export function KeyboardAvoidingWidget({ children }: { children: ReactNode }) {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={{ flex: 1 }}
    >
      {children}
    </KeyboardAvoidingView>
  );
}