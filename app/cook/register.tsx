import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';
import { COOK_PROFILE_TAGS, COUNTRIES } from '../../src/constants/mockData';
import { Button } from '../../src/components/ui/Button';
import { useAppStore } from '../../src/store';

export default function CookRegistrationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentUser, updateCookProfile } = useAppStore();

  const [bio, setBio] = useState(currentUser?.bio || '');
  const [avatarMode, setAvatarMode] = useState<'profile' | 'custom'>('profile');
  const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatar || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(currentUser?.cookTags || []);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(currentUser?.presentedCuisines || currentUser?.cuisines || []);
  const [sessionTopicsInput, setSessionTopicsInput] = useState((currentUser?.spotlightSessionTopics || []).join(', '));
  const [recipeNamesInput, setRecipeNamesInput] = useState((currentUser?.spotlightRecipeNames || []).join(', '));

  const canSave = useMemo(() => bio.trim().length > 10 && selectedTags.length > 0 && selectedCuisines.length > 0, [bio, selectedTags, selectedCuisines]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const toggleCuisine = (cuisine: string) => {
    setSelectedCuisines((prev) =>
      prev.includes(cuisine) ? prev.filter((c) => c !== cuisine) : [...prev, cuisine]
    );
  };

  const handleSave = async () => {
    const sessionTopics = sessionTopicsInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const recipeNames = recipeNamesInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const result = await updateCookProfile({
      bio: bio.trim(),
      avatar: avatarMode === 'custom' ? avatarUrl.trim() : currentUser?.avatar,
      cookTags: selectedTags,
      presentedCuisines: selectedCuisines,
      spotlightSessionTopics: sessionTopics,
      spotlightRecipeNames: recipeNames,
    });

    if (!result.ok) {
      Alert.alert('Could not save cook profile', result.message);
      return;
    }

    Alert.alert('Cook profile ready', `${result.message}\n\nYou are now discoverable in Discover Cooks.`, [
      { text: 'Open Discover', onPress: () => router.replace('/(tabs)' as any) },
      { text: 'Close' },
    ]);
  };

  if (!currentUser) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', padding: Spacing.md }}>
        <Text style={[Typography.heading.xl, { color: Colors.text }]}>Sign in required</Text>
        <Text style={[Typography.body.md, { color: Colors.textDim, textAlign: 'center', marginTop: 8 }]}>Please sign in first to create your cook profile.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}>
        <View style={{ paddingTop: insets.top + 8, paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}
          >
            <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>

          <Text style={[Typography.display.lg, { color: Colors.text }]}>Become a Cook</Text>
          <Text style={[Typography.body.md, { color: Colors.textDim, marginTop: 4 }]}>Create your public cook profile, tags, cuisines, and showcase.</Text>
        </View>

        <View style={{ paddingHorizontal: Spacing.md, gap: 16 }}>
          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 10 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Photo</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity
                onPress={() => setAvatarMode('profile')}
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: Radius.md,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: avatarMode === 'profile' ? Colors.saffron : Colors.bg,
                }}
              >
                <Text style={[Typography.label.lg, { color: avatarMode === 'profile' ? '#0d0b08' : Colors.textDim }]}>Use profile photo</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setAvatarMode('custom')}
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: Radius.md,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: avatarMode === 'custom' ? Colors.saffron : Colors.bg,
                }}
              >
                <Text style={[Typography.label.lg, { color: avatarMode === 'custom' ? '#0d0b08' : Colors.textDim }]}>Custom URL</Text>
              </TouchableOpacity>
            </View>

            {avatarMode === 'custom' && (
              <TextInput
                value={avatarUrl}
                onChangeText={setAvatarUrl}
                placeholder="https://..."
                placeholderTextColor={Colors.muted}
                style={{
                  backgroundColor: Colors.bg,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  borderRadius: Radius.md,
                  paddingHorizontal: 12,
                  height: 44,
                  color: Colors.text,
                  ...Typography.body.md,
                }}
              />
            )}
            <Image
              source={{ uri: avatarMode === 'custom' ? avatarUrl || currentUser.avatar : currentUser.avatar }}
              style={{ width: 72, height: 72, borderRadius: 36 }}
              contentFit="cover"
            />
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Your Cook Bio</Text>
            <TextInput
              value={bio}
              onChangeText={setBio}
              placeholder="Tell people your cooking style and what makes your sessions special..."
              placeholderTextColor={Colors.muted}
              multiline
              style={{
                minHeight: 92,
                borderRadius: Radius.md,
                borderWidth: 1,
                borderColor: Colors.border,
                backgroundColor: Colors.bg,
                paddingHorizontal: 12,
                paddingTop: 10,
                color: Colors.text,
                textAlignVertical: 'top',
                ...Typography.body.md,
              }}
            />
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Select Your Tags</Text>
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>Pick what represents you as a cook.</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {COOK_PROFILE_TAGS.map((tag) => {
                const selected = selectedTags.includes(tag);
                return (
                  <TouchableOpacity
                    key={tag}
                    onPress={() => toggleTag(tag)}
                    style={{
                      backgroundColor: selected ? Colors.saffron : Colors.bg,
                      borderColor: selected ? Colors.saffron : Colors.border,
                      borderWidth: 1,
                      borderRadius: Radius.full,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                    }}
                  >
                    <Text style={[Typography.label.md, { color: selected ? '#0d0b08' : Colors.textDim }]}>{tag}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Cuisines You Present</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {COUNTRIES.map((country) => {
                const selected = selectedCuisines.includes(country.cuisine);
                return (
                  <TouchableOpacity
                    key={country.code}
                    onPress={() => toggleCuisine(country.cuisine)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 6,
                      backgroundColor: selected ? Colors.saffron : Colors.bg,
                      borderColor: selected ? Colors.saffron : Colors.border,
                      borderWidth: 1,
                      borderRadius: Radius.full,
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                    }}
                  >
                    <Text>{country.flag}</Text>
                    <Text style={[Typography.label.md, { color: selected ? '#0d0b08' : Colors.textDim }]}>{country.cuisine}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Showcase Sessions</Text>
            <TextInput
              value={sessionTopicsInput}
              onChangeText={setSessionTopicsInput}
              placeholder="Ex: Date night pasta, Street tacos masterclass"
              placeholderTextColor={Colors.muted}
              style={{
                backgroundColor: Colors.bg,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: Radius.md,
                paddingHorizontal: 12,
                height: 44,
                color: Colors.text,
                ...Typography.body.md,
              }}
            />
            <Text style={[Typography.body.sm, { color: Colors.muted }]}>Separate with commas.</Text>
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 8 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Showcase Recipes</Text>
            <TextInput
              value={recipeNamesInput}
              onChangeText={setRecipeNamesInput}
              placeholder="Ex: Spicy ramen, Lemon olive oil cake"
              placeholderTextColor={Colors.muted}
              style={{
                backgroundColor: Colors.bg,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: Radius.md,
                paddingHorizontal: 12,
                height: 44,
                color: Colors.text,
                ...Typography.body.md,
              }}
            />
            <Text style={[Typography.body.sm, { color: Colors.muted }]}>Separate with commas.</Text>
          </View>
        </View>
      </ScrollView>

      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: Spacing.md, paddingBottom: insets.bottom + Spacing.md, backgroundColor: Colors.bg, borderTopWidth: 1, borderTopColor: Colors.border }}>
        <Button label="Save Cook Profile" onPress={handleSave} size="lg" disabled={!canSave} />
      </View>
    </View>
  );
}
