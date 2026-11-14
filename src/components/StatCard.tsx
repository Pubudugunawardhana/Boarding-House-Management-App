import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
  tone?: 'default' | 'primary';
  className?: string;
}

export function StatCard({ label, value, hint, icon, tone = 'default', className }: StatCardProps) {
  const primary = tone === 'primary';
  return (
    <View className={`flex-1 rounded-2xl p-4 ${primary ? 'bg-primary-600' : 'bg-white'} ${className ?? ''}`}>
      <View className="flex-row items-center justify-between">
        <Text className={`text-xs font-medium ${primary ? 'text-primary-100' : 'text-ink-500'}`}>{label}</Text>
        {icon}
      </View>
      <Text className={`mt-2 text-2xl font-bold ${primary ? 'text-white' : 'text-ink-900'}`} numberOfLines={1}>
        {value}
      </Text>
      {hint ? (
        <Text className={`mt-1 text-[11px] ${primary ? 'text-primary-100' : 'text-ink-400'}`}>{hint}</Text>
      ) : null}
    </View>
  );
}

interface MiniStatProps {
  label: string;
  value: string | number;
  tone: 'success' | 'warning' | 'danger';
}

export function MiniStat({ label, value, tone }: MiniStatProps) {
  const cls = {
    success: { bg: 'bg-success-50', text: 'text-success-700', dot: 'bg-success-500' },
    warning: { bg: 'bg-warning-50', text: 'text-warning-700', dot: 'bg-warning-500' },
    danger: { bg: 'bg-danger-50', text: 'text-danger-700', dot: 'bg-danger-500' },
  }[tone];
  return (
    <View className={`flex-1 rounded-2xl ${cls.bg} px-3 py-3`}>
      <View className="flex-row items-center">
        <View className={`mr-1.5 h-2 w-2 rounded-full ${cls.dot}`} />
        <Text className={`text-[11px] font-semibold ${cls.text}`}>{label}</Text>
      </View>
      <Text className="mt-1 text-xl font-bold text-ink-900">{value}</Text>
    </View>
  );
}
