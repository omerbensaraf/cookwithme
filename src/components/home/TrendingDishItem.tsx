import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Colors, Typography, Radius } from '../../constants/theme';
import { Badge } from '../ui/Badge';

interface TrendingDishItemProps {
  name: string;
  countryFlag: string;
  image?: string;
  trend: string;
  onPress?: () => void;
}

export function TrendingDishItem({ name, countryFlag, image, trend, onPress }: TrendingDishItemProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={{ alignItems: 'center', width: 90, gap: 6 }}
    >
      <View
        style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          overflow: 'hidden',
          borderWidth: 2,
          borderColor: Colors.saffron + '60',
          backgroundColor: Colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {image ? (
          <Image
            source={{ uri: image }}
            style={{ width: 72, height: 72 }}
            contentFit="cover"
            transition={300}
          />
        ) : (
          <Text style={{ fontSize: 32 }}>{countryFlag}</Text>
        )}
      </View>
      <Text
        style={[Typography.label.md, { color: Colors.text, textAlign: 'center' }]}
        numberOfLines={2}
      >
        {name}
      </Text>
      <Badge label={trend} variant="challenge" />
    </TouchableOpacity>
  );
}
