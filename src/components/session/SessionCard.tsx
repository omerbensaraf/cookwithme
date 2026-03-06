import React from 'react';
import { View, Text, TouchableOpacity, ViewStyle, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing, Typography, Shadow } from '../../constants/theme';
import { Session } from '../../types';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { formatSessionTime, formatParticipants } from '../../utils/format';

const { width } = Dimensions.get('window');

interface SessionCardProps {
  session: Session;
  variant?: 'featured' | 'compact' | 'list';
  style?: ViewStyle;
}

export const SessionCard: React.FC<SessionCardProps> = ({
  session,
  variant = 'compact',
  style,
}) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/session/${session.id}` as any);
  };

  const statusBadge = () => {
    if (session.status === 'live') return <Badge label="● LIVE" variant="live" />;
    if (session.status === 'ended') return <Badge label="Replay" variant="replay" />;
    if (session.weeklyChallenge) return <Badge label="🔥 Challenge" variant="challenge" />;
    return <Badge label={formatSessionTime(session.scheduledAt)} variant="scheduled" />;
  };

  if (variant === 'featured') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.92}
        style={[
          {
            width: width - Spacing.md * 2,
            height: 260,
            borderRadius: Radius.xl,
            overflow: 'hidden',
            ...Shadow.md,
          },
          style,
        ]}
      >
        <Image
          source={{ uri: session.coverImage }}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          transition={400}
        />
        <LinearGradient
          colors={['transparent', 'rgba(13,11,8,0.75)', '#0d0b08']}
          locations={[0, 0.5, 1]}
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '65%',
            padding: Spacing.md,
            justifyContent: 'flex-end',
          }}
        >
          <View style={{ flexDirection: 'row', gap: 6, marginBottom: 8, flexWrap: 'wrap' }}>
            {statusBadge()}
            <Badge label={`${session.cultureFlag} ${session.cultureName}`} variant="tag" />
          </View>
          <Text
            style={[
              Typography.heading.xl,
              { color: Colors.text, marginBottom: 6 },
            ]}
            numberOfLines={2}
          >
            {session.title}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <Avatar
              uri={session.host.avatar}
              name={session.host.name}
              size={28}
              isVerified={session.host.isVerified}
            />
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
              {session.host.name}
            </Text>
            <Text style={[Typography.body.sm, { color: Colors.muted, marginLeft: 'auto' }]}>
              {formatParticipants(session.currentParticipants, session.maxParticipants)}
            </Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'list') {
    return (
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.85}
        style={[
          {
            flexDirection: 'row',
            backgroundColor: Colors.card,
            borderRadius: Radius.lg,
            overflow: 'hidden',
            gap: 12,
            padding: 12,
            ...Shadow.sm,
          },
          style,
        ]}
      >
        <Image
          source={{ uri: session.coverImage }}
          style={{ width: 90, height: 90, borderRadius: Radius.md }}
          contentFit="cover"
          transition={300}
        />
        <View style={{ flex: 1, justifyContent: 'space-between' }}>
          <View>
            <View style={{ flexDirection: 'row', gap: 6, marginBottom: 4 }}>
              {statusBadge()}
            </View>
            <Text
              style={[Typography.heading.md, { color: Colors.text }]}
              numberOfLines={2}
            >
              {session.title}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 14 }}>{session.cultureFlag}</Text>
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
              {session.host.name}
            </Text>
            <Text style={[Typography.label.sm, { color: Colors.muted, marginLeft: 'auto' }]}>
              {session.durationMinutes}min
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  // compact card
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.88}
      style={[
        {
          width: 220,
          backgroundColor: Colors.card,
          borderRadius: Radius.lg,
          overflow: 'hidden',
          ...Shadow.sm,
        },
        style,
      ]}
    >
      <View style={{ position: 'relative' }}>
        <Image
          source={{ uri: session.coverImage }}
          style={{ width: '100%', height: 130 }}
          contentFit="cover"
          transition={300}
        />
        <View style={{ position: 'absolute', top: 8, left: 8 }}>
          {statusBadge()}
        </View>
        <View
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(13,11,8,0.7)',
            borderRadius: Radius.full,
            paddingHorizontal: 8,
            paddingVertical: 3,
          }}
        >
          <Text style={[Typography.label.sm, { color: Colors.text }]}>
            {session.cultureFlag}
          </Text>
        </View>
      </View>
      <View style={{ padding: 12, gap: 6 }}>
        <Text
          style={[Typography.heading.sm, { color: Colors.text }]}
          numberOfLines={2}
        >
          {session.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Avatar
            uri={session.host.avatar}
            name={session.host.name}
            size={20}
          />
          <Text
            style={[Typography.body.sm, { color: Colors.textDim, flex: 1 }]}
            numberOfLines={1}
          >
            {session.host.name}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={[Typography.label.sm, { color: Colors.muted }]}>
            {session.skillLevel}
          </Text>
          <Text style={[Typography.label.sm, { color: Colors.muted }]}>
            {session.durationMinutes}min
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};
