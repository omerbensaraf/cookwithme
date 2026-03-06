import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius, Shadow } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { formatCount } from '../../src/utils/format';

const { width, height } = Dimensions.get('window');

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { recipes, savedRecipeIds, toggleSaveRecipe, followingIds, toggleFollow } = useAppStore();

  const recipe = recipes.find((r) => r.id === id);
  const [activeTab, setActiveTab] = useState<'story' | 'ingredients' | 'steps'>('story');
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  if (!recipe) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[Typography.heading.xl, { color: Colors.textDim }]}>Recipe not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[Typography.body.md, { color: Colors.saffron, marginTop: 12 }]}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isSaved = savedRecipeIds.has(recipe.id);
  const isFollowing = followingIds.has(recipe.authorId);
  const totalTime = recipe.prepTimeMin + recipe.cookTimeMin;

  const toggleStep = (order: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(order)) next.delete(order);
      else next.add(order);
      return next;
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Hero */}
      <View style={{ height: height * 0.42 }}>
        <Image
          source={{ uri: recipe.coverImage }}
          style={{ width, height: height * 0.42 }}
          contentFit="cover"
          transition={400}
        />
        <LinearGradient
          colors={['transparent', 'rgba(13,11,8,0.5)', Colors.bg]}
          locations={[0.3, 0.65, 1]}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '65%' }}
        />

        {/* Top bar */}
        <View
          style={{
            position: 'absolute',
            top: insets.top + 8,
            left: 0,
            right: 0,
            flexDirection: 'row',
            paddingHorizontal: Spacing.md,
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(13,11,8,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleSaveRecipe(recipe.id)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(13,11,8,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 20 }}>{isSaved ? '🔖' : '🏷️'}</Text>
          </TouchableOpacity>
        </View>

        {/* Tags overlay */}
        <View
          style={{
            position: 'absolute',
            bottom: Spacing.md,
            left: Spacing.md,
            flexDirection: 'row',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          {recipe.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} label={tag} variant="tag" />
          ))}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={{ paddingHorizontal: Spacing.md, paddingTop: Spacing.md }}>
          {/* Origin */}
          <Text style={[Typography.body.md, { color: Colors.saffron, marginBottom: 4 }]}>
            {recipe.cultureFlag} Traditional Recipe
          </Text>

          {/* Name */}
          <Text style={[Typography.display.xl, { color: Colors.text, marginBottom: Spacing.md }]}>
            {recipe.name}
          </Text>

          {/* Quick stats */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              marginBottom: Spacing.lg,
            }}
          >
            {[
              { icon: '⏱', label: 'Prep', value: `${recipe.prepTimeMin}m` },
              { icon: '🔥', label: 'Cook', value: `${recipe.cookTimeMin}m` },
              { icon: '⏰', label: 'Total', value: `${totalTime}m` },
              { icon: '🍽', label: 'Serves', value: `${recipe.servings}` },
              { icon: '⭐', label: 'Rating', value: recipe.rating.toFixed(1) },
            ].map((s, i, arr) => (
              <View
                key={s.label}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: i < arr.length - 1 ? 1 : 0,
                  borderRightColor: Colors.border,
                  gap: 2,
                }}
              >
                <Text style={{ fontSize: 16 }}>{s.icon}</Text>
                <Text style={[Typography.heading.sm, { color: Colors.text }]}>{s.value}</Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>{s.label}</Text>
              </View>
            ))}
          </View>

          {/* Author */}
          <TouchableOpacity
            onPress={() => router.push(`/profile/${recipe.authorId}` as any)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              gap: 12,
              marginBottom: Spacing.lg,
            }}
          >
            <Avatar uri={recipe.author.avatar} name={recipe.author.name} size={48} isVerified={recipe.author.isVerified} />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>{recipe.author.name}</Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                {recipe.author.countryFlag} {recipe.author.country} · {formatCount(recipe.savedCount)} saved this recipe
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleFollow(recipe.authorId)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 7,
                borderRadius: Radius.full,
                backgroundColor: isFollowing ? 'transparent' : Colors.saffron,
                borderWidth: 1,
                borderColor: isFollowing ? Colors.border : Colors.saffron,
              }}
            >
              <Text style={[Typography.label.lg, { color: isFollowing ? Colors.textDim : '#0d0b08' }]}>
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Tabs */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.lg,
              padding: 4,
              marginBottom: Spacing.lg,
            }}
          >
            {(['story', 'ingredients', 'steps'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setActiveTab(t)}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: Radius.md,
                  backgroundColor: activeTab === t ? Colors.saffron : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={[
                    Typography.label.lg,
                    { color: activeTab === t ? '#0d0b08' : Colors.textDim, textTransform: 'capitalize' },
                  ]}
                >
                  {t === 'story' ? '📖 Story' : t === 'ingredients' ? '🧂 Ingredients' : '👨‍🍳 Steps'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Story */}
          {activeTab === 'story' && (
            <View style={{ gap: 16 }}>
              <Text style={[Typography.body.lg, { color: Colors.textDim, lineHeight: 28 }]}>
                {recipe.description}
              </Text>

              <LinearGradient
                colors={[Colors.saffron + '15', Colors.turmeric + '08']}
                style={{
                  borderRadius: Radius.xl,
                  padding: Spacing.md,
                  borderLeftWidth: 3,
                  borderLeftColor: Colors.saffron,
                }}
              >
                <Text style={[Typography.label.sm, { color: Colors.saffron, marginBottom: 8 }]}>
                  🌍 CULTURAL STORY
                </Text>
                <Text style={[Typography.body.md, { color: Colors.text, lineHeight: 24 }]}>
                  {recipe.story}
                </Text>
              </LinearGradient>
            </View>
          )}

          {/* Ingredients */}
          {activeTab === 'ingredients' && (
            <View style={{ gap: 10 }}>
              {recipe.ingredients.map((ing, i) => (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.md,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: Colors.saffron,
                      flexShrink: 0,
                    }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[Typography.body.md, { color: Colors.text }]}>{ing.name}</Text>
                    {ing.notes && (
                      <Text style={[Typography.body.sm, { color: Colors.muted }]}>{ing.notes}</Text>
                    )}
                  </View>
                  <Text style={[Typography.heading.sm, { color: Colors.turmeric }]}>
                    {ing.amount}
                  </Text>
                </View>
              ))}
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 48,
                  borderRadius: Radius.lg,
                  borderWidth: 1,
                  borderColor: Colors.herb,
                  marginTop: 4,
                }}
              >
                <Text style={{ fontSize: 18 }}>🛒</Text>
                <Text style={[Typography.heading.md, { color: Colors.herb }]}>
                  Add All to Shopping List
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Steps */}
          {activeTab === 'steps' && (
            <View style={{ gap: 14 }}>
              <Text style={[Typography.body.md, { color: Colors.textDim, marginBottom: 4 }]}>
                Tap a step to mark it as done.
              </Text>
              {recipe.steps.map((step) => {
                const done = completedSteps.has(step.order);
                return (
                  <TouchableOpacity
                    key={step.order}
                    onPress={() => toggleStep(step.order)}
                    activeOpacity={0.85}
                    style={{
                      backgroundColor: done ? Colors.herb + '15' : Colors.surface,
                      borderRadius: Radius.xl,
                      padding: Spacing.md,
                      gap: 10,
                      borderWidth: 1,
                      borderColor: done ? Colors.herb + '50' : Colors.border,
                    }}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <View
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 16,
                          backgroundColor: done ? Colors.herb : Colors.saffron + '22',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Text
                          style={[
                            Typography.heading.md,
                            { color: done ? '#fff' : Colors.saffron },
                          ]}
                        >
                          {done ? '✓' : step.order}
                        </Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          style={[
                            Typography.heading.md,
                            { color: done ? Colors.muted : Colors.text },
                          ]}
                        >
                          {step.title}
                        </Text>
                        {step.duration && (
                          <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                            ~{step.duration} min
                          </Text>
                        )}
                      </View>
                    </View>
                    <Text
                      style={[
                        Typography.body.md,
                        { color: done ? Colors.muted : Colors.textDim, lineHeight: 22 },
                      ]}
                    >
                      {step.description}
                    </Text>
                    {step.tip && (
                      <View
                        style={{
                          flexDirection: 'row',
                          gap: 8,
                          backgroundColor: Colors.saffron + '15',
                          borderRadius: Radius.md,
                          padding: 10,
                        }}
                      >
                        <Text style={{ fontSize: 14 }}>💡</Text>
                        <Text style={[Typography.body.sm, { color: Colors.saffron, flex: 1, lineHeight: 20 }]}>
                          {step.tip}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
