import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { SessionCard } from '../../src/components/session/SessionCard';
import { MOCK_HOSTS } from '../../src/constants/mockData';
import { formatCount } from '../../src/utils/format';

const { width } = Dimensions.get('window');

export default function PublicProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { sessions, followingIds, toggleFollow, currentUser } = useAppStore();

  const dynamicCooksMap = new Map<string, any>();
  MOCK_HOSTS.forEach((host) => dynamicCooksMap.set(host.id, host));
  sessions.forEach((session) => dynamicCooksMap.set(session.host.id, session.host));
  if (currentUser && currentUser.isDiscoverableCook && currentUser.role !== 'learner') {
    dynamicCooksMap.set(currentUser.id, currentUser);
  }

  const user = Array.from(dynamicCooksMap.values()).find((h) => h.id === id);
  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[Typography.heading.xl, { color: Colors.textDim }]}>User not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[Typography.body.md, { color: Colors.saffron, marginTop: 12 }]}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isFollowing = followingIds.has(user.id);
  const userSessions = sessions.filter((s) => s.hostId === user.id);

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.turmeric + '35', Colors.saffron + '15', 'transparent']}
          style={{ paddingTop: insets.top + 8 }}
        >
          {/* Back button */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(13,11,8,0.5)',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>

          {/* Profile info */}
          <View style={{ paddingHorizontal: Spacing.md, paddingBottom: Spacing.lg }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.md, marginBottom: Spacing.md }}>
              <Avatar
                uri={user.avatar}
                name={user.name}
                size={90}
                isVerified={user.isVerified}
              />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Text style={[Typography.display.lg, { color: Colors.text }]}>{user.name}</Text>
                  {user.isVerified && (
                    <View
                      style={{
                        backgroundColor: Colors.saffron + '22',
                        borderRadius: Radius.full,
                        paddingHorizontal: 8,
                        paddingVertical: 3,
                      }}
                    >
                      <Text style={[Typography.label.sm, { color: Colors.saffron }]}>✓ Verified</Text>
                    </View>
                  )}
                </View>
                <Text style={[Typography.body.md, { color: Colors.textDim }]}>@{user.username}</Text>
                <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                  {user.countryFlag} {user.country} · {user.cookingLevel}
                </Text>
              </View>
            </View>

            {user.bio && (
              <Text style={[Typography.body.md, { color: Colors.textDim, lineHeight: 24, marginBottom: Spacing.md }]}>
                {user.bio}
              </Text>
            )}

            {/* Cuisines */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: Spacing.md }}>
              {(user.presentedCuisines || user.cuisines).map((c: string) => (
                <Badge key={c} label={c} variant="tag" />
              ))}
            </View>

            {user.cookTags && user.cookTags.length > 0 && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: Spacing.md }}>
                {user.cookTags.map((tag: string) => (
                  <Badge key={tag} label={tag} variant="challenge" />
                ))}
              </View>
            )}

            {/* Badges */}
            {user.badges.length > 0 && (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: Spacing.md }}>
                {user.badges.map((b: string) => (
                  <Badge key={b} label={b} variant="verified" />
                ))}
              </View>
            )}

            {/* Stats */}
            <View
              style={{
                flexDirection: 'row',
                backgroundColor: 'rgba(26,23,20,0.8)',
                borderRadius: Radius.xl,
                padding: Spacing.md,
                marginBottom: Spacing.md,
              }}
            >
              {[
                { label: 'Followers', value: formatCount(user.followers) },
                { label: 'Sessions', value: user.sessionsHosted.toString() },
                { label: 'Rating', value: `★ ${user.rating}` },
                { label: 'Languages', value: user.languages.length.toString() },
              ].map((stat, i, arr) => (
                <View
                  key={stat.label}
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    borderRightWidth: i < arr.length - 1 ? 1 : 0,
                    borderRightColor: Colors.border,
                  }}
                >
                  <Text style={[Typography.heading.xl, { color: Colors.saffron }]}>{stat.value}</Text>
                  <Text style={[Typography.label.sm, { color: Colors.muted }]}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {/* Action buttons */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity
                onPress={() => toggleFollow(user.id)}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: Radius.lg,
                  backgroundColor: isFollowing ? Colors.surface : Colors.saffron,
                  borderWidth: 1,
                  borderColor: isFollowing ? Colors.border : Colors.saffron,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={[
                    Typography.heading.md,
                    { color: isFollowing ? Colors.textDim : '#0d0b08' },
                  ]}
                >
                  {isFollowing ? '✓ Following' : '+ Follow'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => router.push(`/messages/${user.id}` as any)}
                style={{
                  flex: 1,
                  height: 48,
                  borderRadius: Radius.lg,
                  backgroundColor: Colors.surface,
                  borderWidth: 1,
                  borderColor: Colors.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                  gap: 6,
                }}
              >
                <Text style={{ fontSize: 18 }}>💬</Text>
                <Text style={[Typography.heading.md, { color: Colors.text }]}>Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* Sessions */}
        {userSessions.length > 0 && (
          <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
            <Text style={[Typography.heading.xl, { color: Colors.text, marginBottom: Spacing.md }]}>
              Sessions
            </Text>
            {userSessions.map((session) => (
              <View key={session.id} style={{ marginBottom: 12 }}>
                <SessionCard session={session} variant="list" />
              </View>
            ))}
          </View>
        )}

        {user.spotlightRecipeNames && user.spotlightRecipeNames.length > 0 && (
          <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
            <Text style={[Typography.heading.xl, { color: Colors.text, marginBottom: 12 }]}>Featured Recipes</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {user.spotlightRecipeNames.map((recipe: string) => (
                <Badge key={recipe} label={recipe} variant="tag" />
              ))}
            </View>
          </View>
        )}

        {user.spotlightSessionTopics && user.spotlightSessionTopics.length > 0 && (
          <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
            <Text style={[Typography.heading.xl, { color: Colors.text, marginBottom: 12 }]}>Session Topics</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {user.spotlightSessionTopics.map((topic: string) => (
                <Badge key={topic} label={topic} variant="scheduled" />
              ))}
            </View>
          </View>
        )}

        {/* Languages */}
        <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
          <Text style={[Typography.heading.xl, { color: Colors.text, marginBottom: 12 }]}>
            Teaches in
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {user.languages.map((lang: string) => (
              <View
                key={lang}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.full,
                  paddingHorizontal: 14,
                  paddingVertical: 8,
                  borderWidth: 1,
                  borderColor: Colors.border,
                }}
              >
                <Text style={{ fontSize: 14 }}>🗣</Text>
                <Text style={[Typography.label.lg, { color: Colors.text }]}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
