import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography } from '../../../src/constants/theme';
import { getCuisineDishById } from '../../../src/constants/cuisineDishes';

export default function CuisineDishScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const dish = params.id ? getCuisineDishById(params.id) : undefined;

  if (!dish) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, justifyContent: 'center', padding: Spacing.lg }}>
        <Text style={[Typography.heading.xl, { color: Colors.text, textAlign: 'center' }]}>Dish not found</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={{ paddingTop: 58, paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ alignSelf: 'flex-start', marginBottom: 14, paddingVertical: 6, paddingHorizontal: 10, borderRadius: Radius.full, backgroundColor: Colors.surface }}
          >
            <Text style={[Typography.label.lg, { color: Colors.text }]}>← Back</Text>
          </TouchableOpacity>
          <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: 6 }]}>{dish.name}</Text>
          <Text style={[Typography.body.md, { color: Colors.textDim }]}>{dish.subtitle}</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 10, marginBottom: Spacing.lg }}>
          {dish.images.map((uri, index) => (
            <Image
              key={`${dish.id}-image-${index}`}
              source={{ uri }}
              style={{ width: 250, height: 180, borderRadius: Radius.lg }}
              contentFit="cover"
            />
          ))}
        </ScrollView>

        <View style={{ paddingHorizontal: Spacing.md, gap: Spacing.lg }}>
          <View style={{ backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Story Behind The Dish</Text>
            <Text style={[Typography.body.md, { color: Colors.textDim }]}>{dish.story}</Text>
          </View>

          <View style={{ backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Funny Facts</Text>
            {dish.funFacts.map((fact) => (
              <Text key={fact} style={[Typography.body.md, { color: Colors.textDim, marginBottom: 6 }]}>• {fact}</Text>
            ))}
          </View>

          <View style={{ backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 6 }]}>Recipe Snapshot</Text>
            <Text style={[Typography.body.sm, { color: Colors.muted }]}>Prep {dish.prepTimeMin}m · Cook {dish.cookTimeMin}m · Serves {dish.servings} · {dish.skillLevel}</Text>
          </View>

          <View style={{ backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Ingredients</Text>
            {dish.ingredients.map((item) => (
              <Text key={item.name} style={[Typography.body.md, { color: Colors.textDim, marginBottom: 6 }]}>
                • {item.amount} {item.name}{item.notes ? ` (${item.notes})` : ''}
              </Text>
            ))}
          </View>

          <View style={{ backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.md, borderWidth: 1, borderColor: Colors.border }}>
            <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Steps</Text>
            {dish.steps.map((step) => (
              <View key={step.order} style={{ marginBottom: 12 }}>
                <Text style={[Typography.heading.md, { color: Colors.text }]}>Step {step.order}: {step.title}</Text>
                <Text style={[Typography.body.md, { color: Colors.textDim, marginTop: 4 }]}>{step.description}</Text>
                {step.tip ? <Text style={[Typography.body.sm, { color: Colors.saffron, marginTop: 4 }]}>Tip: {step.tip}</Text> : null}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
