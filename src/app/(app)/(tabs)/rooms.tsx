import { Plus } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

import { FilterChips } from '@/components/FilterChips';
import { RoomCard } from '@/components/RoomCard';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SearchBar } from '@/components/SearchBar';
import { useAppStore } from '@/store/useAppStore';
import { router } from 'expo-router';

type Filter = 'all' | 'occupied' | 'vacant';

export default function RoomsScreen() {
  const rooms = useAppStore((s) => s.rooms);
  const tenants = useAppStore((s) => s.tenants);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const tenantById = useMemo(() => new Map(tenants.map((t) => [t.id, t])), [tenants]);

  const counts = useMemo(
    () => ({
      all: rooms.length,
      occupied: rooms.filter((r) => r.status === 'occupied').length,
      vacant: rooms.filter((r) => r.status === 'vacant').length,
    }),
    [rooms],
  );

  const data = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rooms.filter((r) => {
      if (filter !== 'all' && r.status !== filter) return false;
      if (!q) return true;
      const tenant = r.tenantId ? tenantById.get(r.tenantId) : undefined;
      return r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || !!tenant?.name.toLowerCase().includes(q);
    });
  }, [rooms, filter, query, tenantById]);

  return (
    <Screen>
      <ScreenHeader
        title="Room List"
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
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search room or tenant..." />
      </View>
      <FilterChips<Filter>
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All', count: counts.all },
          { value: 'occupied', label: 'Occupied', count: counts.occupied },
          { value: 'vacant', label: 'Vacant', count: counts.vacant },
        ]}
      />
      <FlatList
        data={data}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <RoomCard room={item} tenant={item.tenantId ? tenantById.get(item.tenantId) : undefined} />}
        ListEmptyComponent={
          <View className="items-center rounded-2xl bg-white p-8">
            <Text className="text-sm text-ink-500">No rooms match your search.</Text>
          </View>
        }
      />
    </Screen>
  );
}
