import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Colors, Typography, Radius } from '../../constants/theme';
import { Avatar } from '../ui/Avatar';
import { User } from '../../types';

interface CookCardProps {
  user: User;
  onPress?: () => void;
}

export function CookCard({ user, onPress }: CookCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={{
        width: 140,
        backgroundColor: Colors.card,
        borderRadius: Radius.lg,
        padding: 14,
        alignItems: 'center',
        gap: 8,
        borderWidth: 1,
        borderColor: Colors.border,
      }}
    >
      <Avatar uri={user.avatar} name={user.name} size={56} isVerified={user.isVerified} />
      <View style={{ alignItems: 'center', gap: 2 }}>
        <Text style={[Typography.heading.sm, { color: Colors.text }]} numberOfLines={1}>
          {user.name}
        </Text>
        <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
          {user.countryFlag} {user.country}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Text style={[Typography.label.sm, { color: Colors.saffron }]}>★ {user.rating}</Text>
          <Text style={[Typography.label.sm, { color: Colors.muted }]}>
            · {user.sessionsHosted} sessions
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
