import type { BottomTabBarProps } from 'expo-router/tabs';
import { router } from 'expo-router';
import { BarChart3, DoorOpen, Home, Plus, User, Wallet, type LucideIcon } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  index: { icon: Home, label: 'Home' },
  rooms: { icon: DoorOpen, label: 'Rooms' },
  payments: { icon: Wallet, label: 'Payments' },
  reports: { icon: BarChart3, label: 'Reports' },
  profile: { icon: User, label: 'Profile' },
};

const ORDER = ['index', 'rooms', '__fab__', 'payments', 'reports', 'profile'];

/** Custom bottom tab bar with a centre "+" button for adding a payment. */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const routesByName = new Map(state.routes.map((r, i) => [r.name, { route: r, index: i }]));

  return (
    <View
      className="flex-row items-end border-t border-ink-200 bg-white px-2"
      style={{ paddingBottom: Math.max(insets.bottom, 10), paddingTop: 8 }}
    >
      {ORDER.map((name) => {
        if (name === '__fab__') {
          return (
            <View key={name} className="flex-1 items-center">
              <Pressable
                onPress={() => router.push('/payment/new')}
                accessibilityRole="button"
                accessibilityLabel="Add payment"
                className="h-14 w-14 items-center justify-center rounded-full bg-primary-600 active:bg-primary-700"
                style={{
                  marginTop: -28,
                  shadowColor: '#2563EB',
                  shadowOpacity: 0.35,
                  shadowRadius: 10,
                  shadowOffset: { width: 0, height: 6 },
                  elevation: 6,
                }}
              >
                <Plus size={26} color="#FFFFFF" strokeWidth={2.5} />
              </Pressable>
            </View>
          );
        }
        const entry = routesByName.get(name);
        const meta = ICONS[name];
        if (!entry || !meta) return <View key={name} className="flex-1" />;
        const focused = state.index === entry.index;
        const Icon = meta.icon;
        const onPress = () => {
          if (!focused) navigateToTab(entry.route.key);
        };
        return (
          <Pressable
            key={name}
            onPress={onPress}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={meta.label}
            className="flex-1 items-center justify-center py-1"
          >
            <Icon size={22} color={focused ? '#2563EB' : '#94A3B8'} strokeWidth={focused ? 2.4 : 2} />
            <Text className={`mt-1 text-[11px] ${focused ? 'font-semibold text-primary-600' : 'text-ink-400'}`}>
              {meta.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
