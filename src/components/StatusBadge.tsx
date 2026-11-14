import { Text, View } from 'react-native';

import type { PaymentStatus, RoomStatus, TenantStatus } from '@/types';

export type BadgeTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const TONE_CLASS: Record<BadgeTone, { bg: string; text: string; dot: string }> = {
  success: { bg: 'bg-success-50', text: 'text-success-700', dot: 'bg-success-500' },
  warning: { bg: 'bg-warning-50', text: 'text-warning-700', dot: 'bg-warning-500' },
  danger: { bg: 'bg-danger-50', text: 'text-danger-700', dot: 'bg-danger-500' },
  info: { bg: 'bg-primary-50', text: 'text-primary-700', dot: 'bg-primary-500' },
  neutral: { bg: 'bg-ink-100', text: 'text-ink-500', dot: 'bg-ink-400' },
};

interface BadgeProps {
  label: string;
  tone: BadgeTone;
  size?: 'sm' | 'md';
  dot?: boolean;
}

export function Badge({ label, tone, size = 'sm', dot = false }: BadgeProps) {
  const c = TONE_CLASS[tone];
  return (
    <View
      className={`flex-row items-center self-start rounded-full ${c.bg} ${
        size === 'sm' ? 'px-2.5 py-1' : 'px-3 py-1.5'
      }`}
    >
      {dot ? <View className={`mr-1.5 h-1.5 w-1.5 rounded-full ${c.dot}`} /> : null}
      <Text className={`font-semibold ${c.text} ${size === 'sm' ? 'text-[11px]' : 'text-xs'}`}>{label}</Text>
    </View>
  );
}

export const ROOM_STATUS: Record<RoomStatus, { label: string; tone: BadgeTone }> = {
  occupied: { label: 'Occupied', tone: 'success' },
  vacant: { label: 'Vacant', tone: 'warning' },
};

export const PAYMENT_STATUS: Record<PaymentStatus, { label: string; tone: BadgeTone }> = {
  paid: { label: 'Paid', tone: 'success' },
  pending: { label: 'Pending', tone: 'warning' },
  overdue: { label: 'Overdue', tone: 'danger' },
};

export const TENANT_STATUS: Record<TenantStatus, { label: string; tone: BadgeTone }> = {
  active: { label: 'Active', tone: 'success' },
  moved_out: { label: 'Moved Out', tone: 'neutral' },
};

export function RoomStatusBadge({ status, size }: { status: RoomStatus; size?: 'sm' | 'md' }) {
  return <Badge {...ROOM_STATUS[status]} size={size} />;
}

export function PaymentStatusBadge({ status, size }: { status: PaymentStatus; size?: 'sm' | 'md' }) {
  return <Badge {...PAYMENT_STATUS[status]} size={size} />;
}

export function TenantStatusBadge({ status, size }: { status: TenantStatus; size?: 'sm' | 'md' }) {
  return <Badge {...TENANT_STATUS[status]} size={size} />;
}
