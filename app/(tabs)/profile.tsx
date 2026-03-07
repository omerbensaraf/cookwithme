import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { SessionCard } from '../../src/components/session/SessionCard';
import { formatCount } from '../../src/utils/format';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const router = useRouter();
  const { currentUser, sessions, notifications, followingIds, registeredSessionIds, signOut } = useAppStore();
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleSignOut = () => {
    signOut();
    router.replace('/(auth)/sign-in');
  };

  if (!currentUser) return null;

  const myHostedSessions = sessions.filter(
    (s) => s.hostId === currentUser.id || currentUser.id === 'current-user'
  ).slice(0, 2);

  const upcomingRegisteredCount = sessions.filter(
    (s) => registeredSessionIds.has(s.id) && s.status === 'scheduled'
  ).length;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.turmeric + '30', Colors.saffron + '10', 'transparent']}
          style={{ paddingTop: 60, paddingHorizontal: Spacing.md, paddingBottom: Spacing.lg }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginBottom: Spacing.lg }}>
            <TouchableOpacity
              onPress={() => router.push('/notifications' as any)}
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: Colors.surface,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 20 }}>🔔</Text>
              {unreadCount > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    width: 14,
                    height: 14,
                    borderRadius: 7,
                    backgroundColor: Colors.chili,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ color: '#fff', fontSize: 8, fontWeight: '700' }}>{unreadCount}</Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: Colors.surface,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 20 }}>⚙️</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleSignOut}
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
                backgroundColor: Colors.surface,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 20 }}>🚪</Text>
            </TouchableOpacity>
          </View>

          {/* User info */}
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.md, marginBottom: Spacing.lg }}>
            <Avatar
              uri={currentUser.avatar}
              name={currentUser.name}
              size={84}
              isVerified={currentUser.isVerified}
            />
            <View style={{ flex: 1 }}>
              <Text style={[Typography.display.lg, { color: Colors.text }]}>
                {currentUser.name}
              </Text>
              <Text style={[Typography.body.md, { color: Colors.textDim }]}>
                @{currentUser.username}
              </Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                {currentUser.countryFlag} {currentUser.country} · {currentUser.cookingLevel}
              </Text>
            </View>
          </View>

          {currentUser.bio && (
            <Text style={[Typography.body.md, { color: Colors.textDim, marginBottom: Spacing.md }]}>
              {currentUser.bio}
            </Text>
          )}

          {/* Stats row */}
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              gap: 0,
              marginBottom: Spacing.md,
            }}
          >
            {[
              { label: 'Followers', value: formatCount(currentUser.followers) },
              { label: 'Following', value: formatCount(followingIds.size) },
              { label: 'Sessions', value: currentUser.sessionsHosted.toString() },
              { label: 'Rating', value: currentUser.rating > 0 ? `★ ${currentUser.rating}` : '—' },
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
                <Text style={[Typography.heading.xl, { color: Colors.saffron }]}>
                  {stat.value}
                </Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>

          {/* Edit profile + host button */}
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity
              style={{
                flex: 1,
                height: 44,
                borderRadius: Radius.lg,
                borderWidth: 1.5,
                borderColor: Colors.saffron,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[Typography.heading.md, { color: Colors.saffron }]}>
                Edit Profile
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                currentUser.role === 'learner' || !currentUser.isDiscoverableCook
                  ? router.push('/cook/register' as any)
                  : router.push('/session/create' as any)
              }
              style={{
                flex: 1,
                height: 44,
                borderRadius: Radius.lg,
                backgroundColor: Colors.saffron,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[Typography.heading.md, { color: '#0d0b08' }]}> 
                {currentUser.role === 'learner' || !currentUser.isDiscoverableCook ? 'Become a Cook' : '+ Host Session'}
              </Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Cuisines / Badges */}
        {currentUser.badges.length > 0 && (
          <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.lg }}>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {currentUser.badges.map((badge) => (
                <Badge key={badge} label={badge} variant="verified" />
              ))}
            </View>
          </View>
        )}

        {/* Languages & Cuisines */}
        <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.xl }}>
          <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 12 }]}>
            Languages
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {currentUser.languages.map((lang) => (
              <View
                key={lang}
                style={{
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.full,
                  paddingHorizontal: 14,
                  paddingVertical: 7,
                  borderWidth: 1,
                  borderColor: Colors.border,
                }}
              >
                <Text style={[Typography.label.lg, { color: Colors.text }]}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Notifications */}
        <TouchableOpacity
          onPress={() => router.push('/schedule' as any)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: Spacing.md,
            marginBottom: Spacing.md,
            backgroundColor: Colors.surface,
            borderRadius: Radius.xl,
            padding: Spacing.md,
            gap: 12,
          }}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: Colors.herb + '22',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 22 }}>🗓️</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>My Schedule</Text>
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
              {upcomingRegisteredCount} upcoming registered event{upcomingRegisteredCount === 1 ? '' : 's'}
            </Text>
          </View>
          <Text style={{ color: Colors.muted }}>›</Text>
        </TouchableOpacity>

        {/* Notifications */}
        <TouchableOpacity
          onPress={() => router.push('/notifications' as any)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: Spacing.md,
            marginBottom: Spacing.md,
            backgroundColor: Colors.surface,
            borderRadius: Radius.xl,
            padding: Spacing.md,
            gap: 12,
          }}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: Colors.saffron + '22',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 22 }}>🔔</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[Typography.heading.md, { color: Colors.text }]}>Notifications</Text>
            {unreadCount > 0 && (
              <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                {unreadCount} unread notification{unreadCount > 1 ? 's' : ''}
              </Text>
            )}
          </View>
          {unreadCount > 0 && (
            <View
              style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: Colors.chili,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{unreadCount}</Text>
            </View>
          )}
          <Text style={{ color: Colors.muted }}>›</Text>
        </TouchableOpacity>

        {/* Messages shortcut */}
        <TouchableOpacity
          onPress={() => router.push('/messages/index' as any)}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: Spacing.md,
            marginBottom: Spacing.xl,
            backgroundColor: Colors.surface,
            borderRadius: Radius.xl,
            padding: Spacing.md,
            gap: 12,
          }}
        >
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: Colors.sky + '22',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 22 }}>💬</Text>
          </View>
          <Text style={[Typography.heading.md, { color: Colors.text, flex: 1 }]}>Messages</Text>
          <Text style={{ color: Colors.muted }}>›</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
