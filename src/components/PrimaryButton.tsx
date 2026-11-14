import type { ReactNode } from 'react';
import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';

interface PrimaryButtonProps extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
  loading?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function PrimaryButton({
  label,
  variant = 'primary',
  loading = false,
  icon,
  disabled,
  className,
  ...rest
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;
  const base = 'h-13 flex-row items-center justify-center rounded-2xl px-5';
  const styles = {
    primary: { box: 'bg-primary-600 active:bg-primary-700', text: 'text-white', spinner: '#FFFFFF' },
    outline: { box: 'border border-primary-600 bg-white active:bg-primary-50', text: 'text-primary-700', spinner: '#2563EB' },
    ghost: { box: 'bg-primary-50 active:bg-primary-100', text: 'text-primary-700', spinner: '#2563EB' },
    danger: { box: 'bg-danger-50 active:bg-danger-500/20', text: 'text-danger-700', spinner: '#B91C1C' },
  }[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      className={`${base} ${styles.box} ${isDisabled ? 'opacity-60' : ''} ${className ?? ''}`}
      style={{ height: 52 }}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={styles.spinner} />
      ) : (
        <>
          {icon}
          <Text className={`text-[15px] font-semibold ${styles.text} ${icon ? 'ml-2' : ''}`}>{label}</Text>
        </>
      )}
    </Pressable>
  );
}
