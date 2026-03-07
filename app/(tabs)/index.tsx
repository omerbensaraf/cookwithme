import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { SessionCard } from '../../src/components/session/SessionCard';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { TRENDING_DISHES, WEEKLY_CHALLENGE, COUNTRIES, MOCK_HOSTS } from '../../src/constants/mockData';
import { formatCount } from '../../src/utils/format';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { sessions, currentUser, notifications, followingIds } = useAppStore();
  const [feedMode, setFeedMode] = useState<'all' | 'following'>('all');
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const discoverableCooks = useMemo(() => {
    const map = new Map<string, typeof MOCK_HOSTS[number] | any>();
    for (const host of MOCK_HOSTS) map.set(host.id, host);
    for (const session of sessions) map.set(session.host.id, session.host);
    if (currentUser && currentUser.isDiscoverableCook && currentUser.role !== 'learner') {
      map.set(currentUser.id, currentUser);
    }
    return Array.from(map.values());
  }, [sessions, currentUser]);

  const baseLiveSessions = sessions.filter((s) => s.status === 'live');
  const baseUpcomingSessions = sessions.filter((s) => s.status === 'scheduled');
  const liveSessions =
    feedMode === 'following'
      ? baseLiveSessions.filter((s) => followingIds.has(s.hostId))
      : baseLiveSessions;
  const upcomingSessions =
    feedMode === 'following'
      ? baseUpcomingSessions.filter((s) => followingIds.has(s.hostId))
      : baseUpcomingSessions;
  const featuredSessions = sessions.filter((s) => s.isFeatured);
  const replaySessions = sessions.filter((s) => s.status === 'ended');

  const cooksForDiscover =
    feedMode === 'following'
      ? discoverableCooks.filter((cook) => followingIds.has(cook.id))
      : discoverableCooks;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: Spacing.md,
            paddingTop: 60,
            paddingBottom: Spacing.md,
            gap: 12,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text style={[Typography.body.md, { color: Colors.textDim }]}>
              Good afternoon 👋
            </Text>
            <Text style={[Typography.display.lg, { color: Colors.text }]}>
              What's cooking?
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/messages/index' as any)}
            style={{
              width: 42,
              height: 42,
              borderRadius: 21,
              backgroundColor: Colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 20 }}>💬</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/profile' as any)}
            style={{ position: 'relative' }}
          >
            <Avatar
              uri={currentUser?.avatar}
              name={currentUser?.name || 'You'}
              size={42}
            />
            {unreadCount > 0 && (
              <View
                style={{
                  position: 'absolute',
                  top: -2,
                  right: -2,
                  width: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: Colors.chili,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 1.5,
                  borderColor: Colors.bg,
                }}
              >
                <Text style={{ color: '#fff', fontSize: 9, fontWeight: '700' }}>{unreadCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => setFeedMode('all')}
            style={{
              flex: 1,
              height: 38,
              borderRadius: Radius.full,
              backgroundColor: feedMode === 'all' ? Colors.saffron : Colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: feedMode === 'all' ? Colors.saffron : Colors.border,
            }}
          >
            <Text style={[Typography.label.lg, { color: feedMode === 'all' ? '#0d0b08' : Colors.textDim }]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFeedMode('following')}
            style={{
              flex: 1,
              height: 38,
              borderRadius: Radius.full,
              backgroundColor: feedMode === 'following' ? Colors.saffron : Colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1,
              borderColor: feedMode === 'following' ? Colors.saffron : Colors.border,
            }}
          >
            <Text style={[Typography.label.lg, { color: feedMode === 'following' ? '#0d0b08' : Colors.textDim }]}>Following</Text>
          </TouchableOpacity>
        </View>

        {/* Weekly Challenge Banner */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push('/challenge' as any)}
          style={{ marginHorizontal: Spacing.md, marginBottom: Spacing.lg, borderRadius: Radius.xl, overflow: 'hidden' }}
        >
          <LinearGradient
            colors={[Colors.chili, Colors.turmeric]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ padding: Spacing.md, flexDirection: 'row', alignItems: 'center', gap: 12 }}
          >
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <Text style={[Typography.label.md, { color: 'rgba(255,255,255,0.8)', letterSpacing: 0.5 }]}>
                  🔥 COOK THE WORLD CHALLENGE · WEEK {WEEKLY_CHALLENGE.week}
                </Text>
              </View>
              <Text style={[Typography.heading.xl, { color: '#fff', marginBottom: 2 }]}>
                {WEEKLY_CHALLENGE.flag} {WEEKLY_CHALLENGE.dish}
              </Text>
              <Text style={[Typography.body.sm, { color: 'rgba(255,255,255,0.8)' }]}>
                {formatCount(WEEKLY_CHALLENGE.participants)} cooks participating
              </Text>
              <Text style={[Typography.label.sm, { color: 'rgba(255,255,255,0.8)', marginTop: 4 }]}>Tap to enter challenge</Text>
            </View>
            <View
              style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: 'rgba(255,255,255,0.2)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 28 }}>{WEEKLY_CHALLENGE.flag}</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* LIVE NOW Section */}
        {liveSessions.length > 0 && (
          <View style={{ marginBottom: Spacing.xl }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingHorizontal: Spacing.md,
                marginBottom: Spacing.md,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 6,
                  flex: 1,
                }}
              >
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: Colors.chili,
                  }}
                />
                <Text style={[Typography.heading.xl, { color: Colors.text }]}>Live Now</Text>
              </View>
              <TouchableOpacity onPress={() => router.push('/(tabs)/live')}>
                <Text style={[Typography.label.lg, { color: Colors.saffron }]}>See all</Text>
              </TouchableOpacity>
            </View>
            {liveSessions.map((session) => (
              <View key={session.id} style={{ paddingHorizontal: Spacing.md, marginBottom: 12 }}>
                <SessionCard session={session} variant="featured" />
              </View>
            ))}
          </View>
        )}

        {/* Trending Dishes */}
        <View style={{ marginBottom: Spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[Typography.heading.xl, { color: Colors.text, flex: 1 }]}>
              🔥 Trending This Week
            </Text>
          </View>
          <FlatList
            data={TRENDING_DISHES}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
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
                  }}
                >
                  {item.image ? (
                    <Image
                      source={{ uri: item.image }}
                      style={{ width: 72, height: 72 }}
                      contentFit="cover"
                      transition={300}
                    />
                  ) : (
                    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontSize: 30 }}>{item.country}</Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[Typography.label.md, { color: Colors.text, textAlign: 'center' }]}
                  numberOfLines={2}
                >
                  {item.name}
                </Text>
                <Badge label={item.trend} variant="challenge" />
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.name}
          />
        </View>

        {/* Upcoming Sessions */}
        <View style={{ marginBottom: Spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[Typography.heading.xl, { color: Colors.text, flex: 1 }]}>
              📅 Upcoming Sessions
            </Text>
            <TouchableOpacity>
              <Text style={[Typography.label.lg, { color: Colors.saffron }]}>See all</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={upcomingSessions}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 12 }}
            renderItem={({ item }) => (
              <SessionCard session={item} variant="compact" />
            )}
            keyExtractor={(item) => item.id}
          />
        </View>

        {/* Discover Cooks */}
        <View style={{ marginBottom: Spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[Typography.heading.xl, { color: Colors.text, flex: 1 }]}>
              🧑‍🍳 Discover Cooks
            </Text>
          </View>
          <FlatList
            data={cooksForDiscover}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: Spacing.md, gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => router.push(`/profile/${item.id}` as any)}
                style={{
                  width: 140,
                  backgroundColor: Colors.card,
                  borderRadius: Radius.lg,
                  padding: 14,
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <Avatar
                  uri={item.avatar}
                  name={item.name}
                  size={56}
                  isVerified={item.isVerified}
                />
                <View style={{ alignItems: 'center', gap: 2 }}>
                  <Text
                    style={[Typography.heading.sm, { color: Colors.text }]}
                    numberOfLines={1}
                  >
                    {item.name}
                  </Text>
                  <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                    {item.countryFlag} {item.country}
                  </Text>
                  <Text style={[Typography.label.sm, { color: Colors.saffron }]}>
                    ★ {item.rating}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
            keyExtractor={(item) => item.id}
          />

          {currentUser && !currentUser.isDiscoverableCook && (
            <TouchableOpacity
              onPress={() => router.push('/cook/register' as any)}
              style={{
                marginHorizontal: Spacing.md,
                marginTop: Spacing.md,
                backgroundColor: Colors.surface,
                borderWidth: 1,
                borderColor: Colors.border,
                borderRadius: Radius.lg,
                padding: Spacing.md,
              }}
            >
              <Text style={[Typography.heading.md, { color: Colors.text }]}>Want to be discovered as a cook?</Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim, marginTop: 2 }]}>Create your cook profile with tags, cuisines, and showcase recipes.</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Explore Countries */}
        <View style={{ marginBottom: Spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[Typography.heading.xl, { color: Colors.text, flex: 1 }]}>
              🗺️ Explore Cuisines
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              paddingHorizontal: Spacing.md,
              gap: 10,
            }}
          >
            {COUNTRIES.map((country) => (
              <TouchableOpacity
                key={country.code}
                onPress={() => router.push(`/cuisine/${country.code}` as any)}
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
                <Text style={{ fontSize: 16 }}>{country.flag}</Text>
                <Text style={[Typography.label.lg, { color: Colors.text }]}>
                  {country.cuisine}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Replay Library */}
        <View style={{ marginBottom: Spacing.xl }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              marginBottom: Spacing.md,
            }}
          >
            <Text style={[Typography.heading.xl, { color: Colors.text, flex: 1 }]}>
              ▶️ Watch Replays
            </Text>
          </View>
          {replaySessions.map((session) => (
            <View key={session.id} style={{ paddingHorizontal: Spacing.md, marginBottom: 10 }}>
              <SessionCard session={session} variant="list" />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
