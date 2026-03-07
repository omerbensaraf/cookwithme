import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Spacing, Typography, Radius } from '../../constants/theme';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { User } from '../../types';

interface ProfileHeaderProps {
  user: User;
  onBack?: () => void;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

const LEVEL_COLORS: Record<string, string> = {
  beginner: Colors.herb,
  intermediate: Colors.saffron,
  advanced: Colors.turmeric,
  professional: Colors.chili,
};

export function ProfileHeader({ user, onBack, showBack, rightElement }: ProfileHeaderProps) {
  return (
    <View>
      <LinearGradient
        colors={[Colors.turmeric + '40', Colors.saffron + '15', Colors.bg]}
        style={{ paddingTop: 56, paddingBottom: Spacing.xl, paddingHorizontal: Spacing.md }}
      >
        {/* Top bar */}
        {(showBack || rightElement) && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: Spacing.md,
            }}
          >
            {showBack ? (
              <TouchableOpacity
                onPress={onBack}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 18,
                  backgroundColor: 'rgba(13,11,8,0.5)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
              </TouchableOpacity>
            ) : (
              <View style={{ width: 36 }} />
            )}
            {rightElement ? rightElement : <View style={{ width: 36 }} />}
          </View>
        )}

        {/* Avatar + info */}
        <View style={{ alignItems: 'center', gap: Spacing.sm }}>
          <Avatar uri={user.avatar} name={user.name} size={88} isVerified={user.isVerified} />
          <View style={{ alignItems: 'center' }}>
            <Text style={[Typography.display.lg, { color: Colors.text }]}>{user.name}</Text>
            <Text style={[Typography.body.md, { color: Colors.textDim }]}>@{user.username}</Text>
          </View>

          {/* Country + level */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
              {user.countryFlag} {user.country}
            </Text>
            <View style={{ width: 3, height: 3, borderRadius: 2, backgroundColor: Colors.border }} />
            <Text
              style={[
                Typography.label.sm,
                {
                  color: LEVEL_COLORS[user.cookingLevel] ?? Colors.saffron,
                  textTransform: 'capitalize',
                },
              ]}
            >
              {user.cookingLevel}
            </Text>
          </View>

          {/* Bio */}
          {user.bio ? (
            <Text
              style={[
                Typography.body.md,
                { color: Colors.textDim, textAlign: 'center', lineHeight: 22, maxWidth: 280 },
              ]}
              numberOfLines={3}
            >
              {user.bio}
            </Text>
          ) : null}

          {/* Cuisine tags */}
          {user.cuisines.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
              {user.cuisines.slice(0, 4).map((c) => (
                <View
                  key={c}
                  style={{
                    backgroundColor: Colors.surface,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: Radius.full,
                    borderWidth: 1,
                    borderColor: Colors.border,
                  }}
                >
                  <Text style={[Typography.label.sm, { color: Colors.textDim }]}>{c}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {/* Badges */}
          {user.badges.length > 0 ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
              {user.badges.map((badge) => (
                <Badge key={badge} label={badge} variant="verified" />
              ))}
            </View>
          ) : null}
        </View>
      </LinearGradient>
    </View>
  );
}
