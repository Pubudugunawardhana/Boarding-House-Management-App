import { Home } from 'lucide-react-native';
import { Text, View } from 'react-native';

interface LogoProps {
  size?: number;
  showName?: boolean;
  tagline?: string;
}

export function Logo({ size = 72, showName = true, tagline }: LogoProps) {
  return (
    <View className="items-center">
      <View
        className="items-center justify-center bg-primary-600"
        style={{ width: size, height: size, borderRadius: size * 0.28 }}
      >
        <Home size={size * 0.5} color="#FFFFFF" strokeWidth={2.2} />
      </View>
      {showName ? (
        <Text className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900">
          Rent<Text className="text-primary-600">Sync</Text>
        </Text>
      ) : null}
      {tagline ? <Text className="mt-1 text-center text-sm text-ink-500">{tagline}</Text> : null}
    </View>
  );
}
