import { Redirect, Stack } from 'expo-router';

import { useAuthStore } from '@/store/useAuthStore';

/** Everything behind the login lives in this group. */
export default function AppLayout() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  if (!isAuthenticated) {
    return <Redirect href="/welcome" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#F5F7FB' } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="room/[id]" />
      <Stack.Screen name="tenants" />
      <Stack.Screen name="payment/new" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
