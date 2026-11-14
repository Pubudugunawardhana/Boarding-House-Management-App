import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

interface QuickActionProps {
  label: string;
  icon: ReactNode;
  href: Href;
}

export function QuickAction({ label, icon, href }: QuickActionProps) {
  return (
    <Link href={href} asChild>
      <Pressable accessibilityRole="button" className="flex-1 items-center active:opacity-70">
        <View className="h-14 w-14 items-center justify-center rounded-2xl bg-primary-50">{icon}</View>
        <Text className="mt-2 text-xs font-medium text-ink-700">{label}</Text>
      </Pressable>
    </Link>
  );
}
