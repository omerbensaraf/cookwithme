import React from 'react';
import { View, Text } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../constants/theme';
import { Ingredient } from '../../types';

interface IngredientRowProps {
  ingredient: Ingredient;
  index: number;
}

export function IngredientRow({ ingredient, index }: IngredientRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        gap: Spacing.sm,
      }}
    >
      <View
        style={{
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: Colors.saffron + '20',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Text style={[Typography.label.sm, { color: Colors.saffron }]}>{index + 1}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[Typography.heading.sm, { color: Colors.text }]}>
          {ingredient.name}
          {ingredient.optional ? (
            <Text style={[Typography.label.sm, { color: Colors.muted }]}> (optional)</Text>
          ) : null}
        </Text>
        {ingredient.notes ? (
          <Text style={[Typography.body.sm, { color: Colors.textDim }]}>{ingredient.notes}</Text>
        ) : null}
      </View>
      <Text style={[Typography.heading.sm, { color: Colors.saffron, flexShrink: 0 }]}>
        {ingredient.amount}
        {ingredient.unit ? ` ${ingredient.unit}` : ''}
      </Text>
    </View>
  );
}
