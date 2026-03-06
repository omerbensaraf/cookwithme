import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Button } from '../../src/components/ui/Button';
import { useAppStore } from '../../src/store';

const { height } = Dimensions.get('window');

export default function SignInScreen() {
  const router = useRouter();
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const handleAuth = async () => {
    setLoading(true);
    // Simulate auth
    await new Promise((r) => setTimeout(r, 1000));
    setAuthenticated(true);
    setLoading(false);
    router.replace('/(tabs)');
  };

  const handleSocialAuth = async (provider: string) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setAuthenticated(true);
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Hero top */}
        <LinearGradient
          colors={[Colors.turmeric + '40', Colors.saffron + '15', Colors.bg]}
          style={{ height: height * 0.22, justifyContent: 'flex-end', paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ position: 'absolute', top: 56, left: Spacing.lg }}
          >
            <Text style={{ color: Colors.textDim, fontSize: 24 }}>←</Text>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                backgroundColor: Colors.saffron,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 24 }}>♾️</Text>
            </View>
            <View>
              <Text style={[Typography.display.lg, { color: Colors.text }]}>
                Cook With Me
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Form */}
        <View style={{ padding: Spacing.lg, flex: 1 }}>
          {/* Mode toggle */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.lg,
              padding: 4,
              marginBottom: Spacing.xl,
            }}
          >
            {(['signin', 'signup'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => setMode(m)}
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: Radius.md,
                  backgroundColor: mode === m ? Colors.saffron : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={[
                    Typography.heading.md,
                    { color: mode === m ? '#0d0b08' : Colors.textDim },
                  ]}
                >
                  {m === 'signin' ? 'Sign In' : 'Sign Up'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Social auth */}
          <View style={{ gap: 12, marginBottom: Spacing.lg }}>
            <TouchableOpacity
              onPress={() => handleSocialAuth('google')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                height: 52,
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <Text style={{ fontSize: 20 }}>G</Text>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>
                Continue with Google
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSocialAuth('apple')}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                height: 52,
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: Colors.border,
              }}
            >
              <Text style={{ fontSize: 20 }}>🍎</Text>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              marginBottom: Spacing.lg,
            }}
          >
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.border }} />
            <Text style={[Typography.body.sm, { color: Colors.muted }]}>or</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: Colors.border }} />
          </View>

          {/* Email + password */}
          <View style={{ gap: 12, marginBottom: Spacing.xl }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email address"
              placeholderTextColor={Colors.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                Typography.body.lg,
                {
                  color: Colors.text,
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.lg,
                  paddingHorizontal: 18,
                  height: 52,
                  borderWidth: 1,
                  borderColor: Colors.border,
                },
              ]}
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={Colors.muted}
              secureTextEntry
              style={[
                Typography.body.lg,
                {
                  color: Colors.text,
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.lg,
                  paddingHorizontal: 18,
                  height: 52,
                  borderWidth: 1,
                  borderColor: Colors.border,
                },
              ]}
            />
          </View>

          <Button
            label={mode === 'signin' ? 'Sign In' : 'Create Account'}
            onPress={handleAuth}
            loading={loading}
            size="lg"
          />

          <Text
            style={[
              Typography.body.sm,
              {
                color: Colors.muted,
                textAlign: 'center',
                marginTop: Spacing.lg,
                lineHeight: 18,
              },
            ]}
          >
            By continuing, you agree to our{' '}
            <Text style={{ color: Colors.saffron }}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={{ color: Colors.saffron }}>Privacy Policy</Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
