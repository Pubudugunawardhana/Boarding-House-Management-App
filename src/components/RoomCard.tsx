import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ChevronRight, User } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

import type { Room, Tenant } from '@/types';
import { formatCurrency } from '@/utils/format';

import { RoomStatusBadge } from './StatusBadge';

interface RoomCardProps {
  room: Room;
  tenant?: Tenant;
}

export function RoomCard({ room, tenant }: RoomCardProps) {
  return (
    <Link href={{ pathname: '/room/[id]', params: { id: room.id } }} asChild>
      <Pressable
        accessibilityRole="button"
        className="mb-3 flex-row items-center rounded-2xl bg-white p-3 active:bg-ink-100"
        style={{ shadowColor: '#0F172A', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 1 }}
      >
        <Image
          source={{ uri: room.images[0] }}
          style={{ width: 76, height: 76, borderRadius: 14, backgroundColor: '#E2E8F0' }}
          contentFit="cover"
          transition={200}
        />
        <View className="ml-3 flex-1">
          <View className="flex-row items-center justify-between">
            <Text className="text-[15px] font-semibold text-ink-900">{room.name}</Text>
            <RoomStatusBadge status={room.status} />
          </View>
          <Text className="mt-1 text-[15px] font-bold text-primary-600">
            {formatCurrency(room.price)}
            <Text className="text-xs font-medium text-ink-500"> / month</Text>
          </Text>
          <View className="mt-1.5 flex-row items-center">
            <User size={13} color="#94A3B8" />
            <Text className="ml-1 text-xs text-ink-500" numberOfLines={1}>
              {tenant ? tenant.name : 'No tenant yet'}
            </Text>
          </View>
        </View>
        <ChevronRight size={18} color="#CBD5E1" />
      </Pressable>
    </Link>
  );
}
