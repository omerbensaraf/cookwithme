import React, { useEffect, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Session } from '../../src/types';
import { formatSessionTime, formatDuration } from '../../src/utils/format';

function SessionTimelineItem({
  session,
  role,
  onOpen,
  onUnregister,
}: {
  session: Session;
  role: 'hosting' | 'participating';
  onOpen: () => void;
  onUnregister?: () => void;
}) {
  const statusColor =
    session.status === 'live' ? Colors.chili : session.status === 'scheduled' ? Colors.saffron : Colors.sky;

  return (
    <View style={{ flexDirection: 'row', gap: 12 }}>
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: statusColor, marginTop: 6 }} />
        <View style={{ width: 2, flex: 1, backgroundColor: Colors.border, marginVertical: 6 }} />
      </View>

      <View
        style={{
          flex: 1,
          backgroundColor: Colors.surface,
          borderRadius: Radius.lg,
          padding: 12,
          marginBottom: 12,
          borderWidth: 1,
          borderColor: Colors.border,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
          <Text style={[Typography.label.md, { color: Colors.saffron }]}>{formatSessionTime(session.scheduledAt)}</Text>
          <Text style={[Typography.label.sm, { color: Colors.textDim }]}>{role === 'hosting' ? 'You host' : 'You joined'}</Text>
        </View>

        <Text style={[Typography.heading.md, { color: Colors.text }]}> 
          {session.cultureFlag} {session.title}
        </Text>
        <Text style={[Typography.body.sm, { color: Colors.textDim, marginTop: 2 }]}>
          {session.host.name} · {formatDuration(session.durationMinutes)} · {session.skillLevel}
        </Text>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
          <TouchableOpacity
            onPress={onOpen}
            style={{
              flex: 1,
              height: 34,
              borderRadius: Radius.md,
              borderWidth: 1,
              borderColor: Colors.border,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={[Typography.label.md, { color: Colors.textDim }]}>Open</Text>
          </TouchableOpacity>

          {role === 'participating' && onUnregister ? (
            <TouchableOpacity
              onPress={onUnregister}
              style={{
                flex: 1,
                height: 34,
                borderRadius: Radius.md,
                borderWidth: 1,
                borderColor: Colors.chili,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={[Typography.label.md, { color: Colors.chili }]}>Unregister</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </View>
  );
}

export default function ScheduleScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const {
    currentUser,
    sessions,
    registeredSessionIds,
    pendingRegistrationSyncIds,
    hydrateUserScheduleFromDB,
    syncPendingRegistrations,
    unregisterFromSession,
  } = useAppStore();

  useEffect(() => {
    hydrateUserScheduleFromDB();
    syncPendingRegistrations();
  }, [hydrateUserScheduleFromDB, syncPendingRegistrations]);

  const hostingSessions = useMemo(
    () => sessions.filter((s) => currentUser && s.hostId === currentUser.id),
    [sessions, currentUser]
  );

  const participatingSessions = useMemo(
    () => sessions.filter((s) => registeredSessionIds.has(s.id)),
    [sessions, registeredSessionIds]
  );

  const timelineItems = useMemo(() => {
    const withRole: Array<{ session: Session; role: 'hosting' | 'participating' }> = [];

    for (const session of hostingSessions) withRole.push({ session, role: 'hosting' });
    for (const session of participatingSessions) {
      if (!hostingSessions.some((s) => s.id === session.id)) {
        withRole.push({ session, role: 'participating' });
      }
    }

    return withRole.sort((a, b) => a.session.scheduledAt.getTime() - b.session.scheduledAt.getTime());
  }, [hostingSessions, participatingSessions]);

  const upcomingCount = timelineItems.filter((item) => item.session.status === 'scheduled').length;

  const handleUnregister = async (sessionId: string, sessionTitle: string) => {
    const result = await unregisterFromSession(sessionId);

    if (!result.ok) {
      Alert.alert('Could not update schedule', result.message);
      return;
    }

    Alert.alert('Removed from schedule', `"${sessionTitle}" was removed.\n\n${result.message}`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        <View style={{ paddingTop: insets.top + 8, paddingHorizontal: Spacing.md, marginBottom: Spacing.md }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}
          >
            <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
          </TouchableOpacity>

          <Text style={[Typography.display.lg, { color: Colors.text }]}>My Schedule</Text>
          <Text style={[Typography.body.md, { color: Colors.textDim, marginTop: 4 }]}>Timeline of events you host and events you joined.</Text>
        </View>

        <View style={{ paddingHorizontal: Spacing.md, marginBottom: Spacing.lg }}>
          <View style={{ flexDirection: 'row', backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md }}>
            {[
              { label: 'Upcoming', value: String(upcomingCount) },
              { label: 'Participating', value: String(participatingSessions.length) },
              { label: 'Hosting', value: String(hostingSessions.length) },
            ].map((item, index, arr) => (
              <View
                key={item.label}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: index < arr.length - 1 ? 1 : 0,
                  borderRightColor: Colors.border,
                }}
              >
                <Text style={[Typography.heading.xl, { color: Colors.saffron }]}>{item.value}</Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {pendingRegistrationSyncIds.size > 0 && (
          <View
            style={{
              marginHorizontal: Spacing.md,
              marginBottom: Spacing.md,
              backgroundColor: `${Colors.turmeric}22`,
              borderWidth: 1,
              borderColor: `${Colors.turmeric}66`,
              borderRadius: Radius.lg,
              padding: 12,
            }}
          >
            <Text style={[Typography.heading.sm, { color: Colors.turmeric }]}>Database sync pending</Text>
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>Some schedule updates are saved locally and will sync to the database when backend is available.</Text>
          </View>
        )}

        <View style={{ paddingHorizontal: Spacing.md, marginBottom: 8 }}>
          <Text style={[Typography.heading.xl, { color: Colors.text }]}>Timeline</Text>
        </View>

        <View style={{ paddingHorizontal: Spacing.md }}>
          {timelineItems.length === 0 ? (
            <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: Spacing.md }}>
              <Text style={[Typography.heading.md, { color: Colors.text }]}>No events yet</Text>
              <Text style={[Typography.body.sm, { color: Colors.textDim, marginTop: 4 }]}>Register to a session and it will appear here automatically.</Text>
            </View>
          ) : (
            timelineItems.map((item) => (
              <View key={`${item.role}-${item.session.id}`}>
                <SessionTimelineItem
                  session={item.session}
                  role={item.role}
                  onOpen={() => router.push(`/session/${item.session.id}` as any)}
                  onUnregister={
                    item.role === 'participating'
                      ? () => handleUnregister(item.session.id, item.session.title)
                      : undefined
                  }
                />
              </View>
            ))
          )}
        </View>

        <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
          <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Participating</Text>
          {participatingSessions.length === 0 ? (
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>No joined events yet.</Text>
          ) : (
            participatingSessions.map((session) => (
              <View
                key={`p-${session.id}`}
                style={{ backgroundColor: Colors.surface, borderRadius: Radius.md, padding: 10, marginBottom: 8 }}
              >
                <Text style={[Typography.heading.sm, { color: Colors.text }]}>{session.title}</Text>
                <Text style={[Typography.body.sm, { color: Colors.textDim }]}>{formatSessionTime(session.scheduledAt)}</Text>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                  <TouchableOpacity
                    onPress={() => router.push(`/session/${session.id}` as any)}
                    style={{
                      flex: 1,
                      height: 34,
                      borderRadius: Radius.md,
                      borderWidth: 1,
                      borderColor: Colors.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={[Typography.label.md, { color: Colors.textDim }]}>Open</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleUnregister(session.id, session.title)}
                    style={{
                      flex: 1,
                      height: 34,
                      borderRadius: Radius.md,
                      borderWidth: 1,
                      borderColor: Colors.chili,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={[Typography.label.md, { color: Colors.chili }]}>Unregister</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
          <Text style={[Typography.heading.lg, { color: Colors.text, marginBottom: 8 }]}>Hosting</Text>
          {hostingSessions.length === 0 ? (
            <Text style={[Typography.body.sm, { color: Colors.textDim }]}>You are not hosting any events yet.</Text>
          ) : (
            hostingSessions.map((session) => (
              <TouchableOpacity key={`h-${session.id}`} onPress={() => router.push(`/session/${session.id}` as any)}>
                <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.md, padding: 10, marginBottom: 8 }}>
                  <Text style={[Typography.heading.sm, { color: Colors.text }]}>{session.title}</Text>
                  <Text style={[Typography.body.sm, { color: Colors.textDim }]}>{formatSessionTime(session.scheduledAt)}</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
