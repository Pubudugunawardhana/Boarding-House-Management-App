import { Text, View } from 'react-native';

import { formatCurrency } from '@/utils/format';

export interface BarDatum {
  key: string;
  label: string;
  value: number;
}

interface BarChartProps {
  data: BarDatum[];
  highlightKey?: string;
  onSelect?: (key: string) => void;
  height?: number;
}

/** Dependency-free vertical bar chart built from Views (works on iOS, Android and web). */
export function BarChart({ data, highlightKey, onSelect, height = 150 }: BarChartProps) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <View>
      <View className="flex-row items-end justify-between" style={{ height }}>
        {data.map((d) => {
          const active = d.key === highlightKey;
          const h = Math.max(6, Math.round((d.value / max) * (height - 28)));
          return (
            <View key={d.key} className="flex-1 items-center" onTouchEnd={() => onSelect?.(d.key)}>
              {active ? (
                <View className="mb-1 rounded-md bg-ink-900 px-1.5 py-0.5">
                  <Text className="text-[10px] font-semibold text-white">{formatCurrency(d.value, { compact: true })}</Text>
                </View>
              ) : (
                <View style={{ height: 22 }} />
              )}
              <View
                className={`w-7 rounded-t-lg ${active ? 'bg-primary-600' : 'bg-primary-200'}`}
                style={{ height: h }}
                accessibilityLabel={`${d.label}: ${formatCurrency(d.value)}`}
              />
            </View>
          );
        })}
      </View>
      <View className="mt-2 flex-row justify-between">
        {data.map((d) => (
          <Text
            key={d.key}
            className={`flex-1 text-center text-[11px] ${d.key === highlightKey ? 'font-bold text-primary-700' : 'text-ink-500'}`}
          >
            {d.label}
          </Text>
        ))}
      </View>
    </View>
  );
}
