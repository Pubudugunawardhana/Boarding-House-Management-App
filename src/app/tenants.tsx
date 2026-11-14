import { useMemo, useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { FilterChips } from '@/components/FilterChips';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchBar } from '@/components/SearchBar';
import { TenantCard } from '@/components/TenantCard';
import { useAppStore } from '@/store/useAppStore';

type Filter = 'all' | 'active' | 'moved_out';

export default function TenantsScreen() {
  const tenants = useAppStore((s) => s.tenants);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const counts = useMemo(
    () => ({
      all: tenants.length,
      active: tenants.filter((t) => t.status === 'active').length,
      moved_out: tenants.filter((t) => t.status === 'moved_out').length,
    }),
    [tenants],
  );

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tenants
      .filter((t) => (filter === 'all' ? true : t.status === filter))
      .filter(
        (t) =>
          !q ||
          t.name.toLowerCase().includes(q) ||
          t.phone.includes(q) ||
          (t.roomId ?? '').toLowerCase().includes(q) ||
          t.occupation.toLowerCase().includes(q),
      )
      .sort((a, b) => (a.status === b.status ? a.name.localeCompare(b.name) : a.status === 'active' ? -1 : 1));
  }, [tenants, filter, query]);

  return (
    <Screen>
      <ScreenHeader title="Tenants" />
      <View className="px-4 pb-3">
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search name, room or phone..." />
      </View>
      <FilterChips<Filter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All', count: counts.all },
          { value: 'active', label: 'Active', count: counts.active },
          { value: 'moved_out', label: 'Moved Out', count: counts.moved_out },
        ]}
      />
      <FlatList
        data={data}
        keyExtractor={(t) => t.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <TenantCard tenant={item} />}
        ListEmptyComponent={
          <View className="items-center rounded-2xl bg-white p-8">
            <Text className="text-sm text-ink-500">No tenants match your search.</Text>
          </View>
        }
      />
    </Screen>
  );
}
