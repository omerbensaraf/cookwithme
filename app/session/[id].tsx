import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius, Shadow } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { Button } from '../../src/components/ui/Button';
import { formatSessionTime, formatDuration, formatParticipants } from '../../src/utils/format';

const { width, height } = Dimensions.get('window');

export default function SessionDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    sessions,
    savedSessionIds,
    toggleSaveSession,
    followingIds,
    toggleFollow,
    currentUser,
    registeredSessionIds,
    registerForSession,
  } = useAppStore();

  const session = sessions.find((s) => s.id === id);
  const [tab, setTab] = useState<'overview' | 'ingredients' | 'tools'>('overview');

  if (!session) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[Typography.heading.xl, { color: Colors.textDim }]}>Session not found</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={[Typography.body.md, { color: Colors.saffron, marginTop: 12 }]}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isSaved = savedSessionIds.has(session.id);
  const isRegistered = registeredSessionIds.has(session.id);
  const isFollowing = followingIds.has(session.hostId);
  const fillPct = Math.min((session.currentParticipants / session.maxParticipants) * 100, 100);
  const spotsLeft = session.maxParticipants - session.currentParticipants;

  const handleJoin = async () => {
    if (session.status === 'live') {
      router.push(`/session/live?id=${session.id}` as any);
    } else if (session.status === 'scheduled') {
      if (!currentUser) {
        Alert.alert('Sign In Required', 'Please sign in to register for this session.');
        return;
      }

      if (isRegistered) {
        Alert.alert('Already Registered', 'This session is already in your schedule.', [
          { text: 'View Schedule', onPress: () => router.push('/schedule' as any) },
          { text: 'Close', style: 'cancel' },
        ]);
        return;
      }

      const result = await registerForSession(session.id);
      if (!result.ok) {
        Alert.alert('Registration Failed', result.message);
        return;
      }

      Alert.alert(
        'Session Registered',
        `${result.message}\n\n"${session.title}" is now in your timeline schedule.`,
        [{ text: 'View Schedule', onPress: () => router.push('/schedule' as any) }, { text: 'Done' }]
      );
    } else {
      Alert.alert('Replay', 'This session has ended. Open replay from your library.');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Hero image */}
      <View style={{ height: height * 0.4 }}>
        <Image
          source={{ uri: session.coverImage }}
          style={{ width, height: height * 0.4 }}
          contentFit="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(13,11,8,0.5)', Colors.bg]}
          locations={[0.3, 0.7, 1]}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '70%' }}
        />

        {/* Top bar */}
        <View
          style={{
            position: 'absolute',
            top: insets.top + 8,
            left: 0,
            right: 0,
            flexDirection: 'row',
            paddingHorizontal: Spacing.md,
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(13,11,8,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleSaveSession(session.id)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: 'rgba(13,11,8,0.6)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18 }}>{isSaved ? '🔖' : '🏷️'}</Text>
          </TouchableOpacity>
        </View>

        {/* Status badge */}
        <View style={{ position: 'absolute', bottom: Spacing.md, left: Spacing.md, flexDirection: 'row', gap: 8 }}>
          {session.status === 'live' && <Badge label="● LIVE" variant="live" />}
          {session.status === 'scheduled' && <Badge label={formatSessionTime(session.scheduledAt)} variant="scheduled" />}
          {session.status === 'ended' && <Badge label="Replay Available" variant="replay" />}
          {session.weeklyChallenge && <Badge label="🔥 Weekly Challenge" variant="challenge" />}
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View style={{ paddingHorizontal: Spacing.md, paddingTop: Spacing.md }}>
          {/* Culture tag */}
          <Text style={[Typography.body.md, { color: Colors.saffron, marginBottom: 6 }]}>
            {session.cultureFlag} {session.cultureName}
          </Text>

          {/* Title */}
          <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: Spacing.md }]}>
            {session.title}
          </Text>

          {/* Quick stats */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              marginBottom: Spacing.lg,
              gap: 0,
            }}
          >
            {[
              { label: 'Duration', value: formatDuration(session.durationMinutes), icon: '⏱' },
              { label: 'Level', value: session.skillLevel, icon: '📊' },
              { label: 'Language', value: session.language, icon: '🗣' },
              { label: 'Spots', value: spotsLeft > 0 ? `${spotsLeft} left` : 'Full', icon: '👥' },
            ].map((stat, i, arr) => (
              <View
                key={stat.label}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: i < arr.length - 1 ? 1 : 0,
                  borderRightColor: Colors.border,
                  gap: 2,
                }}
              >
                <Text style={{ fontSize: 18 }}>{stat.icon}</Text>
                <Text style={[Typography.heading.sm, { color: Colors.text }]}>{stat.value}</Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Host card */}
          <TouchableOpacity
            onPress={() => router.push(`/profile/${session.hostId}` as any)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              gap: 12,
              marginBottom: Spacing.lg,
            }}
          >
            <Avatar
              uri={session.host.avatar}
              name={session.host.name}
              size={52}
              isVerified={session.host.isVerified}
            />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>
                {session.host.name}
              </Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                {session.host.countryFlag} {session.host.country} · ★ {session.host.rating}
              </Text>
              <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                {session.host.sessionsHosted} sessions hosted
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => toggleFollow(session.hostId)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: Radius.full,
                backgroundColor: isFollowing ? Colors.surface : Colors.saffron,
                borderWidth: 1,
                borderColor: isFollowing ? Colors.border : Colors.saffron,
              }}
            >
              <Text
                style={[
                  Typography.label.lg,
                  { color: isFollowing ? Colors.textDim : '#0d0b08' },
                ]}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Tabs */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.lg,
              padding: 4,
              marginBottom: Spacing.lg,
            }}
          >
            {(['overview', 'ingredients', 'tools'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setTab(t)}
                style={{
                  flex: 1,
                  height: 38,
                  borderRadius: Radius.md,
                  backgroundColor: tab === t ? Colors.saffron : 'transparent',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={[
                    Typography.label.lg,
                    { color: tab === t ? '#0d0b08' : Colors.textDim, textTransform: 'capitalize' },
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Tab content */}
          {tab === 'overview' && (
            <View style={{ gap: 16 }}>
              <Text style={[Typography.body.lg, { color: Colors.textDim, lineHeight: 26 }]}>
                {session.description}
              </Text>
              {/* Cuisine tags */}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {session.cuisineTags.map((tag) => (
                  <Badge key={tag} label={tag} variant="tag" />
                ))}
              </View>

              {/* Participant progress */}
              <View
                style={{
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.lg,
                  padding: 14,
                  gap: 8,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={[Typography.heading.sm, { color: Colors.text }]}>
                    {formatParticipants(session.currentParticipants, session.maxParticipants)}
                  </Text>
                  <Text style={[Typography.label.md, { color: fillPct >= 80 ? Colors.chili : Colors.textDim }]}>
                    {fillPct >= 100 ? 'FULL' : fillPct >= 80 ? 'Almost full' : `${Math.round(fillPct)}% full`}
                  </Text>
                </View>
                <View style={{ height: 6, backgroundColor: Colors.border, borderRadius: 3, overflow: 'hidden' }}>
                  <View
                    style={{
                      height: '100%',
                      width: `${fillPct}%`,
                      backgroundColor: fillPct >= 80 ? Colors.chili : Colors.saffron,
                      borderRadius: 3,
                    }}
                  />
                </View>
              </View>
            </View>
          )}

          {tab === 'ingredients' && (
            <View style={{ gap: 10 }}>
              <Text style={[Typography.body.md, { color: Colors.textDim, marginBottom: 4 }]}>
                Make sure you have everything ready before the session starts.
              </Text>
              {session.ingredients.map((ing, i) => (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.md,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 4,
                      backgroundColor: Colors.saffron,
                      flexShrink: 0,
                    }}
                  />
                  <Text style={[Typography.body.md, { color: Colors.text, flex: 1 }]}>{ing.name}</Text>
                  <Text style={[Typography.heading.sm, { color: Colors.turmeric }]}>
                    {ing.amount} {ing.unit}
                  </Text>
                </View>
              ))}
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 48,
                  borderRadius: Radius.lg,
                  borderWidth: 1,
                  borderColor: Colors.herb,
                  marginTop: 8,
                }}
              >
                <Text style={{ fontSize: 18 }}>🛒</Text>
                <Text style={[Typography.heading.md, { color: Colors.herb }]}>
                  Generate Shopping List
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {tab === 'tools' && (
            <View style={{ gap: 10 }}>
              {session.kitchenTools.map((tool, i) => (
                <View
                  key={i}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.md,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    gap: 12,
                  }}
                >
                  <Text style={{ fontSize: 20 }}>🍳</Text>
                  <Text style={[Typography.body.md, { color: Colors.text }]}>{tool}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom CTA */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: Spacing.md,
          paddingBottom: insets.bottom + Spacing.md,
          backgroundColor: Colors.bg,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
          gap: 10,
        }}
      >
        {session.status === 'scheduled' && (
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 6 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                height: 44,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: Colors.border,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 6,
              }}
            >
              <Text style={{ fontSize: 16 }}>📅</Text>
              <Text style={[Typography.heading.md, { color: Colors.textDim }]}>Add to Calendar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleSaveSession(session.id)}
              style={{
                flex: 1,
                height: 44,
                borderRadius: Radius.lg,
                borderWidth: 1,
                borderColor: isSaved ? Colors.saffron : Colors.border,
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: 6,
              }}
            >
              <Text style={{ fontSize: 16 }}>{isSaved ? '🔖' : '🏷️'}</Text>
              <Text style={[Typography.heading.md, { color: isSaved ? Colors.saffron : Colors.textDim }]}>
                {isSaved ? 'Saved' : 'Save'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
        <Button
          label={
            session.status === 'live'
              ? '🔴 Join Live Session'
              : session.status === 'ended'
              ? '▶️ Watch Replay'
              : isRegistered
              ? '✅ Registered · View In Schedule'
              : spotsLeft === 0
              ? 'Session Full'
              : 'Register for Session'
          }
          onPress={handleJoin}
          size="lg"
          disabled={spotsLeft === 0 && session.status === 'scheduled' && !isRegistered}
        />
      </View>
    </View>
  );
}
