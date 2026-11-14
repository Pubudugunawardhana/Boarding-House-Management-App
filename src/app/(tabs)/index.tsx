import { Link } from 'expo-router';
import { BarChart3, Bell, Building2, DoorOpen, Users, Wallet } from 'lucide-react-native';
import { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { PaymentCard } from '@/components/PaymentCard';
import { QuickAction } from '@/components/QuickAction';
import { Screen } from '@/components/Screen';
import { CURRENT_MONTH, monthTotals, paymentsForMonth, roomSummary, useAppStore } from '@/store/useAppStore';
import { useAuthStore } from '@/store/useAuthStore';
import { formatCurrency, monthLabel } from '@/utils/format';

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const rooms = useAppStore((s) => s.rooms);
  const tenants = useAppStore((s) => s.tenants);
  const payments = useAppStore((s) => s.payments);

  const summary = useMemo(() => roomSummary(rooms), [rooms]);
  const totals = useMemo(() => monthTotals(payments, CURRENT_MONTH), [payments]);
  const recent = useMemo(() => paymentsForMonth(payments, CURRENT_MONTH).slice(0, 4), [payments]);
  const tenantById = useMemo(() => new Map(tenants.map((t) => [t.id, t])), [tenants]);

  const firstName = user?.name.split(' ')[0] ?? 'there';

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-5 pt-3">
          <View className="flex-row items-center">
            <Avatar uri={user?.avatar} name={user?.name ?? 'User'} size={44} />
            <View className="ml-3">
              <Text className="text-lg font-bold text-ink-900">Hello, {firstName} 👋</Text>
              <Text className="text-xs text-ink-500">Welcome back to RentSync</Text>
            </View>
          </View>
          <Pressable
            accessibilityLabel="Notifications"
            className="h-10 w-10 items-center justify-center rounded-full bg-white active:bg-ink-100"
          >
            <Bell size={20} color="#334155" />
            <View className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-danger-500" />
          </Pressable>
        </View>

        {/* Summary card */}
        <View className="mx-5 mt-5 overflow-hidden rounded-3xl bg-primary-600 p-5">
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="text-sm font-medium text-primary-100">Total Rooms</Text>
              <Text className="mt-1 text-4xl font-extrabold text-white">{summary.total}</Text>
            </View>
            <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Building2 size={24} color="#FFFFFF" />
            </View>
          </View>
          <View className="mt-4 flex-row">
            <View className="mr-2 flex-row items-center rounded-full bg-white px-3 py-1.5">
              <View className="mr-1.5 h-2 w-2 rounded-full bg-success-500" />
              <Text className="text-xs font-semibold text-ink-900">{summary.occupied} Occupied</Text>
            </View>
            <View className="flex-row items-center rounded-full bg-white/20 px-3 py-1.5">
              <View className="mr-1.5 h-2 w-2 rounded-full bg-warning-500" />
              <Text className="text-xs font-semibold text-white">{summary.vacant} Vacant</Text>
            </View>
          </View>
          <View className="mt-4 flex-row items-center justify-between border-t border-white/15 pt-3">
            <Text className="text-xs text-primary-100">Collected in {monthLabel(CURRENT_MONTH, true)}</Text>
            <Text className="text-sm font-bold text-white">{formatCurrency(totals.income)}</Text>
          </View>
        </View>

        {/* Quick actions */}
        <View className="mx-5 mt-5 flex-row rounded-2xl bg-white px-2 py-4">
          <QuickAction label="Rooms" href="/(tabs)/rooms" icon={<DoorOpen size={24} color="#2563EB" />} />
          <QuickAction label="Tenants" href="/tenants" icon={<Users size={24} color="#2563EB" />} />
          <QuickAction label="Payments" href="/(tabs)/payments" icon={<Wallet size={24} color="#2563EB" />} />
          <QuickAction label="Reports" href="/(tabs)/reports" icon={<BarChart3 size={24} color="#2563EB" />} />
        </View>

        {/* Recent payments */}
        <View className="mx-5 mt-6 flex-row items-center justify-between">
          <Text className="text-base font-bold text-ink-900">Payments This Month</Text>
          <Link href="/(tabs)/payments" asChild>
            <Pressable hitSlop={8}>
              <Text className="text-sm font-semibold text-primary-600">View All</Text>
            </Pressable>
          </Link>
        </View>
        <View className="mx-5 mt-3">
          {recent.length === 0 ? (
            <View className="items-center rounded-2xl bg-white p-6">
              <Text className="text-sm text-ink-500">No payments recorded this month yet.</Text>
            </View>
          ) : (
            recent.map((p) => (
              <View key={p.id} className="mb-3">
                <PaymentCard payment={p} tenant={tenantById.get(p.tenantId)} compact />
              </View>
            ))
          )}
        </View>

        <View className="mx-5 mt-2 flex-row">
          <View className="mr-2 flex-1 rounded-2xl bg-white p-4">
            <Text className="text-xs text-ink-500">Pending</Text>
            <Text className="mt-1 text-lg font-bold text-warning-700">{totals.pendingCount}</Text>
            <Text className="text-[11px] text-ink-400">{formatCurrency(totals.pendingAmount)} outstanding</Text>
          </View>
          <View className="flex-1 rounded-2xl bg-white p-4">
            <Text className="text-xs text-ink-500">Overdue</Text>
            <Text className="mt-1 text-lg font-bold text-danger-700">{totals.overdueCount}</Text>
            <Text className="text-[11px] text-ink-400">{formatCurrency(totals.overdueAmount)} overdue</Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
