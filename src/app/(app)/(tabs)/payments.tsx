import { router, useLocalSearchParams } from 'expo-router';
import { CheckCircle2, Plus } from 'lucide-react-native';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, SectionList, Text, View } from 'react-native';

import { FilterChips } from '@/components/FilterChips';
import { PaymentCard } from '@/components/PaymentCard';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchBar } from '@/components/SearchBar';
import { useAppStore } from '@/store/useAppStore';
import type { Payment, PaymentStatus } from '@/types';
import { formatCurrency, monthLabel } from '@/utils/format';

type Filter = 'all' | PaymentStatus;

export default function PaymentsScreen() {
  const params = useLocalSearchParams<{ q?: string; added?: string }>();
  const payments = useAppStore((s) => s.payments);
  const tenants = useAppStore((s) => s.tenants);
  const [query, setQuery] = useState(params.q ?? '');
  const [filter, setFilter] = useState<Filter>('all');

  // Sync the search box when another screen deep-links here with ?q= (derived state, no effect needed).
  const [lastQ, setLastQ] = useState(params.q);
  if (params.q !== lastQ) {
    setLastQ(params.q);
    if (params.q !== undefined) setQuery(params.q);
  }

  // Show the "saved" banner while ?added=1 is present, then clear the param.
  const toast = params.added ? 'Payment saved successfully' : null;
  useEffect(() => {
    if (!params.added) return;
    const t = setTimeout(() => router.setParams({ added: undefined }), 2500);
    return () => clearTimeout(t);
  }, [params.added]);

  const tenantById = useMemo(() => new Map(tenants.map((t) => [t.id, t])), [tenants]);

  const counts = useMemo(
    () => ({
      all: payments.length,
      paid: payments.filter((p) => p.status === 'paid').length,
      pending: payments.filter((p) => p.status === 'pending').length,
      overdue: payments.filter((p) => p.status === 'overdue').length,
    }),
    [payments],
  );

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = payments.filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false;
      if (!q) return true;
      const t = tenantById.get(p.tenantId);
      return !!t?.name.toLowerCase().includes(q) || p.roomId.toLowerCase().includes(q);
    });
    const groups = new Map<string, Payment[]>();
    for (const p of filtered) {
      const list = groups.get(p.period) ?? [];
      list.push(p);
      groups.set(p.period, list);
    }
    return [...groups.entries()]
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .map(([period, data]) => ({
        period,
        title: monthLabel(period),
        total: data.filter((p) => p.status === 'paid').reduce((s, p) => s + p.amount, 0),
        data: [...data].sort((a, b) => (a.date < b.date ? 1 : -1)),
      }));
  }, [payments, filter, query, tenantById]);

  return (
    <Screen>
      <ScreenHeader
        title="Payments"
        back={false}
        right={
          <Pressable
            onPress={() => router.push('/payment/new')}
            accessibilityLabel="Add payment"
            className="h-9 w-9 items-center justify-center rounded-full bg-primary-50"
          >
            <Plus size={18} color="#2563EB" />
          </Pressable>
        }
      />
      <View className="px-4 pb-3">
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search tenant or room..." />
      </View>
      <FilterChips<Filter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All', count: counts.all },
          { value: 'paid', label: 'Paid', count: counts.paid },
          { value: 'pending', label: 'Pending', count: counts.pending },
          { value: 'overdue', label: 'Overdue', count: counts.overdue },
        ]}
      />

      {toast ? (
        <View className="mx-4 mt-3 flex-row items-center rounded-2xl bg-success-50 px-4 py-3">
          <CheckCircle2 size={18} color="#047857" />
          <Text className="ml-2 text-sm font-semibold text-success-700">{toast}</Text>
        </View>
      ) : null}

      <SectionList
        sections={sections}
        keyExtractor={(p) => p.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderSectionHeader={({ section }) => (
          <View className="mb-2 mt-4 flex-row items-center justify-between">
            <Text className="text-[15px] font-bold text-ink-900">{section.title}</Text>
            <Text className="text-xs font-medium text-ink-500">{formatCurrency(section.total)} collected</Text>
          </View>
        )}
        renderItem={({ item }) => <PaymentCard payment={item} tenant={tenantById.get(item.tenantId)} />}
        ListEmptyComponent={
          <View className="mt-4 items-center rounded-2xl bg-white p-8">
            <Text className="text-sm text-ink-500">No payments found.</Text>
          </View>
        }
      />
    </Screen>
  );
}
