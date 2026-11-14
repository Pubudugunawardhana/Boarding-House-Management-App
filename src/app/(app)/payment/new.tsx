import { router, useLocalSearchParams } from 'expo-router';
import { Banknote, Calendar, CreditCard, Landmark, Smartphone, User, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Avatar } from '@/components/Avatar';
import { DatePickerSheet } from '@/components/DatePickerSheet';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SelectField, SelectSheet } from '@/components/SelectSheet';
import { CURRENT_MONTH, REPORT_MONTHS, useAppStore } from '@/store/useAppStore';
import type { PaymentMethod } from '@/types';
import { PAYMENT_METHOD_LABEL, formatCurrency, formatDate, monthLabel, shiftMonth, todayKey } from '@/utils/format';

const METHODS: { value: PaymentMethod; icon: typeof Banknote }[] = [
  { value: 'cash', icon: Banknote },
  { value: 'bank_transfer', icon: Landmark },
  { value: 'e_wallet', icon: Smartphone },
];

export default function AddPaymentScreen() {
  const params = useLocalSearchParams<{ tenantId?: string }>();
  const tenants = useAppStore((s) => s.tenants);
  const rooms = useAppStore((s) => s.rooms);
  const payments = useAppStore((s) => s.payments);
  const addPayment = useAppStore((s) => s.addPayment);

  const activeTenants = useMemo(() => tenants.filter((t) => t.status === 'active' && t.roomId), [tenants]);
  const roomById = useMemo(() => new Map(rooms.map((r) => [r.id, r])), [rooms]);

  const [tenantId, setTenantId] = useState<string | null>(params.tenantId ?? null);
  const [period, setPeriod] = useState(CURRENT_MONTH);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayKey());
  const [method, setMethod] = useState<PaymentMethod>('cash');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ tenant?: string; amount?: string }>({});
  const [sheet, setSheet] = useState<'tenant' | 'period' | 'date' | null>(null);
  const [saving, setSaving] = useState(false);

  const tenant = activeTenants.find((t) => t.id === tenantId);
  const room = tenant?.roomId ? roomById.get(tenant.roomId) : undefined;

  // Pre-fill the amount with the room price whenever the tenant changes (derived state, no effect needed).
  const [lastRoomId, setLastRoomId] = useState(room?.id);
  if (room?.id !== lastRoomId) {
    setLastRoomId(room?.id);
    if (room) setAmount(String(room.price));
  }

  const openBill = useMemo(
    () => payments.find((p) => p.tenantId === tenantId && p.period === period && p.status !== 'paid'),
    [payments, tenantId, period],
  );

  const periodOptions = [shiftMonth(CURRENT_MONTH, 1), ...[...REPORT_MONTHS].reverse()].map((m) => ({
    value: m,
    label: monthLabel(m),
    subtitle: m === CURRENT_MONTH ? 'Current month' : undefined,
  }));

  const submit = async () => {
    const next: typeof errors = {};
    const value = Number(amount.replace(/[^0-9.]/g, ''));
    if (!tenantId) next.tenant = 'Please choose a tenant.';
    if (!value || value <= 0) next.amount = 'Enter an amount greater than 0.';
    setErrors(next);
    if (Object.keys(next).length > 0 || !tenantId) return;

    setSaving(true);
    addPayment({ tenantId, period, amount: value, date, method, notes });
    setSaving(false);
    router.replace({ pathname: '/payments', params: { added: '1' } });
  };

  return (
    <Screen bottom>
      <ScreenHeader
        title="Add Payment"
        back={false}
        right={
          <Pressable
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/payments'))}
            hitSlop={10}
            accessibilityLabel="Close"
            className="h-9 w-9 items-center justify-center rounded-full bg-white"
          >
            <X size={18} color="#334155" />
          </Pressable>
        }
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 24 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Tenant */}
          <SelectField
            label="Tenant"
            value={tenant ? `${tenant.name} • Room ${tenant.roomId}` : null}
            placeholder="Select tenant"
            onPress={() => setSheet('tenant')}
            left={tenant ? <Avatar uri={tenant.avatar} name={tenant.name} size={28} /> : <User size={18} color="#94A3B8" />}
            error={errors.tenant}
          />

          {/* Period */}
          <SelectField
            label="Period"
            value={monthLabel(period)}
            onPress={() => setSheet('period')}
            left={<Calendar size={18} color="#94A3B8" />}
          />

          {openBill ? (
            <View className="-mt-1 mb-4 rounded-xl bg-warning-50 px-3 py-2">
              <Text className="text-xs text-warning-700">
                This tenant has an open {openBill.status} bill of {formatCurrency(openBill.amount)} for this period. Saving will mark it as paid.
              </Text>
            </View>
          ) : null}

          {/* Amount */}
          <View className="mb-4">
            <Text className="mb-2 text-[13px] font-semibold text-ink-700">Amount</Text>
            <View
              className={`flex-row items-center rounded-2xl border bg-white px-4 ${errors.amount ? 'border-danger-500' : 'border-ink-200'}`}
              style={{ height: 52 }}
            >
              <Text className="mr-2 text-base font-semibold text-ink-500">$</Text>
              <TextInput
                value={amount}
                onChangeText={(t) => setAmount(t.replace(/[^0-9.]/g, ''))}
                placeholder="0"
                placeholderTextColor="#94A3B8"
                keyboardType="decimal-pad"
                inputMode="decimal"
                className="flex-1 text-base font-semibold text-ink-900"
                style={{ paddingVertical: 0 }}
              />
              {room ? <Text className="text-xs text-ink-400">Rent {formatCurrency(room.price)}</Text> : null}
            </View>
            {errors.amount ? <Text className="mt-1 text-xs text-danger-700">{errors.amount}</Text> : null}
          </View>

          {/* Date */}
          <SelectField
            label="Payment Date"
            value={formatDate(date)}
            onPress={() => setSheet('date')}
            left={<Calendar size={18} color="#94A3B8" />}
          />

          {/* Method */}
          <Text className="mb-2 text-[13px] font-semibold text-ink-700">Payment Method</Text>
          <View className="mb-4 flex-row" style={{ gap: 10 }}>
            {METHODS.map(({ value, icon: Icon }) => {
              const active = method === value;
              return (
                <Pressable
                  key={value}
                  onPress={() => setMethod(value)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  className={`flex-1 items-center rounded-2xl border py-3 ${
                    active ? 'border-primary-600 bg-primary-50' : 'border-ink-200 bg-white'
                  }`}
                >
                  <Icon size={20} color={active ? '#2563EB' : '#64748B'} />
                  <Text className={`mt-1.5 text-xs font-semibold ${active ? 'text-primary-700' : 'text-ink-700'}`}>
                    {PAYMENT_METHOD_LABEL[value]}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Notes */}
          <Text className="mb-2 text-[13px] font-semibold text-ink-700">Notes (Optional)</Text>
          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Add a note for this payment..."
            placeholderTextColor="#94A3B8"
            multiline
            textAlignVertical="top"
            className="min-h-[96px] rounded-2xl border border-ink-200 bg-white px-4 py-3 text-[15px] text-ink-900"
          />

          {/* Summary */}
          <View className="mt-5 rounded-2xl bg-white p-4">
            <View className="flex-row items-center">
              <CreditCard size={16} color="#64748B" />
              <Text className="ml-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Summary</Text>
            </View>
            <Row label="Tenant" value={tenant?.name ?? '-'} />
            <Row label="Room" value={tenant?.roomId ? `Room ${tenant.roomId}` : '-'} />
            <Row label="Period" value={monthLabel(period)} />
            <Row label="Method" value={PAYMENT_METHOD_LABEL[method]} />
            <View className="mt-2 flex-row items-center justify-between border-t border-ink-100 pt-3">
              <Text className="text-sm font-semibold text-ink-900">Total</Text>
              <Text className="text-base font-bold text-primary-600">{formatCurrency(Number(amount) || 0)}</Text>
            </View>
          </View>

          <PrimaryButton label="Save Payment" onPress={submit} loading={saving} className="mt-6" />
        </ScrollView>
      </KeyboardAvoidingView>

      <SelectSheet
        visible={sheet === 'tenant'}
        title="Select tenant"
        options={activeTenants.map((t) => ({
          value: t.id,
          label: t.name,
          subtitle: `Room ${t.roomId} • ${formatCurrency(roomById.get(t.roomId!)?.price ?? 0)} / month`,
          left: <Avatar uri={t.avatar} name={t.name} size={36} />,
        }))}
        value={tenantId}
        onSelect={(v) => {
          setTenantId(v);
          setErrors((e) => ({ ...e, tenant: undefined }));
        }}
        onClose={() => setSheet(null)}
        emptyText="No active tenants"
      />
      <SelectSheet
        visible={sheet === 'period'}
        title="Select period"
        options={periodOptions}
        value={period}
        onSelect={setPeriod}
        onClose={() => setSheet(null)}
      />
      <DatePickerSheet visible={sheet === 'date'} value={date} onSelect={setDate} onClose={() => setSheet(null)} title="Payment date" />
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View className="mt-2 flex-row items-center justify-between">
      <Text className="text-sm text-ink-500">{label}</Text>
      <Text className="text-sm font-medium text-ink-900" numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}
