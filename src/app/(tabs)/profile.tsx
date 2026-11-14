import {
  Bell,
  Building2,
  ChevronRight,
  CircleHelp,
  DatabaseBackup,
  LogOut,
  RotateCcw,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SelectSheet } from '@/components/SelectSheet';
import { roomSummary, useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';

interface MenuItem {
  key: string;
  label: string;
  icon: LucideIcon;
  hint?: string;
}

const MENU: MenuItem[] = [
  { key: 'account', label: 'Account Information', icon: UserRound },
  { key: 'property', label: 'Property Settings', icon: Building2 },
  { key: 'backup', label: 'Data Backup', icon: DatabaseBackup },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'help', label: 'Help & FAQ', icon: CircleHelp },
  { key: 'terms', label: 'Terms & Privacy', icon: ShieldCheck },
];

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const rooms = useAppStore((s) => s.rooms);
  const resetDemoData = useAppStore((s) => s.resetDemoData);
  const [toast, setToast] = useState<string | null>(null);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const summary = roomSummary(rooms);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const onMenu = (item: MenuItem) => setToast(`${item.label} is coming soon`);

  return (
    <Screen>
      <ScreenHeader title="Profile" back={false} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="items-center rounded-3xl bg-white px-4 pb-5 pt-6">
          <View className="rounded-full border-4 border-primary-100">
            <Avatar uri={user?.avatar} name={user?.name ?? 'User'} size={88} />
          </View>
          <Text className="mt-3 text-xl font-bold text-ink-900">{user?.name ?? 'User'}</Text>
          <Text className="mt-0.5 text-sm text-ink-500">{user?.email}</Text>
          <View className="mt-3 rounded-full bg-primary-50 px-3 py-1">
            <Text className="text-xs font-semibold text-primary-700">
              {user?.role ?? 'Owner'} • {user?.propertyName ?? 'Property'}
            </Text>
          </View>
          <View className="mt-5 w-full flex-row border-t border-ink-100 pt-4">
            <Stat label="Rooms" value={summary.total} />
            <Stat label="Occupied" value={summary.occupied} />
            <Stat label="Occupancy" value={`${summary.occupancyRate}%`} />
          </View>
        </View>

        <View className="mt-4 overflow-hidden rounded-2xl bg-white">
          {MENU.map((item, i) => {
            const Icon = item.icon;
            return (
              <Pressable
                key={item.key}
                onPress={() => onMenu(item)}
                accessibilityRole="button"
                className={`flex-row items-center px-4 py-3.5 active:bg-ink-100 ${i < MENU.length - 1 ? 'border-b border-ink-100' : ''}`}
              >
                <View className="h-9 w-9 items-center justify-center rounded-xl bg-primary-50">
                  <Icon size={18} color="#2563EB" />
                </View>
                <Text className="ml-3 flex-1 text-[15px] text-ink-900">{item.label}</Text>
                <ChevronRight size={18} color="#CBD5E1" />
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={() => {
            resetDemoData();
            setToast('Demo data has been reset');
          }}
          accessibilityRole="button"
          className="mt-4 flex-row items-center rounded-2xl bg-white px-4 py-3.5 active:bg-ink-100"
        >
          <View className="h-9 w-9 items-center justify-center rounded-xl bg-ink-100">
            <RotateCcw size={18} color="#334155" />
          </View>
          <View className="ml-3 flex-1">
            <Text className="text-[15px] text-ink-900">Reset Demo Data</Text>
            <Text className="text-xs text-ink-500">Restore the sample rooms, tenants and payments</Text>
          </View>
        </Pressable>

        <PrimaryButton
          label="Logout"
          variant="danger"
          icon={<LogOut size={18} color="#B91C1C" />}
          onPress={() => setConfirmLogout(true)}
          className="mt-6"
        />
        <Text className="mt-4 text-center text-xs text-ink-400">RentSync v1.0.0</Text>
      </ScrollView>

      {toast ? (
        <View className="absolute bottom-6 left-6 right-6 items-center rounded-2xl bg-ink-900 px-4 py-3">
          <Text className="text-sm font-medium text-white">{toast}</Text>
        </View>
      ) : null}

      <SelectSheet
        visible={confirmLogout}
        title="Log out of RentSync?"
        options={[
          { value: 'logout', label: 'Yes, log me out', subtitle: 'You can sign back in at any time' },
          { value: 'cancel', label: 'Cancel' },
        ]}
        value={null}
        onSelect={(v) => {
          if (v === 'logout') logout();
        }}
        onClose={() => setConfirmLogout(false)}
      />
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <View className="flex-1 items-center">
      <Text className="text-lg font-bold text-ink-900">{value}</Text>
      <Text className="text-xs text-ink-500">{label}</Text>
    </View>
  );
}
