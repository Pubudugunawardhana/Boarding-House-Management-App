import { Text, View } from 'react-native';

interface ProgressRowProps {
  label: string;
  value: number;
  total: number;
  color?: string;
  valueLabel?: string;
}

export function ProgressRow({ label, value, total, color = '#2563EB', valueLabel }: ProgressRowProps) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <View className="mb-3">
      <View className="mb-1.5 flex-row items-center justify-between">
        <Text className="text-[13px] text-ink-700">{label}</Text>
        <Text className="text-[13px] font-semibold text-ink-900">{valueLabel ?? `${value} / ${total}`}</Text>
      </View>
      <View className="h-2 overflow-hidden rounded-full bg-ink-100">
        <View className="h-2 rounded-full" style={{ width: `${pct}%`, backgroundColor: color }} />
      </View>
    </View>
  );
}
