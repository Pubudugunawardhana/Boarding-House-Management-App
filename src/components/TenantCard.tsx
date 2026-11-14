import { Link } from 'expo-router';
import { DoorOpen, Phone } from 'lucide-react-native';
import { Linking, Pressable, Text, View } from 'react-native';

import type { Tenant } from '@/types';

import { Avatar } from './Avatar';
import { TenantStatusBadge } from './StatusBadge';

interface TenantCardProps {
  tenant: Tenant;
}

export function TenantCard({ tenant }: TenantCardProps) {
  const call = () => Linking.openURL(`tel:${tenant.phone.replace(/[^\d+]/g, '')}`).catch(() => undefined);

  const content = (
    <View className="mb-3 flex-row items-center rounded-2xl bg-white p-3">
      <Avatar uri={tenant.avatar} name={tenant.name} size={48} />
      <View className="ml-3 flex-1">
        <View className="flex-row items-center justify-between">
          <Text className="text-[15px] font-semibold text-ink-900" numberOfLines={1}>
            {tenant.name}
          </Text>
          <TenantStatusBadge status={tenant.status} />
        </View>
        <View className="mt-1 flex-row items-center">
          <DoorOpen size={13} color="#94A3B8" />
          <Text className="ml-1 text-xs text-ink-500">{tenant.roomId ? `Room ${tenant.roomId}` : 'No room'}</Text>
          <Text className="mx-1.5 text-xs text-ink-400">•</Text>
          <Text className="text-xs text-ink-500">{tenant.occupation}</Text>
        </View>
        <Text className="mt-0.5 text-xs text-ink-500">{tenant.phone}</Text>
      </View>
      <Pressable
        onPress={call}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={`Call ${tenant.name}`}
        className="ml-2 h-10 w-10 items-center justify-center rounded-full bg-primary-50 active:bg-primary-100"
      >
        <Phone size={17} color="#2563EB" />
      </Pressable>
    </View>
  );

  if (!tenant.roomId) return content;

  return (
    <Link href={{ pathname: '/room/[id]', params: { id: tenant.roomId } }} asChild>
      <Pressable accessibilityRole="button" className="active:opacity-80">
        {content}
      </Pressable>
    </Link>
  );
}
