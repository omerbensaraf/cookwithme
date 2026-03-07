import React from 'react';
import { View, Text } from 'react-native';
import { Colors, Spacing, Typography } from '../../constants/theme';
import { formatCount } from '../../utils/format';
import { User } from '../../types';

interface ProfileStatsProps {
  user: User;
}

export function ProfileStats({ user }: ProfileStatsProps) {
  const stats = [
    { label: 'Sessions', value: formatCount(user.sessionsHosted) },
    { label: 'Followers', value: formatCount(user.followers) },
    { label: 'Rating', value: user.rating > 0 ? `★ ${user.rating.toFixed(1)}` : '—' },
  ];

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: Colors.surface,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: Colors.border,
      }}
    >
      {stats.map((stat, index) => (
        <View
          key={stat.label}
          style={{
            flex: 1,
            alignItems: 'center',
            paddingVertical: Spacing.md,
            borderRightWidth: index < stats.length - 1 ? 1 : 0,
            borderRightColor: Colors.border,
          }}
        >
          <Text style={[Typography.heading.lg, { color: Colors.text }]}>{stat.value}</Text>
          <Text style={[Typography.body.sm, { color: Colors.textDim, marginTop: 2 }]}>
            {stat.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
