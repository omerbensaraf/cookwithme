import React from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { Colors, Radius, Typography } from '../../constants/theme';

type BadgeVariant = 'live' | 'scheduled' | 'replay' | 'skill' | 'tag' | 'challenge' | 'verified';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string; dot?: string }> = {
  live: { bg: `${Colors.chili}22`, text: Colors.chili, dot: Colors.chili },
  scheduled: { bg: `${Colors.saffron}22`, text: Colors.saffron },
  replay: { bg: `${Colors.sky}22`, text: Colors.sky },
  skill: { bg: `${Colors.herb}22`, text: Colors.herb },
  tag: { bg: Colors.surface, text: Colors.textDim },
  challenge: { bg: `${Colors.turmeric}33`, text: Colors.turmeric, dot: Colors.turmeric },
  verified: { bg: `${Colors.saffron}33`, text: Colors.saffron },
};

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'tag', style }) => {
  const s = VARIANT_STYLES[variant];

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: s.bg,
          borderRadius: Radius.full,
          paddingHorizontal: 10,
          paddingVertical: 4,
          gap: 5,
        },
        style,
      ]}
    >
      {s.dot && (
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: s.dot,
          }}
        />
      )}
      <Text
        style={[
          Typography.label.sm,
          {
            color: s.text,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
};
