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

export default function RootLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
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
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
        </Stack.Protected>
        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="room/[id]" />
          <Stack.Screen name="tenants" />
          <Stack.Screen name="payment/new" options={{ presentation: 'modal' }} />
        </Stack.Protected>
      </Stack>
    </SafeAreaProvider>
  );
}
