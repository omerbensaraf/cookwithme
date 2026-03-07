import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, Radius } from '../../constants/theme';
import { formatCount } from '../../utils/format';

interface WeeklyChallengeBannerProps {
  week: number;
  flag: string;
  dish: string;
  participants: number;
  daysLeft?: number;
  onPress?: () => void;
}

export function WeeklyChallengeBanner({
  week,
  flag,
  dish,
  participants,
  daysLeft,
  onPress,
}: WeeklyChallengeBannerProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={{
        marginHorizontal: Spacing.md,
        marginBottom: Spacing.lg,
        borderRadius: Radius.xl,
        overflow: 'hidden',
      }}
    >
      <LinearGradient
        colors={[Colors.chili, Colors.turmeric]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            <Text
              style={[
                Typography.label.md,
                { color: 'rgba(255,255,255,0.85)', letterSpacing: 0.5 },
              ]}
            >
              🔥 COOK THE WORLD CHALLENGE · WEEK {week}
            </Text>
          </View>
          <Text style={[Typography.heading.xl, { color: '#fff', marginBottom: 2 }]}>
            {flag} {dish}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={[Typography.body.sm, { color: 'rgba(255,255,255,0.85)' }]}>
              {formatCount(participants)} cooks participating
            </Text>
            {daysLeft !== undefined && (
              <Text style={[Typography.label.sm, { color: 'rgba(255,255,255,0.7)' }]}>
                · {daysLeft}d left
              </Text>
            )}
          </View>
        </View>
        <View
          style={{
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: 'rgba(255,255,255,0.2)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 30 }}>{flag}</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}
