import { Image } from 'expo-image';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { initials } from '@/utils/format';

interface AvatarProps {
  uri?: string | null;
  name: string;
  size?: number;
}

export function Avatar({ uri, name, size = 44 }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const radius = size / 2;
  if (!uri || failed) {
    return (
      <View
        className="items-center justify-center bg-primary-100"
        style={{ width: size, height: size, borderRadius: radius }}
      >
        <Text className="font-bold text-primary-700" style={{ fontSize: size * 0.38 }}>
          {initials(name)}
        </Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      style={{ width: size, height: size, borderRadius: radius, backgroundColor: '#DBEAFE' }}
      contentFit="cover"
      transition={150}
      onError={() => setFailed(true)}
      accessibilityLabel={name}
    />
  );
}
