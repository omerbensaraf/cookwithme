import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Button } from '../../src/components/ui/Button';
import { COUNTRIES } from '../../src/constants/mockData';
import { useAppStore } from '../../src/store';

const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const SESSION_TYPES = [
  '🏠 Home Cooking', '👨‍🍳 Professional', '🌿 Vegetarian / Vegan',
  '⚡ Quick Meals', '🍰 Baking & Desserts', '🌮 Street Food',
  '👨‍👩‍👧 Family Cooking', '❤️ Date Night',
];

export default function CreateSessionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { createSessionAsCurrentUser } = useAppStore();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [form, setForm] = useState({
    title: '',
    description: '',
    dishName: '',
    country: '',
    language: 'English',
    skillLevel: 'Beginner',
    sessionType: '',
    maxParticipants: '30',
    scheduledDate: '',
    scheduledTime: '',
    durationMinutes: '60',
    ingredients: ['', '', ''],
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.dishName.trim() || !form.description.trim()) {
      Alert.alert('Missing info', 'Please fill title, dish name, and description.');
      return;
    }

    if (!form.country || !form.scheduledDate.trim() || !form.scheduledTime.trim()) {
      Alert.alert('Missing schedule', 'Please choose a country and set date/time.');
      return;
    }

    const country = COUNTRIES.find((c) => c.code === form.country);
    if (!country) {
      Alert.alert('Invalid country', 'Please select a valid country.');
      return;
    }

    const scheduledAt = new Date(`${form.scheduledDate} ${form.scheduledTime}`);
    if (Number.isNaN(scheduledAt.getTime())) {
      Alert.alert('Invalid date/time', 'Please use a valid date and time format.');
      return;
    }

    const result = await createSessionAsCurrentUser({
      title: form.title.trim(),
      description: form.description.trim(),
      dishName: form.dishName.trim(),
      cultureOrigin: country.code,
      cultureFlag: country.flag,
      cultureName: `${country.name}, ${country.cuisine}`,
      skillLevel: form.skillLevel.toLowerCase() as 'beginner' | 'intermediate' | 'advanced',
      language: form.language.trim() || 'English',
      maxParticipants: Math.max(1, Number(form.maxParticipants) || 30),
      scheduledAt,
      durationMinutes: Math.max(30, Number(form.durationMinutes) || 60),
      ingredients: form.ingredients
        .map((ing) => ing.trim())
        .filter(Boolean)
        .map((ing) => ({ name: ing, amount: 'as needed' })),
      kitchenTools: ['Knife', 'Cutting board', 'Cooking pan'],
      cuisineTags: [country.cuisine, form.sessionType || form.skillLevel],
    });

    if (!result.ok) {
      Alert.alert('Could not create session', result.message);
      return;
    }

    Alert.alert('🎉 Session Created!', `${result.message}\n\nYour event is now visible in schedule and discover flow.`, [
      { text: 'View Session', onPress: () => result.sessionId && router.replace(`/session/${result.sessionId}` as any) },
      { text: 'Back to Home', onPress: () => router.replace('/(tabs)' as any) },
    ]);
  };

  const inputStyle = {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: 16,
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border,
    color: Colors.text,
    ...Typography.body.lg,
  };

  const textAreaStyle = {
    ...inputStyle,
    height: 100,
    paddingTop: 14,
    textAlignVertical: 'top' as const,
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 12,
          paddingHorizontal: Spacing.md,
          paddingBottom: Spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <TouchableOpacity
          onPress={() => (step > 1 ? setStep((s) => s - 1) : router.back())}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: Colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={[Typography.heading.xl, { color: Colors.text }]}>
            {step === 1 && 'Basic Info'}
            {step === 2 && 'Session Details'}
            {step === 3 && 'Ingredients'}
            {step === 4 && 'Schedule'}
          </Text>
          <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
            Step {step} of {totalSteps}
          </Text>
        </View>
      </View>

      {/* Progress bar */}
      <View
        style={{
          height: 4,
          backgroundColor: Colors.border,
          marginHorizontal: Spacing.md,
          borderRadius: 2,
          marginBottom: Spacing.lg,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            height: '100%',
            width: `${(step / totalSteps) * 100}%`,
            backgroundColor: Colors.saffron,
            borderRadius: 2,
          }}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Spacing.md, paddingBottom: 120, gap: 16 }}
        keyboardShouldPersistTaps="handled"
      >
        {step === 1 && (
          <>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Session Title</Text>
              <TextInput
                value={form.title}
                onChangeText={(v) => update('title', v)}
                placeholder="e.g. Authentic Grandma's Biryani"
                placeholderTextColor={Colors.muted}
                style={inputStyle}
              />
            </View>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Dish Name</Text>
              <TextInput
                value={form.dishName}
                onChangeText={(v) => update('dishName', v)}
                placeholder="e.g. Chicken Biryani"
                placeholderTextColor={Colors.muted}
                style={inputStyle}
              />
            </View>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Description</Text>
              <TextInput
                value={form.description}
                onChangeText={(v) => update('description', v)}
                placeholder="Tell people what makes this dish special..."
                placeholderTextColor={Colors.muted}
                multiline
                style={textAreaStyle}
              />
            </View>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Cultural Origin</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -Spacing.md }}>
                <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: Spacing.md }}>
                  {COUNTRIES.map((c) => (
                    <TouchableOpacity
                      key={c.code}
                      onPress={() => update('country', c.code)}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                        paddingHorizontal: 14,
                        paddingVertical: 10,
                        borderRadius: Radius.full,
                        backgroundColor: form.country === c.code ? Colors.saffron : Colors.surface,
                        borderWidth: 1,
                        borderColor: form.country === c.code ? Colors.saffron : Colors.border,
                      }}
                    >
                      <Text style={{ fontSize: 16 }}>{c.flag}</Text>
                      <Text
                        style={[
                          Typography.label.lg,
                          { color: form.country === c.code ? '#0d0b08' : Colors.text },
                        ]}
                      >
                        {c.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          </>
        )}

        {step === 2 && (
          <>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Skill Level</Text>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {SKILL_LEVELS.map((level) => (
                  <TouchableOpacity
                    key={level}
                    onPress={() => update('skillLevel', level)}
                    style={{
                      flex: 1,
                      height: 48,
                      borderRadius: Radius.lg,
                      backgroundColor: form.skillLevel === level ? Colors.saffron : Colors.surface,
                      borderWidth: 1,
                      borderColor: form.skillLevel === level ? Colors.saffron : Colors.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={[
                        Typography.heading.sm,
                        { color: form.skillLevel === level ? '#0d0b08' : Colors.textDim },
                      ]}
                    >
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Session Type</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {SESSION_TYPES.map((type) => (
                  <TouchableOpacity
                    key={type}
                    onPress={() => update('sessionType', type)}
                    style={{
                      paddingHorizontal: 14,
                      paddingVertical: 8,
                      borderRadius: Radius.full,
                      backgroundColor: form.sessionType === type ? Colors.saffron : Colors.surface,
                      borderWidth: 1,
                      borderColor: form.sessionType === type ? Colors.saffron : Colors.border,
                    }}
                  >
                    <Text
                      style={[
                        Typography.label.lg,
                        { color: form.sessionType === type ? '#0d0b08' : Colors.text },
                      ]}
                    >
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Teaching Language</Text>
              <TextInput
                value={form.language}
                onChangeText={(v) => update('language', v)}
                placeholder="English"
                placeholderTextColor={Colors.muted}
                style={inputStyle}
              />
            </View>

            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Max Participants</Text>
              <TextInput
                value={form.maxParticipants}
                onChangeText={(v) => update('maxParticipants', v)}
                placeholder="30"
                placeholderTextColor={Colors.muted}
                keyboardType="number-pad"
                style={inputStyle}
              />
            </View>
          </>
        )}

        {step === 3 && (
          <>
            <Text style={[Typography.body.md, { color: Colors.textDim }]}>
              Add the key ingredients participants should prepare before the session.
            </Text>
            {form.ingredients.map((ing, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 8 }}>
                <View
                  style={{
                    width: 32,
                    height: 52,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={[Typography.heading.md, { color: Colors.saffron }]}>{i + 1}</Text>
                </View>
                <TextInput
                  value={ing}
                  onChangeText={(v) => {
                    const next = [...form.ingredients];
                    next[i] = v;
                    setForm((prev) => ({ ...prev, ingredients: next }));
                  }}
                  placeholder={`Ingredient ${i + 1}...`}
                  placeholderTextColor={Colors.muted}
                  style={[inputStyle, { flex: 1 }]}
                />
              </View>
            ))}
            <TouchableOpacity
              onPress={() => setForm((prev) => ({ ...prev, ingredients: [...prev.ingredients, ''] }))}
              style={{
                height: 48,
                borderRadius: Radius.lg,
                borderWidth: 1.5,
                borderColor: Colors.border,
                borderStyle: 'dashed',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 8,
              }}
            >
              <Text style={{ color: Colors.saffron, fontSize: 20 }}>+</Text>
              <Text style={[Typography.heading.md, { color: Colors.textDim }]}>Add Ingredient</Text>
            </TouchableOpacity>
          </>
        )}

        {step === 4 && (
          <>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Date</Text>
              <TextInput
                value={form.scheduledDate}
                onChangeText={(v) => update('scheduledDate', v)}
                placeholder="e.g. March 15, 2026"
                placeholderTextColor={Colors.muted}
                style={inputStyle}
              />
            </View>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Time</Text>
              <TextInput
                value={form.scheduledTime}
                onChangeText={(v) => update('scheduledTime', v)}
                placeholder="e.g. 6:00 PM UTC"
                placeholderTextColor={Colors.muted}
                style={inputStyle}
              />
            </View>
            <View style={{ gap: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Duration</Text>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                {['30', '60', '90', '120'].map((d) => (
                  <TouchableOpacity
                    key={d}
                    onPress={() => update('durationMinutes', d)}
                    style={{
                      flex: 1,
                      height: 48,
                      borderRadius: Radius.lg,
                      backgroundColor: form.durationMinutes === d ? Colors.saffron : Colors.surface,
                      borderWidth: 1,
                      borderColor: form.durationMinutes === d ? Colors.saffron : Colors.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={[
                        Typography.heading.sm,
                        { color: form.durationMinutes === d ? '#0d0b08' : Colors.textDim },
                      ]}
                    >
                      {parseInt(d) < 60 ? `${d}m` : `${parseInt(d) / 60}h`}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Preview card */}
            {form.title && (
              <LinearGradient
                colors={[Colors.saffron + '20', Colors.turmeric + '10', Colors.surface]}
                style={{ borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}
              >
                <Text style={[Typography.label.sm, { color: Colors.saffron }]}>
                  SESSION PREVIEW
                </Text>
                <Text style={[Typography.display.lg, { color: Colors.text }]}>
                  {form.title || 'Your Session Title'}
                </Text>
                <Text style={[Typography.body.md, { color: Colors.textDim }]}>
                  {COUNTRIES.find((c) => c.code === form.country)?.flag || '🌍'}{' '}
                  {form.skillLevel} · {form.language} · {form.durationMinutes}min
                </Text>
              </LinearGradient>
            )}
          </>
        )}
      </ScrollView>

      {/* Bottom nav */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: Spacing.md,
          paddingBottom: insets.bottom + Spacing.md,
          backgroundColor: Colors.bg,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        }}
      >
        <Button
          label={step === totalSteps ? '🚀 Create Session' : 'Continue'}
          onPress={() => {
            if (step < totalSteps) setStep((s) => s + 1);
            else handleSubmit();
          }}
          size="lg"
        />
      </View>
    </KeyboardAvoidingView>
  );
}
