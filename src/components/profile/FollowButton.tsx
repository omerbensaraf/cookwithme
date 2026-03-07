import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Radius } from '../../constants/theme';

interface FollowButtonProps {
  isFollowing: boolean;
  onPress: () => void;
  size?: 'sm' | 'md';
}

export function FollowButton({ isFollowing, onPress, size = 'md' }: FollowButtonProps) {
  const height = size === 'sm' ? 32 : 42;
  const paddingH = size === 'sm' ? 16 : 24;
  const textStyle = size === 'sm' ? Typography.label.lg : Typography.heading.md;

  if (isFollowing) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={{
          height,
          paddingHorizontal: paddingH,
          borderRadius: Radius.full,
          backgroundColor: Colors.surface,
          borderWidth: 1,
          borderColor: Colors.border,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 4,
        }}
      >
        <Text style={[textStyle, { color: Colors.textDim }]}>Following</Text>
        <Text style={{ color: Colors.herb, fontSize: size === 'sm' ? 11 : 13 }}>✓</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
      <LinearGradient
        colors={[Colors.saffron, Colors.turmeric]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{
          height,
          paddingHorizontal: paddingH,
          borderRadius: Radius.full,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={[textStyle, { color: '#0d0b08' }]}>Follow</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}
