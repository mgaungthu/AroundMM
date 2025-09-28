import * as SecureStore from "expo-secure-store";

export async function saveAuth(token: string) {
  await SecureStore.setItemAsync("accessToken", token, {
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
  });
}

export async function saveUserInfo(user: any) {
  await SecureStore.setItemAsync("user", JSON.stringify(user), {
    keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
  });
}

export async function getAuth() {
  const token = await SecureStore.getItemAsync("accessToken");
  const userData = await SecureStore.getItemAsync("user");
  const user = userData ? JSON.parse(userData) : null;

  console.log("getAuth ->", { token, user });
  return { token, user };
}

export async function clearAuth() {
  await SecureStore.deleteItemAsync("accessToken");
  await SecureStore.deleteItemAsync("user");
}
