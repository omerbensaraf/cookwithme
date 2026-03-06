import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { SessionCard } from '../../src/components/session/SessionCard';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';

type Tab = 'sessions' | 'recipes';

export default function SavedScreen() {
  const router = useRouter();
  const { sessions, recipes, savedSessionIds, savedRecipeIds } = useAppStore();
  const [activeTab, setActiveTab] = useState<Tab>('sessions');

  const savedSessions = sessions.filter((s) => savedSessionIds.has(s.id));
  const savedRecipes = recipes.filter((r) => savedRecipeIds.has(r.id));

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Header */}
      <View style={{ paddingHorizontal: Spacing.md, paddingTop: 60, paddingBottom: Spacing.md }}>
        <Text style={[Typography.display.lg, { color: Colors.text }]}>Saved</Text>
        <Text style={[Typography.body.md, { color: Colors.textDim, marginTop: 4 }]}>
          Your bookmarked sessions & recipes
        </Text>
      </View>

      {/* Tabs */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: Spacing.md,
          marginBottom: Spacing.md,
          gap: 8,
        }}
      >
        {(['sessions', 'recipes'] as Tab[]).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: Radius.full,
              backgroundColor: activeTab === tab ? Colors.saffron : Colors.surface,
              borderWidth: 1,
              borderColor: activeTab === tab ? Colors.saffron : Colors.border,
            }}
          >
            <Text
              style={[
                Typography.heading.md,
                { color: activeTab === tab ? '#0d0b08' : Colors.textDim },
              ]}
            >
              {tab === 'sessions' ? `Sessions (${savedSessions.length})` : `Recipes (${savedRecipes.length})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Spacing.md, paddingBottom: 100, gap: 12 }}
      >
        {activeTab === 'sessions' ? (
          savedSessions.length === 0 ? (
            <EmptyState
              emoji="🔖"
              title="No saved sessions yet"
              subtitle="Tap the bookmark icon on any session to save it for later"
            />
          ) : (
            savedSessions.map((session) => (
              <SessionCard key={session.id} session={session} variant="list" />
            ))
          )
        ) : (
          savedRecipes.length === 0 ? (
            <EmptyState
              emoji="📖"
              title="No saved recipes yet"
              subtitle="Save recipes from sessions to build your cookbook"
            />
          ) : (
            savedRecipes.map((recipe) => (
              <TouchableOpacity
                key={recipe.id}
                onPress={() => router.push(`/recipe/${recipe.id}` as any)}
                style={{
                  flexDirection: 'row',
                  backgroundColor: Colors.card,
                  borderRadius: Radius.lg,
                  overflow: 'hidden',
                  gap: 12,
                  padding: 12,
                }}
              >
                <Image
                  source={{ uri: recipe.coverImage }}
                  style={{ width: 90, height: 90, borderRadius: Radius.md }}
                  contentFit="cover"
                />
                <View style={{ flex: 1, justifyContent: 'space-between' }}>
                  <View>
                    <Text style={[Typography.body.sm, { color: Colors.textDim, marginBottom: 2 }]}>
                      {recipe.cultureFlag} {recipe.tags[0]}
                    </Text>
                    <Text style={[Typography.heading.md, { color: Colors.text }]} numberOfLines={2}>
                      {recipe.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Text style={[Typography.label.sm, { color: Colors.saffron }]}>
                      ★ {recipe.rating}
                    </Text>
                    <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                      {recipe.prepTimeMin + recipe.cookTimeMin}min total
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )
        )}
      </ScrollView>
    </View>
  );
}

function EmptyState({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <View style={{ alignItems: 'center', paddingTop: 80, gap: 12 }}>
      <Text style={{ fontSize: 48 }}>{emoji}</Text>
      <Text style={[Typography.heading.xl, { color: Colors.textDim, textAlign: 'center' }]}>
        {title}
      </Text>
      <Text style={[Typography.body.md, { color: Colors.muted, textAlign: 'center', maxWidth: 260 }]}>
        {subtitle}
      </Text>
    </View>
  );
}
