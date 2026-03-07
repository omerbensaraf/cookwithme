import React, { useState } from 'react';
import { View, Text, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Colors, Radius } from '../../constants/theme';

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  badge?: string; // emoji badge overlay
  isVerified?: boolean;
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  name = '?',
  size = 40,
  badge,
  isVerified = false,
  style,
}) => {
  const [imgError, setImgError] = useState(false);

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const showImage = uri && !imgError;

  return (
    <View style={[{ width: size, height: size }, style]}>
      {showImage ? (
        <Image
          source={{ uri }}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: Colors.surface,
          }}
          contentFit="cover"
          transition={300}
          onError={() => setImgError(true)}
        />
      ) : (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: Colors.turmeric,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#0d0b08',
              fontSize: size * 0.38,
              fontWeight: '700',
            }}
          >
            {initials}
          </Text>
        </View>
      )}

      {isVerified && (
        <View
          style={{
            position: 'absolute',
            bottom: -2,
            right: -2,
            width: size * 0.35,
            height: size * 0.35,
            borderRadius: size,
            backgroundColor: Colors.saffron,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1.5,
            borderColor: Colors.bg,
          }}
        >
          <Text style={{ fontSize: size * 0.2 }}>✓</Text>
        </View>
      )}

      {badge && (
        <View
          style={{
            position: 'absolute',
            bottom: -2,
            right: -2,
            width: size * 0.42,
            height: size * 0.42,
            borderRadius: size,
            backgroundColor: Colors.bg,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: size * 0.26 }}>{badge}</Text>
        </View>
      )}
    </View>
  );
};
