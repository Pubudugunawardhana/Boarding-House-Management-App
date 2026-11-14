import { ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { daysInMonth, monthLabel, pad2, shiftMonth } from '@/utils/format';

interface DatePickerSheetProps {
  visible: boolean;
  value: string; // YYYY-MM-DD
  onSelect: (date: string) => void;
  onClose: () => void;
  title?: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

/** Lightweight cross-platform calendar picker (no native module required). */
export function DatePickerSheet({ visible, value, onSelect, onClose, title = 'Select date' }: DatePickerSheetProps) {
  const insets = useSafeAreaInsets();
  const [month, setMonth] = useState(value.slice(0, 7));

  const cells = useMemo(() => {
    const [y, m] = month.split('-').map(Number);
    const first = new Date(y, m - 1, 1).getDay();
    const count = daysInMonth(month);
    const out: (number | null)[] = Array.from({ length: first }, () => null);
    for (let d = 1; d <= count; d++) out.push(d);
    while (out.length % 7 !== 0) out.push(null);
    return out;
  }, [month]);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/40" onPress={onClose} accessibilityLabel="Close date picker">
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="rounded-t-3xl bg-white px-5"
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        >
          <View className="items-center pt-3">
            <View className="h-1 w-10 rounded-full bg-ink-200" />
          </View>
          <View className="flex-row items-center justify-between pb-2 pt-3">
            <Text className="text-base font-semibold text-ink-900">{title}</Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Close">
              <X size={20} color="#64748B" />
            </Pressable>
          </View>

          <View className="mb-2 flex-row items-center justify-between">
            <Pressable
              onPress={() => setMonth((m) => shiftMonth(m, -1))}
              hitSlop={10}
              accessibilityLabel="Previous month"
              className="h-9 w-9 items-center justify-center rounded-full bg-ink-100"
            >
              <ChevronLeft size={18} color="#334155" />
            </Pressable>
            <Text className="text-[15px] font-semibold text-ink-900">{monthLabel(month)}</Text>
            <Pressable
              onPress={() => setMonth((m) => shiftMonth(m, 1))}
              hitSlop={10}
              accessibilityLabel="Next month"
              className="h-9 w-9 items-center justify-center rounded-full bg-ink-100"
            >
              <ChevronRight size={18} color="#334155" />
            </Pressable>
          </View>

          <View className="flex-row">
            {WEEKDAYS.map((w) => (
              <Text key={w} className="flex-1 py-1 text-center text-[11px] font-semibold text-ink-400">
                {w}
              </Text>
            ))}
          </View>
          <View className="flex-row flex-wrap">
            {cells.map((d, i) => {
              const key = d ? `${month}-${pad2(d)}` : null;
              const selected = key === value;
              return (
                <View key={i} style={{ width: `${100 / 7}%` }} className="items-center py-1">
                  {d ? (
                    <Pressable
                      onPress={() => {
                        onSelect(key!);
                        onClose();
                      }}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      className={`h-10 w-10 items-center justify-center rounded-full ${
                        selected ? 'bg-primary-600' : 'active:bg-primary-50'
                      }`}
                    >
                      <Text className={`text-sm ${selected ? 'font-bold text-white' : 'text-ink-900'}`}>{d}</Text>
                    </Pressable>
                  ) : (
                    <View className="h-10 w-10" />
                  )}
                </View>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
