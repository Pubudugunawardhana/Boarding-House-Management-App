import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

interface ScreenHeaderProps {
  title: string;
  /** Show a back button (default true) */
  back?: boolean;
  onBack?: () => void;
  right?: ReactNode;
  /** 'light' renders white text/icons for use over a blue background */
  tone?: 'dark' | 'light';
}

export function ScreenHeader({ title, back = true, onBack, right, tone = 'dark' }: ScreenHeaderProps) {
  const color = tone === 'light' ? '#FFFFFF' : '#0F172A';
  const handleBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/(tabs)')));
  return (
    <View className="h-14 flex-row items-center px-4">
      <View className="w-10 items-start">
        {back ? (
          <Pressable
            onPress={handleBack}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-10 w-10 items-center justify-center rounded-full active:bg-black/5"
          >
            <ArrowLeft size={22} color={color} />
          </Pressable>
        ) : null}
      </View>
      <Text
        numberOfLines={1}
        className={`flex-1 text-center text-lg font-semibold ${tone === 'light' ? 'text-white' : 'text-ink-900'}`}
      >
        {title}
      </Text>
      <View className="w-10 items-end">{right}</View>
    </View>
  );
}
