import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Lamp,
  Layers,
  Phone,
  Refrigerator,
  Ruler,
  Shirt,
  Snowflake,
  Sun,
  Tv,
  Wifi,
  type LucideIcon,
} from 'lucide-react-native';
import { useMemo, useRef, useState } from 'react';
import { FlatList, Linking, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { PaymentCard } from '@/components/PaymentCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { SelectSheet } from '@/components/SelectSheet';
import { RoomStatusBadge } from '@/components/StatusBadge';
import { FACILITY_LABEL } from '@/data/mock';
import { selectRoomById, selectTenantForRoom, useAppStore } from '@/store/useAppStore';
import type { FacilityKey } from '@/types';
import { formatCurrency, formatDate } from '@/utils/format';

const FACILITY_ICON: Record<FacilityKey, LucideIcon> = {
  bed: BedDouble,
  ac: Snowflake,
  wifi: Wifi,
  wardrobe: Shirt,
  desk: Lamp,
  bathroom: Bath,
  tv: Tv,
  fridge: Refrigerator,
  parking: Car,
  balcony: Sun,
};

export default function RoomDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const room = useAppStore(selectRoomById(id));
  const tenant = useAppStore(selectTenantForRoom(id));
  const payments = useAppStore((s) => s.payments);
  const setRoomStatus = useAppStore((s) => s.setRoomStatus);
  const [slide, setSlide] = useState(0);
  const [editOpen, setEditOpen] = useState(false);
  const listRef = useRef<FlatList<string>>(null);

  const roomPayments = useMemo(() => payments.filter((p) => p.roomId === id).slice(0, 3), [payments, id]);

  if (!room) {
    return (
      <Screen className="items-center justify-center px-6">
        <Text className="text-base font-semibold text-ink-900">Room not found</Text>
        <PrimaryButton label="Back to rooms" variant="ghost" onPress={() => router.replace('/(tabs)/rooms')} className="mt-4" />
      </Screen>
    );
  }

  const imageHeight = Math.min(320, width * 0.72);

  return (
    <Screen top={false} bottom>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Image slider */}
        <View style={{ height: imageHeight }}>
          <FlatList
            ref={listRef}
            data={room.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(uri, i) => `${i}-${uri}`}
            onMomentumScrollEnd={(e) => setSlide(Math.round(e.nativeEvent.contentOffset.x / width))}
            renderItem={({ item }) => (
              <Image source={{ uri: item }} style={{ width, height: imageHeight, backgroundColor: '#E2E8F0' }} contentFit="cover" transition={200} />
            )}
          />
          <View className="absolute left-4 flex-row" style={{ top: insets.top + 8 }}>
            <Pressable
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)/rooms'))}
              accessibilityLabel="Go back"
              className="h-10 w-10 items-center justify-center rounded-full bg-white/90"
            >
              <ArrowLeft size={20} color="#0F172A" />
            </Pressable>
          </View>
          <View className="absolute bottom-3 left-0 right-0 flex-row justify-center">
            {room.images.map((_, i) => (
              <View key={i} className={`mx-1 h-1.5 rounded-full ${i === slide ? 'w-5 bg-white' : 'w-1.5 bg-white/60'}`} />
            ))}
          </View>
        </View>

        {/* Title block */}
        <View className="-mt-5 rounded-t-3xl bg-surface px-5 pt-5">
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-ink-900">{room.name}</Text>
            <RoomStatusBadge status={room.status} size="md" />
          </View>
          <Text className="mt-1 text-xl font-bold text-primary-600">
            {formatCurrency(room.price)}
            <Text className="text-sm font-medium text-ink-500"> / month</Text>
          </Text>
          <View className="mt-3 flex-row">
            <View className="mr-2 flex-row items-center rounded-full bg-white px-3 py-1.5">
              <Layers size={14} color="#64748B" />
              <Text className="ml-1.5 text-xs font-medium text-ink-700">Floor {room.floor}</Text>
            </View>
            <View className="flex-row items-center rounded-full bg-white px-3 py-1.5">
              <Ruler size={14} color="#64748B" />
              <Text className="ml-1.5 text-xs font-medium text-ink-700">{room.size}</Text>
            </View>
          </View>
          <Text className="mt-3 text-sm leading-5 text-ink-500">{room.description}</Text>

          {/* Tenant info */}
          <Text className="mb-3 mt-6 text-base font-bold text-ink-900">Tenant Information</Text>
          {tenant ? (
            <View className="rounded-2xl bg-white p-4">
              <View className="flex-row items-center">
                <Avatar uri={tenant.avatar} name={tenant.name} size={52} />
                <View className="ml-3 flex-1">
                  <Text className="text-[15px] font-semibold text-ink-900">{tenant.name}</Text>
                  <Text className="text-xs text-ink-500">{tenant.occupation}</Text>
                </View>
                <Pressable
                  onPress={() => Linking.openURL(`tel:${tenant.phone.replace(/[^\d+]/g, '')}`).catch(() => undefined)}
                  accessibilityLabel={`Call ${tenant.name}`}
                  className="h-10 w-10 items-center justify-center rounded-full bg-primary-50"
                >
                  <Phone size={17} color="#2563EB" />
                </Pressable>
              </View>
              <View className="mt-4 flex-row border-t border-ink-100 pt-4">
                <InfoCell icon={Phone} label="Phone" value={tenant.phone} />
                <InfoCell icon={Calendar} label="Move-in" value={formatDate(tenant.moveInDate)} />
                <InfoCell icon={Calendar} label="Next due" value={formatDate(tenant.dueDate)} />
              </View>
            </View>
          ) : (
            <View className="items-center rounded-2xl border border-dashed border-ink-200 bg-white p-6">
              <Text className="text-[15px] font-semibold text-ink-900">This room is vacant</Text>
              <Text className="mt-1 text-center text-xs text-ink-500">Assign a tenant to start tracking rent for this room.</Text>
            </View>
          )}

          {/* Facilities */}
          <Text className="mb-3 mt-6 text-base font-bold text-ink-900">Facilities</Text>
          <View className="flex-row flex-wrap" style={{ marginHorizontal: -6 }}>
            {room.facilities.map((f) => {
              const Icon = FACILITY_ICON[f];
              return (
                <View key={f} style={{ width: '25%', paddingHorizontal: 6, marginBottom: 12 }}>
                  <View className="items-center rounded-2xl bg-white py-3">
                    <Icon size={22} color="#2563EB" />
                    <Text className="mt-1.5 text-[11px] font-medium text-ink-700">{FACILITY_LABEL[f]}</Text>
                  </View>
                </View>
              );
            })}
          </View>

          {/* Recent payments for this room */}
          {roomPayments.length > 0 ? (
            <>
              <Text className="mb-3 mt-4 text-base font-bold text-ink-900">Recent Payments</Text>
              {roomPayments.map((p) => (
                <PaymentCard key={p.id} payment={p} tenant={tenant} />
              ))}
            </>
          ) : null}
        </View>
      </ScrollView>

      {/* Actions */}
      <View className="flex-row border-t border-ink-200 bg-white px-5 pb-2 pt-3" style={{ gap: 12 }}>
        <View className="flex-1">
          <PrimaryButton label="Edit Room" variant="outline" onPress={() => setEditOpen(true)} />
        </View>
        <View className="flex-1">
          <PrimaryButton
            label={tenant ? 'View Payments' : 'Record Payment'}
            onPress={() =>
              tenant
                ? router.push({ pathname: '/(tabs)/payments', params: { q: tenant.name } })
                : router.push('/payment/new')
            }
          />
        </View>
      </View>

      <SelectSheet
        visible={editOpen}
        title={`Edit ${room.name}`}
        value={null}
        options={[
          ...(tenant
            ? [{ value: 'record', label: 'Record a payment', subtitle: `For ${tenant.name}` }]
            : []),
          room.status === 'occupied'
            ? { value: 'vacant', label: 'Mark as vacant', subtitle: 'Tenant has moved out' }
            : { value: 'occupied', label: 'Mark as occupied', subtitle: 'A tenant has moved in' },
        ]}
        onSelect={(v) => {
          if (v === 'record' && tenant) router.push({ pathname: '/payment/new', params: { tenantId: tenant.id } });
          if (v === 'vacant') setRoomStatus(room.id, 'vacant');
          if (v === 'occupied') setRoomStatus(room.id, 'occupied');
        }}
        onClose={() => setEditOpen(false)}
      />
    </Screen>
  );
}

function InfoCell({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <View className="flex-1 pr-2">
      <View className="flex-row items-center">
        <Icon size={12} color="#94A3B8" />
        <Text className="ml-1 text-[11px] text-ink-400">{label}</Text>
      </View>
      <Text className="mt-1 text-xs font-semibold text-ink-900" numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}
