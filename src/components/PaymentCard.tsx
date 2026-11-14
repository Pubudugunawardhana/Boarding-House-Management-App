import { Text, View } from 'react-native';

import type { Payment, Tenant } from '@/types';
import { PAYMENT_METHOD_LABEL, formatCurrency, formatDate } from '@/utils/format';

import { Avatar } from './Avatar';
import { PaymentStatusBadge } from './StatusBadge';

interface PaymentCardProps {
  payment: Payment;
  tenant?: Tenant;
  compact?: boolean;
}

export function PaymentCard({ payment, tenant, compact = false }: PaymentCardProps) {
  const name = tenant?.name ?? 'Unknown tenant';
  const dateLabel = payment.status === 'paid' ? formatDate(payment.date) : `Due ${formatDate(payment.date)}`;
  return (
    <View className={`flex-row items-center rounded-2xl bg-white ${compact ? 'p-3' : 'mb-3 p-3.5'}`}>
      <Avatar uri={tenant?.avatar} name={name} size={compact ? 40 : 46} />
      <View className="ml-3 flex-1">
        <Text className="text-[15px] font-semibold text-ink-900" numberOfLines={1}>
          {name}
        </Text>
        <Text className="mt-0.5 text-xs text-ink-500">
          Room {payment.roomId} • {dateLabel}
        </Text>
        {!compact ? <Text className="mt-0.5 text-[11px] text-ink-400">{PAYMENT_METHOD_LABEL[payment.method]}</Text> : null}
      </View>
      <View className="items-end">
        <Text className="text-[15px] font-bold text-ink-900">{formatCurrency(payment.amount)}</Text>
        <View className="mt-1">
          <PaymentStatusBadge status={payment.status} />
        </View>
      </View>
    </View>
  );
}
