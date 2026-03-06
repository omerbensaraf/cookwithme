import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Dimensions,
} from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { SessionCard } from '../../src/components/session/SessionCard';
import { Badge } from '../../src/components/ui/Badge';

const { width } = Dimensions.get('window');

export default function LiveScreen() {
  const { sessions } = useAppStore();
  const liveSessions = sessions.filter((s) => s.status === 'live');
  const scheduled = sessions.filter((s) => s.status === 'scheduled');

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
