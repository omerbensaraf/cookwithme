import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../constants/theme';
import { RecipeStep } from '../../types';

interface StepItemProps {
  step: RecipeStep;
  isCompleted?: boolean;
  onToggle?: () => void;
}

export function StepItem({ step, isCompleted, onToggle }: StepItemProps) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={0.85}
      style={{
        backgroundColor: isCompleted ? Colors.surface : Colors.card,
        borderRadius: Radius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: isCompleted ? Colors.herb + '50' : Colors.border,
        opacity: isCompleted ? 0.7 : 1,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm }}>
        {/* Step number / check bubble */}
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: isCompleted ? Colors.herb : Colors.saffron + '20',
            borderWidth: 2,
            borderColor: isCompleted ? Colors.herb : Colors.saffron,
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 2,
            flexShrink: 0,
          }}
        >
          {isCompleted ? (
            <Text style={{ color: '#fff', fontSize: 13, fontWeight: '700' }}>✓</Text>
          ) : (
            <Text style={[Typography.label.md, { color: Colors.saffron }]}>{step.order}</Text>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Text
              style={[
                Typography.heading.md,
                {
                  color: isCompleted ? Colors.textDim : Colors.text,
                  textDecorationLine: isCompleted ? 'line-through' : 'none',
                  flex: 1,
                },
              ]}
            >
              {step.title}
            </Text>
            {step.duration ? (
              <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                ⏱ {step.duration}m
              </Text>
            ) : null}
          </View>

          <Text
            style={[
              Typography.body.md,
              { color: isCompleted ? Colors.muted : Colors.textDim, lineHeight: 22 },
            ]}
          >
            {step.description}
          </Text>

          {step.tip && !isCompleted ? (
            <View
              style={{
                marginTop: Spacing.sm,
                backgroundColor: Colors.saffron + '15',
                borderRadius: Radius.md,
                padding: Spacing.sm,
                borderLeftWidth: 3,
                borderLeftColor: Colors.saffron,
              }}
            >
              <Text style={[Typography.label.sm, { color: Colors.saffron, marginBottom: 2 }]}>
                💡 Tip
              </Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim }]}>{step.tip}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}
