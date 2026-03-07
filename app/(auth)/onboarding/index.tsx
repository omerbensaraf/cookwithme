import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../../src/constants/theme';
import { Button } from '../../../src/components/ui/Button';
import { useAppStore } from '../../../src/store';

const { width } = Dimensions.get('window');

const CUISINES = [
  { label: 'Japanese', flag: '🇯🇵' },
  { label: 'Mexican', flag: '🇲🇽' },
  { label: 'Indian', flag: '🇮🇳' },
  { label: 'Italian', flag: '🇮🇹' },
  { label: 'Thai', flag: '🇹🇭' },
  { label: 'Lebanese', flag: '🇱🇧' },
  { label: 'Ethiopian', flag: '🇪🇹' },
  { label: 'Moroccan', flag: '🇲🇦' },
  { label: 'Greek', flag: '🇬🇷' },
  { label: 'Korean', flag: '🇰🇷' },
  { label: 'Vietnamese', flag: '🇻🇳' },
  { label: 'Peruvian', flag: '🇵🇪' },
  { label: 'Spanish', flag: '🇪🇸' },
  { label: 'French', flag: '🇫🇷' },
  { label: 'Chinese', flag: '🇨🇳' },
  { label: 'Turkish', flag: '🇹🇷' },
];

const COOKING_LEVELS = [
  {
    key: 'beginner',
    icon: '🌱',
    label: 'Beginner',
    desc: 'New to cooking, learning the basics',
  },
  {
    key: 'intermediate',
    icon: '🍳',
    label: 'Intermediate',
    desc: 'Comfortable in the kitchen, ready to explore',
  },
  {
    key: 'advanced',
    icon: '👨‍🍳',
    label: 'Advanced',
    desc: 'Confident cook, love complex techniques',
  },
];

const TOTAL_STEPS = 3;

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding, currentUser, setUserPreferences } = useAppStore();
  const firstName = currentUser?.name?.split(' ')[0] ?? 'there';

  const [step, setStep] = useState(1);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);
  const [cookingLevel, setCookingLevel] = useState<string>('');

  const toggleCuisine = (label: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );
  };

  const canContinue = () => {
    if (step === 1) return selectedCuisines.length > 0;
    if (step === 2) return cookingLevel !== '';
    return true;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    } else {
      // Save the user's onboarding choices back into their profile
      setUserPreferences({
        cuisines: selectedCuisines,
        cookingLevel: (cookingLevel as any) || 'beginner',
      });
      completeOnboarding();
      router.replace('/(tabs)');
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  const progressWidth = (step / TOTAL_STEPS) * (width - Spacing.md * 2);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Progress bar */}
      <View
        style={{
          height: 3,
          backgroundColor: Colors.border,
          marginHorizontal: Spacing.md,
          marginTop: Spacing.sm,
          borderRadius: 2,
        }}
      >
        <View
          style={{
            height: 3,
            width: progressWidth,
            backgroundColor: Colors.saffron,
            borderRadius: 2,
          }}
        />
      </View>

      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: Spacing.md,
          paddingVertical: Spacing.md,
        }}
      >
        <TouchableOpacity
          onPress={() => step > 1 && setStep((s) => s - 1)}
          style={{
            width: 36,
            height: 36,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: step === 1 ? 0.2 : 1,
          }}
          disabled={step === 1}
        >
          <Text style={{ color: Colors.text, fontSize: 20 }}>←</Text>
        </TouchableOpacity>

        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <View
              key={i}
              style={{
                height: 4,
                width: i + 1 === step ? 24 : 8,
                borderRadius: 2,
                backgroundColor: i + 1 <= step ? Colors.saffron : Colors.border,
              }}
            />
          ))}
        </View>

        <TouchableOpacity
          onPress={handleSkip}
          style={{ width: 36, alignItems: 'flex-end' }}
        >
          <Text style={[Typography.label.lg, { color: Colors.muted }]}>Skip</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: Spacing.md,
          paddingBottom: 120,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Step 1: Cuisines */}
        {step === 1 && (
          <View>
            <LinearGradient
              colors={[Colors.saffron + '20', 'transparent']}
              style={{ borderRadius: Radius.xl, padding: Spacing.lg, marginBottom: Spacing.xl }}
            >
              {/* Show user's Google/Apple avatar if available */}
              {currentUser?.avatar ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: Spacing.md }}>
                  <Image
                    source={{ uri: currentUser.avatar }}
                    style={{ width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: Colors.saffron }}
                    contentFit="cover"
                  />
                  <View>
                    <Text style={[Typography.label.lg, { color: Colors.saffron }]}>Welcome,</Text>
                    <Text style={[Typography.heading.xl, { color: Colors.text }]}>{currentUser.name} 👋</Text>
                  </View>
                </View>
              ) : (
                <Text style={[Typography.label.lg, { color: Colors.saffron, marginBottom: 4 }]}>
                  Hey {firstName} 👋
                </Text>
              )}
              <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: Spacing.sm }]}>
                What cuisines{'\n'}excite you? 🌍
              </Text>
              <Text style={[Typography.body.md, { color: Colors.textDim }]}>
                Pick as many as you like — we'll personalize your feed.
              </Text>
            </LinearGradient>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {CUISINES.map((c) => {
                const selected = selectedCuisines.includes(c.label);
                return (
                  <TouchableOpacity
                    key={c.label}
                    onPress={() => toggleCuisine(c.label)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      paddingHorizontal: 14,
                      paddingVertical: 10,
                      borderRadius: Radius.full,
                      backgroundColor: selected ? Colors.saffron : Colors.surface,
                      borderWidth: 1,
                      borderColor: selected ? Colors.saffron : Colors.border,
                    }}
                  >
                    <Text style={{ fontSize: 16 }}>{c.flag}</Text>
                    <Text
                      style={[
                        Typography.label.lg,
                        { color: selected ? '#0d0b08' : Colors.textDim },
                      ]}
                    >
                      {c.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {selectedCuisines.length > 0 && (
              <Text
                style={[
                  Typography.body.sm,
                  { color: Colors.saffron, marginTop: Spacing.md, textAlign: 'center' },
                ]}
              >
                {selectedCuisines.length} cuisine{selectedCuisines.length > 1 ? 's' : ''} selected ✓
              </Text>
            )}
          </View>
        )}

        {/* Step 2: Cooking Level */}
        {step === 2 && (
          <View>
            <LinearGradient
              colors={[Colors.turmeric + '20', 'transparent']}
              style={{ borderRadius: Radius.xl, padding: Spacing.lg, marginBottom: Spacing.xl }}
            >
              <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: Spacing.sm }]}>
                What's your{'\n'}cooking level? 🍳
              </Text>
              <Text style={[Typography.body.md, { color: Colors.textDim }]}>
                This helps us match you with the right sessions.
              </Text>
            </LinearGradient>

            <View style={{ gap: 14 }}>
              {COOKING_LEVELS.map((level) => {
                const selected = cookingLevel === level.key;
                return (
                  <TouchableOpacity
                    key={level.key}
                    onPress={() => setCookingLevel(level.key)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Spacing.md,
                      backgroundColor: selected ? Colors.card : Colors.surface,
                      borderRadius: Radius.lg,
                      padding: Spacing.md,
                      borderWidth: selected ? 2 : 1,
                      borderColor: selected ? Colors.saffron : Colors.border,
                      borderLeftWidth: 4,
                      borderLeftColor: selected ? Colors.saffron : Colors.border,
                    }}
                  >
                    <View
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 28,
                        backgroundColor: selected ? Colors.saffron + '25' : Colors.bg,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 28 }}>{level.icon}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 2 }]}>
                        {level.label}
                      </Text>
                      <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                        {level.desc}
                      </Text>
                    </View>
                    {selected && (
                      <View
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 12,
                          backgroundColor: Colors.saffron,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Text style={{ color: '#0d0b08', fontSize: 12, fontWeight: '700' }}>✓</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {/* Step 3: All Set */}
        {step === 3 && (
          <View style={{ alignItems: 'center', paddingTop: Spacing.xl }}>
            {/* Show their actual profile photo if we have one */}
            {currentUser?.avatar ? (
              <View style={{ marginBottom: Spacing.xl, alignItems: 'center' }}>
                <View style={{
                  width: 100, height: 100, borderRadius: 50,
                  borderWidth: 3, borderColor: Colors.saffron,
                  overflow: 'hidden',
                }}>
                  <Image
                    source={{ uri: currentUser.avatar }}
                    style={{ width: '100%', height: '100%' }}
                    contentFit="cover"
                  />
                </View>
                <View style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 32, height: 32, borderRadius: 16,
                  backgroundColor: Colors.herb,
                  alignItems: 'center', justifyContent: 'center',
                  borderWidth: 2, borderColor: Colors.bg,
                }}>
                  <Text style={{ fontSize: 16 }}>✓</Text>
                </View>
              </View>
            ) : (
              <LinearGradient
                colors={[Colors.herb + '30', Colors.saffron + '15', 'transparent']}
                style={{
                  width: 130, height: 130, borderRadius: 65,
                  alignItems: 'center', justifyContent: 'center',
                  marginBottom: Spacing.xl,
                }}
              >
                <Text style={{ fontSize: 60 }}>🍳</Text>
              </LinearGradient>
            )}

            <Text
              style={[
                Typography.display.xl,
                { color: Colors.text, textAlign: 'center', marginBottom: Spacing.sm },
              ]}
            >
              {currentUser?.name ? `Welcome, ${currentUser.name.split(' ')[0]}!` : "You're all set!"}
            </Text>
            <Text
              style={[
                Typography.body.lg,
                {
                  color: Colors.textDim,
                  textAlign: 'center',
                  marginBottom: Spacing.xl,
                  lineHeight: 26,
                },
              ]}
            >
              Your personalized cooking journey{'\n'}starts now. Welcome to the family 🌍
            </Text>

            {/* Summary */}
            <View style={{ width: '100%', gap: 12 }}>
              {selectedCuisines.length > 0 && (
                <View
                  style={{
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.lg,
                    padding: Spacing.md,
                    borderWidth: 1,
                    borderColor: Colors.border,
                  }}
                >
                  <Text style={[Typography.label.lg, { color: Colors.saffron, marginBottom: 8 }]}>
                    Your cuisines
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {selectedCuisines.map((c) => {
                      const cuisine = CUISINES.find((x) => x.label === c);
                      return (
                        <View
                          key={c}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 4,
                            backgroundColor: Colors.card,
                            paddingHorizontal: 10,
                            paddingVertical: 4,
                            borderRadius: Radius.full,
                          }}
                        >
                          <Text style={{ fontSize: 12 }}>{cuisine?.flag}</Text>
                          <Text style={[Typography.label.sm, { color: Colors.text }]}>{c}</Text>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}

              {cookingLevel && (
                <View
                  style={{
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.lg,
                    padding: Spacing.md,
                    borderWidth: 1,
                    borderColor: Colors.border,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <Text style={{ fontSize: 26 }}>
                    {COOKING_LEVELS.find((l) => l.key === cookingLevel)?.icon}
                  </Text>
                  <View>
                    <Text style={[Typography.label.lg, { color: Colors.saffron }]}>Cooking level</Text>
                    <Text style={[Typography.heading.md, { color: Colors.text }]}>
                      {COOKING_LEVELS.find((l) => l.key === cookingLevel)?.label}
                    </Text>
                  </View>
                  <View style={{ marginLeft: 'auto' }}>
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        backgroundColor: Colors.herb,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>✓</Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: Spacing.md,
          paddingBottom: 40,
          backgroundColor: Colors.bg,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        }}
      >
        <Button
          label={step === TOTAL_STEPS ? 'Start Cooking 🍳' : 'Continue'}
          onPress={handleNext}
          size="lg"
          disabled={!canContinue()}
        />
        {step < TOTAL_STEPS && (
          <TouchableOpacity
            onPress={handleSkip}
            style={{ alignItems: 'center', marginTop: Spacing.sm }}
          >
            <Text style={[Typography.body.sm, { color: Colors.muted }]}>Skip for now</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
