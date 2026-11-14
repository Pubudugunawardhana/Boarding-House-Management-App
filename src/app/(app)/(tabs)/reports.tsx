import { Calendar, ChevronDown, TrendingUp, Users } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { BarChart } from '@/components/BarChart';
import { ProgressRow } from '@/components/ProgressRow';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SelectSheet } from '@/components/SelectSheet';
import { MiniStat, StatCard } from '@/components/StatCard';
import { CURRENT_MONTH, REPORT_MONTHS, incomeSeries, monthTotals, roomSummary, useAppStore } from '@/store/useAppStore';
import { formatCurrency, monthLabel, monthShort } from '@/utils/format';

export default function ReportsScreen() {
  const rooms = useAppStore((s) => s.rooms);
  const payments = useAppStore((s) => s.payments);
  const [month, setMonth] = useState(CURRENT_MONTH);
  const [pickerOpen, setPickerOpen] = useState(false);

  const summary = useMemo(() => roomSummary(rooms), [rooms]);
  const totals = useMemo(() => monthTotals(payments, month), [payments, month]);
  const series = useMemo(() => incomeSeries(payments, REPORT_MONTHS), [payments]);

  const prevMonth = REPORT_MONTHS[REPORT_MONTHS.indexOf(month) - 1];
  const prevIncome = prevMonth ? monthTotals(payments, prevMonth).income : 0;
  const delta = prevIncome > 0 ? Math.round(((totals.income - prevIncome) / prevIncome) * 100) : null;

  const billed = totals.paidCount + totals.pendingCount + totals.overdueCount;
  const monthOptions = [...REPORT_MONTHS].reverse().map((m) => ({ value: m, label: monthLabel(m) }));

  return (
    <Screen>
      <ScreenHeader
        title="Reports"
        back={false}
        right={
          <Pressable
            onPress={() => setPickerOpen(true)}
            accessibilityRole="button"
            accessibilityLabel="Select month"
            className="flex-row items-center rounded-full bg-primary-50 px-3 py-1.5"
          >
            <Text className="mr-1 text-xs font-semibold text-primary-700">{monthShort(month)}</Text>
            <ChevronDown size={14} color="#1D4ED8" />
          </Pressable>
        }
      />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
        <View className="mb-3 flex-row items-center">
          <Calendar size={16} color="#64748B" />
          <Text className="ml-2 text-sm text-ink-500">Showing {monthLabel(month)}</Text>
        </View>

        <View className="flex-row">
          <StatCard
            label="Total Income"
            value={formatCurrency(totals.income)}
            hint={delta === null ? `${totals.paidCount} payments received` : `${delta >= 0 ? '+' : ''}${delta}% vs last month`}
            tone="primary"
            icon={<TrendingUp size={18} color="#DBEAFE" />}
            className="mr-3"
          />
          <StatCard
            label="Occupancy"
            value={`${summary.occupied}/${summary.total}`}
            hint={`${summary.occupancyRate}% of rooms occupied`}
            icon={<Users size={18} color="#2563EB" />}
          />
        </View>

        <View className="mt-3 flex-row" style={{ gap: 10 }}>
          <MiniStat label="Paid" value={totals.paidCount} tone="success" />
          <MiniStat label="Pending" value={totals.pendingCount} tone="warning" />
          <MiniStat label="Overdue" value={totals.overdueCount} tone="danger" />
        </View>

        <View className="mt-4 rounded-2xl bg-white p-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-base font-bold text-ink-900">Income Chart</Text>
            <Text className="text-xs text-ink-500">Last 6 months</Text>
          </View>
          <BarChart
            data={series.map((s) => ({ key: s.month, label: monthShort(s.month), value: s.income }))}
            highlightKey={month}
            onSelect={setMonth}
          />
        </View>

        <View className="mt-4 rounded-2xl bg-white p-4">
          <Text className="mb-4 text-base font-bold text-ink-900">Room Recap</Text>
          <ProgressRow label="Total Rooms" value={summary.total} total={summary.total} valueLabel={`${summary.total}`} />
          <ProgressRow label="Occupied" value={summary.occupied} total={summary.total} color="#10B981" />
          <ProgressRow label="Vacant" value={summary.vacant} total={summary.total} color="#F59E0B" />
          <ProgressRow
            label="Bills settled"
            value={totals.paidCount}
            total={billed}
            color="#2563EB"
            valueLabel={`${totals.paidCount} / ${billed}`}
          />
          <ProgressRow label="Overdue bills" value={totals.overdueCount} total={billed || 1} color="#EF4444" valueLabel={`${totals.overdueCount}`} />
        </View>

        <View className="mt-4 rounded-2xl bg-white p-4">
          <Text className="mb-3 text-base font-bold text-ink-900">Outstanding</Text>
          <View className="flex-row items-center justify-between py-1.5">
            <Text className="text-sm text-ink-700">Pending amount</Text>
            <Text className="text-sm font-semibold text-warning-700">{formatCurrency(totals.pendingAmount)}</Text>
          </View>
          <View className="flex-row items-center justify-between py-1.5">
            <Text className="text-sm text-ink-700">Overdue amount</Text>
            <Text className="text-sm font-semibold text-danger-700">{formatCurrency(totals.overdueAmount)}</Text>
          </View>
          <View className="mt-2 flex-row items-center justify-between border-t border-ink-100 pt-3">
            <Text className="text-sm font-semibold text-ink-900">Expected total</Text>
            <Text className="text-sm font-bold text-ink-900">
              {formatCurrency(totals.income + totals.pendingAmount + totals.overdueAmount)}
            </Text>
          </View>
        </View>
      </ScrollView>

      <SelectSheet
        visible={pickerOpen}
        title="Select month"
        options={monthOptions}
        value={month}
        onSelect={setMonth}
        onClose={() => setPickerOpen(false)}
      />
    </Screen>
  );
}
