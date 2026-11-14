import { Redirect, router } from 'expo-router';
import { Check, Eye, EyeOff, Lock, Mail } from 'lucide-react-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

import { Logo } from '@/components/Logo';
import { PrimaryButton } from '@/components/PrimaryButton';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginScreen() {
  const { login, loginWithGoogle, rememberMe, setRememberMe, isAuthenticated } = useAuthStore();
  const [email, setEmail] = useState('andrew.parker@rentsync.app');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState<'email' | 'google' | null>(null);

  const submit = async () => {
    setError(null);
    setInfo(null);
    setLoading('email');
    const res = await login(email, password);
    setLoading(null);
    if (!res.ok) setError(res.error ?? 'Unable to sign in.');
  };

  const google = async () => {
    setError(null);
    setLoading('google');
    await loginWithGoogle();
    setLoading(null);
  };

  if (isAuthenticated) return <Redirect href="/" />;

  return (
    <Screen bottom className="bg-white">
      <ScreenHeader title="" onBack={() => router.replace('/welcome')} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center pt-2">
            <Logo size={64} tagline="Sign in to your account" />
          </View>

          <View className="mt-8">
            <Text className="mb-2 text-[13px] font-semibold text-ink-700">Email</Text>
            <View className="h-13 flex-row items-center rounded-2xl border border-ink-200 bg-white px-4" style={{ height: 52 }}>
              <Mail size={18} color="#94A3B8" />
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor="#94A3B8"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                className="ml-2 flex-1 text-[15px] text-ink-900"
                style={{ paddingVertical: 0 }}
              />
            </View>

            <Text className="mb-2 mt-4 text-[13px] font-semibold text-ink-700">Password</Text>
            <View className="flex-row items-center rounded-2xl border border-ink-200 bg-white px-4" style={{ height: 52 }}>
              <Lock size={18} color="#94A3B8" />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#94A3B8"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoComplete="password"
                textContentType="password"
                onSubmitEditing={submit}
                className="ml-2 flex-1 text-[15px] text-ink-900"
                style={{ paddingVertical: 0 }}
              />
              <Pressable onPress={() => setShowPassword((v) => !v)} hitSlop={10} accessibilityLabel="Toggle password visibility">
                {showPassword ? <EyeOff size={18} color="#94A3B8" /> : <Eye size={18} color="#94A3B8" />}
              </Pressable>
            </View>

            <View className="mt-4 flex-row items-center justify-between">
              <Pressable
                onPress={() => setRememberMe(!rememberMe)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: rememberMe }}
                className="flex-row items-center"
                hitSlop={8}
              >
                <View
                  className={`h-5 w-5 items-center justify-center rounded-md border ${
                    rememberMe ? 'border-primary-600 bg-primary-600' : 'border-ink-400 bg-white'
                  }`}
                >
                  {rememberMe ? <Check size={14} color="#FFFFFF" strokeWidth={3} /> : null}
                </View>
                <Text className="ml-2 text-sm text-ink-700">Remember me</Text>
              </Pressable>
              <Pressable onPress={() => setInfo('A reset link has been sent to your email (demo).')} hitSlop={8}>
                <Text className="text-sm font-semibold text-primary-600">Forgot password?</Text>
              </Pressable>
            </View>

            {error ? (
              <View className="mt-4 rounded-xl bg-danger-50 px-3 py-2">
                <Text className="text-sm text-danger-700">{error}</Text>
              </View>
            ) : null}
            {info ? (
              <View className="mt-4 rounded-xl bg-primary-50 px-3 py-2">
                <Text className="text-sm text-primary-700">{info}</Text>
              </View>
            ) : null}

            <PrimaryButton label="Login" onPress={submit} loading={loading === 'email'} disabled={loading === 'google'} className="mt-6" />

            <View className="my-6 flex-row items-center">
              <View className="h-px flex-1 bg-ink-200" />
              <Text className="mx-3 text-xs text-ink-400">or</Text>
              <View className="h-px flex-1 bg-ink-200" />
            </View>

            <Pressable
              onPress={google}
              disabled={loading !== null}
              accessibilityRole="button"
              className="flex-row items-center justify-center rounded-2xl border border-ink-200 bg-white active:bg-ink-100"
              style={{ height: 52 }}
            >
              <GoogleMark />
              <Text className="ml-3 text-[15px] font-semibold text-ink-900">
                {loading === 'google' ? 'Signing in…' : 'Continue with Google'}
              </Text>
            </Pressable>
          </View>

          <View className="flex-1" />
          <Text className="pt-8 text-center text-sm text-ink-500">
            Don&apos;t have an account? <Text className="font-semibold text-primary-600">Sign up</Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

/** Simple multi-colour "G" mark drawn with views (avoids bundling an asset). */
function GoogleMark() {
  return (
    <View className="h-5 w-5 items-center justify-center rounded-full bg-white">
      <Text style={{ fontSize: 16, fontWeight: '800', color: '#4285F4', lineHeight: 18 }}>G</Text>
    </View>
  );
}
