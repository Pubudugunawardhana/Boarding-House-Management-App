import { Image } from 'expo-image';
import { Link, Redirect, router } from 'expo-router';
import { BarChart3, DoorOpen, Wallet } from 'lucide-react-native';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { HOUSE_IMAGE } from '@/data/mock';
import { useAuthStore } from '@/store/useAuthStore';

const FEATURES = [
  { icon: DoorOpen, title: 'Easy Room Management', body: 'Track every room, its status and who lives there.' },
  { icon: Wallet, title: 'Smarter Payments', body: 'Record rent, spot late payers and never lose a receipt.' },
  { icon: BarChart3, title: 'Complete Reports', body: 'Income and occupancy insights at a glance.' },
];

export default function OnboardingScreen() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  if (isAuthenticated) return <Redirect href="/" />;

  return (
    <Screen bottom className="bg-white">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="items-center px-6 pt-10">
          <Logo size={76} tagline="Manage your rental property with ease" />
        </View>

        <View className="mt-8 px-6">
          <View className="overflow-hidden rounded-3xl bg-primary-50">
            <Image
              source={{ uri: HOUSE_IMAGE }}
              style={{ width: '100%', height: 220 }}
              contentFit="cover"
              transition={300}
              accessibilityLabel="Modern residential building"
            />
            <View className="absolute bottom-3 left-3 rounded-xl bg-white/90 px-3 py-2">
              <Text className="text-[11px] font-semibold uppercase tracking-wide text-primary-700">Maple Street</Text>
              <Text className="text-xs text-ink-700">24 rooms • 75% occupied</Text>
            </View>
          </View>
        </View>

        <View className="mt-7 px-6">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <View key={title} className="mb-3 flex-row items-center rounded-2xl bg-surface p-3.5">
              <View className="h-11 w-11 items-center justify-center rounded-xl bg-primary-600">
                <Icon size={20} color="#FFFFFF" />
              </View>
              <View className="ml-3 flex-1">
                <Text className="text-[15px] font-semibold text-ink-900">{title}</Text>
                <Text className="mt-0.5 text-xs text-ink-500">{body}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="flex-1" />

        <View className="px-6 pb-6 pt-6">
          <PrimaryButton label="Start Now" onPress={() => router.replace('/login')} />
          <View className="mt-4 flex-row items-center justify-center">
            <Text className="text-sm text-ink-500">Already have an account? </Text>
            <Link href="/login" replace asChild>
              <Pressable hitSlop={8}>
                <Text className="text-sm font-semibold text-primary-600">Login</Text>
              </Pressable>
            </Link>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
