import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, Radius } from '../../constants/theme';
import { Avatar } from '../ui/Avatar';
import { Recipe } from '../../types';

interface RecipeCardProps {
  recipe: Recipe;
  variant?: 'card' | 'list';
  onPress?: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

export function RecipeCard({
  recipe,
  variant = 'card',
  onPress,
  isSaved,
  onToggleSave,
}: RecipeCardProps) {
  const totalMinutes = recipe.prepTimeMin + recipe.cookTimeMin;
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const timeLabel = hours > 0 ? `${hours}h${mins > 0 ? ` ${mins}m` : ''}` : `${mins}m`;

  if (variant === 'list') {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={{
          flexDirection: 'row',
          backgroundColor: Colors.card,
          borderRadius: Radius.lg,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: Colors.border,
        }}
      >
        <Image
          source={{ uri: recipe.coverImage }}
          style={{ width: 90, height: 90 }}
          contentFit="cover"
        />
        <View style={{ flex: 1, padding: Spacing.sm, justifyContent: 'space-between' }}>
          <View>
            <Text style={[Typography.heading.md, { color: Colors.text }]} numberOfLines={1}>
              {recipe.cultureFlag} {recipe.name}
            </Text>
            <Text
              style={[Typography.body.sm, { color: Colors.textDim, marginTop: 2 }]}
              numberOfLines={2}
            >
              {recipe.description}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={[Typography.label.sm, { color: Colors.saffron }]}>★ {recipe.rating}</Text>
            <Text style={[Typography.label.sm, { color: Colors.muted }]}>⏱ {timeLabel}</Text>
            <Text style={[Typography.label.sm, { color: Colors.muted }]}>🍽 {recipe.servings}</Text>
          </View>
        </View>
        {onToggleSave ? (
          <TouchableOpacity
            onPress={onToggleSave}
            style={{ padding: Spacing.sm, justifyContent: 'flex-start' }}
          >
            <Text style={{ fontSize: 18, opacity: isSaved ? 1 : 0.4 }}>🔖</Text>
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>
    );
  }

  // card variant
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
      <View
        style={{
          width: 200,
          backgroundColor: Colors.card,
          borderRadius: Radius.xl,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: Colors.border,
        }}
      >
        <View style={{ height: 130, position: 'relative' }}>
          <Image
            source={{ uri: recipe.coverImage }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(13,11,8,0.7)']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60 }}
          />
          <View style={{ position: 'absolute', top: Spacing.sm, left: Spacing.sm }}>
            <Text style={{ fontSize: 20 }}>{recipe.cultureFlag}</Text>
          </View>
          {onToggleSave ? (
            <TouchableOpacity
              onPress={onToggleSave}
              style={{
                position: 'absolute',
                top: Spacing.sm,
                right: Spacing.sm,
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: 'rgba(13,11,8,0.6)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 15, opacity: isSaved ? 1 : 0.5 }}>🔖</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        <View style={{ padding: Spacing.sm }}>
          <Text
            style={[Typography.heading.md, { color: Colors.text, marginBottom: 4 }]}
            numberOfLines={1}
          >
            {recipe.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Avatar uri={recipe.author.avatar} name={recipe.author.name} size={18} />
            <Text style={[Typography.body.sm, { color: Colors.textDim, flex: 1 }]} numberOfLines={1}>
              {recipe.author.name}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
            <Text style={[Typography.label.sm, { color: Colors.saffron }]}>★ {recipe.rating}</Text>
            <Text style={[Typography.label.sm, { color: Colors.muted }]}>· ⏱ {timeLabel}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}
