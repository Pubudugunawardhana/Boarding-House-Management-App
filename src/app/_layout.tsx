import '../../global.css';

import { Image } from 'expo-image';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { cssInterop } from 'nativewind';
import { useEffect } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthStore } from '@/store/useAuthStore';

// Allow `className` on expo-image's <Image />.
cssInterop(Image, { className: 'style' });

SplashScreen.preventAutoHideAsync().catch(() => undefined);

/**
 * Root navigator.
 *
 * Auth gating is done with <Redirect /> inside the route groups:
 *   - `/welcome` and `/login` redirect to `/` when signed in
 *   - the `(app)` group redirects to `/welcome` when signed out
 */
export default function RootLayout() {
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const setHasHydrated = useAuthStore((s) => s.setHasHydrated);

  // Safety net: never stay stuck on the splash if storage is unavailable.
  useEffect(() => {
    const t = setTimeout(() => setHasHydrated(true), 1500);
    return () => clearTimeout(t);
  }, [setHasHydrated]);

  useEffect(() => {
    if (hasHydrated) SplashScreen.hideAsync().catch(() => undefined);
  }, [hasHydrated]);

  if (!hasHydrated) {
    return <View className="flex-1 bg-primary-600" />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F5F7FB' } }}>
        <Stack.Screen name="(app)" />
        <Stack.Screen name="welcome" />
        <Stack.Screen name="login" />
      </Stack>
    </SafeAreaProvider>
  );
}
