import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';
import { COUNTRIES } from '../../src/constants/mockData';
import { getCuisineDishes } from '../../src/constants/cuisineDishes';

export default function CuisineScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ code?: string }>();
  const cuisineCode = (params.code || '').toUpperCase();

  const country = COUNTRIES.find((item) => item.code === cuisineCode);
  const dishes = getCuisineDishes(cuisineCode);

  if (!country) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, justifyContent: 'center', padding: Spacing.lg }}>
        <Text style={[Typography.heading.xl, { color: Colors.text, textAlign: 'center' }]}>Cuisine not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: 58, paddingHorizontal: Spacing.md, marginBottom: Spacing.lg }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ alignSelf: 'flex-start', marginBottom: 14, paddingVertical: 6, paddingHorizontal: 10, borderRadius: Radius.full, backgroundColor: Colors.surface }}
          >
            <Text style={[Typography.label.lg, { color: Colors.text }]}>← Back</Text>
          </TouchableOpacity>
          <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: 6 }]}>
            {country.flag} {country.cuisine}
          </Text>
          <Text style={[Typography.body.md, { color: Colors.textDim }]}>Top 5 iconic dishes with stories, quick facts, and full recipes.</Text>
        </View>

        {dishes.map((dish, index) => (
          <TouchableOpacity
            key={dish.id}
            onPress={() => router.push(`/cuisine/dish/${dish.id}` as any)}
            activeOpacity={0.9}
            style={{
              marginHorizontal: Spacing.md,
              marginBottom: 14,
              backgroundColor: Colors.card,
              borderRadius: Radius.xl,
              overflow: 'hidden',
              borderWidth: 1,
              borderColor: Colors.border,
            }}
          >
            <Image source={{ uri: dish.images[0] }} style={{ width: '100%', height: 180 }} contentFit="cover" />
            <View style={{ padding: Spacing.md }}>
              <Text style={[Typography.label.md, { color: Colors.saffron, marginBottom: 4 }]}>#{index + 1} Most Loved</Text>
              <Text style={[Typography.heading.xl, { color: Colors.text, marginBottom: 4 }]}>{dish.name}</Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim, marginBottom: 10 }]}>{dish.subtitle}</Text>
              <Text style={[Typography.label.md, { color: Colors.muted }]}>Prep {dish.prepTimeMin}m · Cook {dish.cookTimeMin}m · {dish.skillLevel}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
