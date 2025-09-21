import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        {/* Auth Screens */}
        <Stack.Screen name="welcome" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />

        {/* Tabs (main app) */}
        <Stack.Screen name="(tabs)" />

        {/* Nested routes for dynamic navigation */}
        <Stack.Screen name="artists/[mood]" />
        <Stack.Screen name="songs/[artist]" />
        <Stack.Screen name="player/[artist]/[song]" />
      </Stack>

      <StatusBar style="light" />
    </>
  );
}
