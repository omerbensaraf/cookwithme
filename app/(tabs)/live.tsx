import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { SessionCard } from '../../src/components/session/SessionCard';
import { Badge } from '../../src/components/ui/Badge';

const { width } = Dimensions.get('window');

export default function LiveScreen() {
  const router = useRouter();
  const { sessions, followingIds, currentUser } = useAppStore();
  const [mode, setMode] = useState<'all' | 'following'>('all');
  const allLive = sessions.filter((s) => s.status === 'live');
  const allScheduled = sessions.filter((s) => s.status === 'scheduled');
  const liveSessions = mode === 'following' ? allLive.filter((s) => followingIds.has(s.hostId)) : allLive;
  const scheduled = mode === 'following' ? allScheduled.filter((s) => followingIds.has(s.hostId)) : allScheduled;

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View style={{ paddingHorizontal: Spacing.md, paddingTop: 60, paddingBottom: Spacing.md }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.chili }} />
            <Text style={[Typography.display.lg, { color: Colors.text }]}>Live Sessions</Text>
          </View>
          <Text style={[Typography.body.md, { color: Colors.textDim, marginTop: 4 }]}>
            Join cooking classes happening right now
          </Text>

        </View>

        <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => {
              if (!currentUser || currentUser.role === 'learner' || !currentUser.isDiscoverableCook) {
                router.push('/cook/register' as any);
                return;
              }
              router.push('/session/create' as any);
            }}
            style={{
              height: 44,
              borderRadius: Radius.lg,
              backgroundColor: Colors.saffron,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={[Typography.heading.md, { color: '#0d0b08' }]}> 
              {!currentUser || currentUser.role === 'learner' || !currentUser.isDiscoverableCook
                ? 'Become a Cook to Host'
                : '+ Create Live Session'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => setMode('all')}
            style={{
              flex: 1,
              height: 36,
              borderRadius: Radius.full,
              backgroundColor: mode === 'all' ? Colors.saffron : Colors.surface,
              borderWidth: 1,
              borderColor: mode === 'all' ? Colors.saffron : Colors.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={[Typography.label.lg, { color: mode === 'all' ? '#0d0b08' : Colors.textDim }]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setMode('following')}
            style={{
              flex: 1,
              height: 36,
              borderRadius: Radius.full,
              backgroundColor: mode === 'following' ? Colors.saffron : Colors.surface,
              borderWidth: 1,
              borderColor: mode === 'following' ? Colors.saffron : Colors.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={[Typography.label.lg, { color: mode === 'following' ? '#0d0b08' : Colors.textDim }]}>Following</Text>
          </TouchableOpacity>
        </View>

        {/* LIVE NOW */}
        {liveSessions.length > 0 ? (
          <View style={{ marginBottom: Spacing.xl }}>
            <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
              <Badge label={`● ${liveSessions.length} Live Now`} variant="live" />
            </View>
            {liveSessions.map((session) => (
              <View key={session.id} style={{ paddingHorizontal: Spacing.md, marginBottom: 16 }}>
                <SessionCard session={session} variant="featured" />
              </View>
            ))}
          </View>
        ) : (
          <View
            style={{
              marginHorizontal: Spacing.md,
              marginBottom: Spacing.xl,
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.xl,
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Text style={{ fontSize: 40 }}>📺</Text>
            <Text style={[Typography.heading.xl, { color: Colors.text, textAlign: 'center' }]}>
              No sessions live right now
            </Text>
            <Text style={[Typography.body.md, { color: Colors.textDim, textAlign: 'center' }]}>
              Check back soon or browse upcoming sessions below
            </Text>
          </View>
        )}

        {/* Upcoming */}
        <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <Text style={[Typography.heading.xl, { color: Colors.text }]}>
            📅 Coming Up
          </Text>
        </View>
        {scheduled.map((session) => (
          <View key={session.id} style={{ paddingHorizontal: Spacing.md, marginBottom: 12 }}>
            <SessionCard session={session} variant="list" />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
