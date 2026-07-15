import * as SecureStore from "expo-secure-store";

/**
 * Wraps expo-secure-store (iOS Keychain / Android Keystore) so the rest of
 * the app never touches the raw storage API directly — matches the "one
 * file owns cookie policy" pattern from the web versions' lib/auth/cookies.js.
 */
const ACCESS_TOKEN_KEY = "brisk_access_token";
const REFRESH_TOKEN_KEY = "brisk_refresh_token";

export async function saveTokens({ accessToken, refreshToken }) {
  await SecureStore.setItemAsync(ACCESS_TOKEN_KEY, accessToken);
  await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
}

export async function getAccessToken() {
  return SecureStore.getItemAsync(ACCESS_TOKEN_KEY);
}

export async function getRefreshToken() {
  return SecureStore.getItemAsync(REFRESH_TOKEN_KEY);
}

export async function clearTokens() {
  await SecureStore.deleteItemAsync(ACCESS_TOKEN_KEY);
  await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
}
