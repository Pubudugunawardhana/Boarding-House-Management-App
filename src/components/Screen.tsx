import type { PropsWithChildren } from 'react';
import { View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenProps extends ViewProps {
  /** Apply top safe-area padding (default true) */
  top?: boolean;
  /** Apply bottom safe-area padding (default false; tab bar handles it) */
  bottom?: boolean;
  className?: string;
}

/** Full-height wrapper that applies safe-area insets and the app background. */
export function Screen({ children, top = true, bottom = false, className, style, ...rest }: PropsWithChildren<ScreenProps>) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className={`flex-1 bg-surface ${className ?? ''}`}
      style={[{ paddingTop: top ? insets.top : 0, paddingBottom: bottom ? insets.bottom : 0 }, style]}
      {...rest}
    >
      {children}
    </View>
  );
}
