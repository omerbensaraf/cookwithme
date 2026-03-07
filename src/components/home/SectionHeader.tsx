import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/theme';

interface SectionHeaderProps {
  title: string;
  onSeeAll?: () => void;
  subtitle?: string;
  icon?: string;
}

export function SectionHeader({ title, onSeeAll, subtitle, icon }: SectionHeaderProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        marginBottom: Spacing.md,
      }}
    >
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {icon ? <Text style={{ fontSize: 18 }}>{icon}</Text> : null}
          <Text style={[Typography.heading.xl, { color: Colors.text }]}>{title}</Text>
        </View>
        {subtitle ? (
          <Text style={[Typography.body.sm, { color: Colors.textDim, marginTop: 2 }]}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {onSeeAll ? (
        <TouchableOpacity onPress={onSeeAll} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={[Typography.label.lg, { color: Colors.saffron }]}>See all</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}
