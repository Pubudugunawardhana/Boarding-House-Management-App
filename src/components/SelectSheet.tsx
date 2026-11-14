import { Check, ChevronDown, X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { FlatList, Modal, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface SelectOption<T extends string> {
  value: T;
  label: string;
  subtitle?: string;
  left?: ReactNode;
}

interface SelectSheetProps<T extends string> {
  visible: boolean;
  title: string;
  options: SelectOption<T>[];
  value: T | null;
  onSelect: (value: T) => void;
  onClose: () => void;
  emptyText?: string;
}

/** Bottom-sheet style picker rendered in a Modal. */
export function SelectSheet<T extends string>({
  visible,
  title,
  options,
  value,
  onSelect,
  onClose,
  emptyText = 'No options available',
}: SelectSheetProps<T>) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable className="flex-1 justify-end bg-black/40" onPress={onClose} accessibilityLabel="Close picker">
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="max-h-[70%] rounded-t-3xl bg-white"
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        >
          <View className="items-center pt-3">
            <View className="h-1 w-10 rounded-full bg-ink-200" />
          </View>
          <View className="flex-row items-center justify-between px-5 pb-2 pt-3">
            <Text className="text-base font-semibold text-ink-900">{title}</Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityLabel="Close">
              <X size={20} color="#64748B" />
            </Pressable>
          </View>
          <FlatList
            data={options}
            keyExtractor={(o) => o.value}
            ListEmptyComponent={<Text className="px-5 py-6 text-center text-sm text-ink-500">{emptyText}</Text>}
            renderItem={({ item }) => {
              const active = item.value === value;
              return (
                <Pressable
                  onPress={() => {
                    onSelect(item.value);
                    onClose();
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  className={`flex-row items-center px-5 py-3 ${active ? 'bg-primary-50' : 'active:bg-ink-100'}`}
                >
                  {item.left ? <View className="mr-3">{item.left}</View> : null}
                  <View className="flex-1">
                    <Text className={`text-[15px] ${active ? 'font-semibold text-primary-700' : 'text-ink-900'}`}>
                      {item.label}
                    </Text>
                    {item.subtitle ? <Text className="mt-0.5 text-xs text-ink-500">{item.subtitle}</Text> : null}
                  </View>
                  {active ? <Check size={18} color="#2563EB" /> : null}
                </Pressable>
              );
            }}
          />
        </Pressable>
      </Pressable>
    </Modal>
  );
}

interface SelectFieldProps {
  label: string;
  value?: string | null;
  placeholder?: string;
  onPress: () => void;
  left?: ReactNode;
  error?: string;
}

/** Read-only input-looking field that opens a picker when pressed. */
export function SelectField({ label, value, placeholder = 'Select', onPress, left, error }: SelectFieldProps) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-[13px] font-semibold text-ink-700">{label}</Text>
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        className={`h-13 flex-row items-center rounded-2xl border bg-white px-4 ${
          error ? 'border-danger-500' : 'border-ink-200'
        }`}
        style={{ height: 52 }}
      >
        {left ? <View className="mr-2">{left}</View> : null}
        <Text className={`flex-1 text-[15px] ${value ? 'text-ink-900' : 'text-ink-400'}`} numberOfLines={1}>
          {value || placeholder}
        </Text>
        <ChevronDown size={18} color="#94A3B8" />
      </Pressable>
      {error ? <Text className="mt-1 text-xs text-danger-700">{error}</Text> : null}
    </View>
  );
}
