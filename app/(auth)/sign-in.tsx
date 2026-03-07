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
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Button } from '../../src/components/ui/Button';
import { useAppStore } from '../../src/store';
import { User } from '../../src/types';
import { AuthService } from '../../src/api/auth';

const { height } = Dimensions.get('window');

/**
 * Builds a Cook With Me User from a Google/Apple OAuth profile.
 *
 * 🔴 MOCK: Returns simulated data now.
 * ✅ REAL (Firebase): After `signInWithPopup(auth, new GoogleAuthProvider())`,
 *    Firebase returns `result.user` with:
 *      - displayName  → user.name
 *      - email        → stored separately
 *      - photoURL     → user.avatar
 *      - uid          → user.id
 *    Then call UsersAPI.createProfile(mapped user) to persist to Supabase.
 */
function buildUserFromSocialProfile(provider: 'google' | 'apple', firebaseUser?: {
  uid?: string;
  displayName?: string | null;
  email?: string | null;
  photoURL?: string | null;
}): User {
  // When Firebase is connected, these come from `result.user`:
  const uid = firebaseUser?.uid ?? `${provider}-demo-uid`;
  const displayName = firebaseUser?.displayName ?? (provider === 'google' ? 'Google User' : 'Apple User');
  const email = firebaseUser?.email ?? '';

  // Google returns a small =s96-c photo — upgrade to =s400-c for crisp display
  const rawPhotoURL = firebaseUser?.photoURL ?? null;
  const photoURL = rawPhotoURL
    ? rawPhotoURL.replace(/=s\d+-c$/, '=s400-c').replace(/=s\d+$/, '=s400')
    : null;

  // Generate a username from the display name
  const username = displayName
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 20);

  return {
    id: uid,
    name: displayName,
    username,
    // Use Google profile photo (upsized) if available, otherwise a generated avatar
    avatar: photoURL ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=f4a435&color=0d0b08&size=400`,
    country: '',
    countryFlag: '',
    bio: '',
    languages: ['English'],
    cookingLevel: 'beginner',
    role: 'learner',
    sessionsHosted: 0,
    rating: 0,
    followers: 0,
    cuisines: [],
    isVerified: false,
    badges: [],
  };
}

export default function SignInScreen() {
  const router = useRouter();
  const { setAuthenticated, setCurrentUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'apple' | null>(null);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');

  const handleAuth = async () => {
    setLoading(true);
    // Replace with: AuthService.signInEmail(email, password) or signUpEmail()
    await new Promise((r) => setTimeout(r, 1000));

    // For email auth, build a basic user from the email
    const emailUser: User = {
      id: `email-${Date.now()}`,
      name: email.split('@')[0].replace(/[^a-zA-Z ]/g, ' ').trim() || 'New Cook',
      username: email.split('@')[0].toLowerCase().replace(/[^a-z0-9]/g, ''),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=f4a435&color=0d0b08&size=200`,
      country: '',
      countryFlag: '',
      bio: '',
      languages: ['English'],
      cookingLevel: 'beginner',
      role: 'learner',
      sessionsHosted: 0,
      rating: 0,
      followers: 0,
      cuisines: [],
      isVerified: false,
      badges: [],
    };

    setCurrentUser(emailUser);
    setAuthenticated(true);
    setLoading(false);

    if (mode === 'signup') {
      router.replace('/(auth)/onboarding' as any);
    } else {
      router.replace('/(tabs)');
    }
  };

  const handleSocialAuth = async (provider: 'google' | 'apple') => {
    setSocialLoading(provider);
    try {
      if (provider === 'google') {
        // Real Firebase Google Sign-In (web / Expo web preview)
        const result = await AuthService.signInGoogle();
        const firebaseUser = result.user;
        const newUser = buildUserFromSocialProfile('google', firebaseUser);
        setCurrentUser(newUser);
        setAuthenticated(true);
        // Send to onboarding so they pick cuisines/level on first sign-in
        router.replace('/(auth)/onboarding' as any);
      } else {
        // Apple Sign-In — mock for now (needs expo-apple-authentication on native)
        await new Promise((r) => setTimeout(r, 900));
        const mockAppleUser = {
          uid: `apple-${Date.now()}`,
          displayName: 'Apple User',
          email: 'demo@icloud.com',
          photoURL: null,
        };
        const newUser = buildUserFromSocialProfile('apple', mockAppleUser);
        setCurrentUser(newUser);
        setAuthenticated(true);
        router.replace('/(auth)/onboarding' as any);
      }
    } catch (err: any) {
      Alert.alert('Sign-in failed', err?.message ?? 'Something went wrong. Please try again.');
    } finally {
      setSocialLoading(null);
    }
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
              disabled={socialLoading !== null || loading}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                height: 52,
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: socialLoading === 'google' ? Colors.saffron : Colors.border,
                opacity: socialLoading !== null && socialLoading !== 'google' ? 0.5 : 1,
              }}
            >
              {/* Google 'G' logo colours */}
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: '#fff',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#4285F4' }}>G</Text>
              </View>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>
                {socialLoading === 'google' ? 'Connecting…' : 'Continue with Google'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSocialAuth('apple')}
              disabled={socialLoading !== null || loading}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                height: 52,
                backgroundColor: Colors.surface,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: socialLoading === 'apple' ? Colors.saffron : Colors.border,
                opacity: socialLoading !== null && socialLoading !== 'apple' ? 0.5 : 1,
              }}
            >
              <Text style={{ fontSize: 20 }}>🍎</Text>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>
                {socialLoading === 'apple' ? 'Connecting…' : 'Continue with Apple'}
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
