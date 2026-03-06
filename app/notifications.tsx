import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius } from '../src/constants/theme';
import { useAppStore } from '../src/store';
import { Avatar } from '../src/components/ui/Avatar';
import { formatRelativeTime } from '../src/utils/format';

export default function NotificationsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { notifications, markNotificationRead } = useAppStore();

  const unread = notifications.filter((n) => !n.isRead);
  const read = notifications.filter((n) => n.isRead);

  const NOTIFICATION_ICONS: Record<string, string> = {
    session_starting: '🔴',
    new_follower: '👤',
    message: '💬',
    session_reminder: '⏰',
    challenge: '🏆',
  };

  const handlePress = (notifId: string, actionUrl?: string) => {
    markNotificationRead(notifId);
    if (actionUrl) {
      router.push(actionUrl as any);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: Spacing.md,
          paddingBottom: Spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: Colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
        </TouchableOpacity>
        <Text style={[Typography.display.lg, { color: Colors.text, flex: 1 }]}>
          Notifications
        </Text>
        {unread.length > 0 && (
          <View
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: Radius.full,
              backgroundColor: Colors.chili + '22',
            }}
          >
            <Text style={[Typography.label.md, { color: Colors.chili }]}>
              {unread.length} new
            </Text>
          </View>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 60 }}
      >
        {unread.length > 0 && (
          <>
            <View style={{ paddingHorizontal: Spacing.md, marginBottom: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.saffron }]}>New</Text>
            </View>
            {unread.map((notif) => (
              <TouchableOpacity
                key={notif.id}
                onPress={() => handlePress(notif.id, notif.actionUrl)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  paddingHorizontal: Spacing.md,
                  paddingVertical: 14,
                  backgroundColor: Colors.surface + '80',
                  gap: 12,
                  borderLeftWidth: 3,
                  borderLeftColor: Colors.saffron,
                  marginBottom: 2,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    backgroundColor: Colors.saffron + '20',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {notif.avatarUrl ? (
                    <Avatar uri={notif.avatarUrl} name="" size={44} />
                  ) : (
                    <Text style={{ fontSize: 22 }}>
                      {NOTIFICATION_ICONS[notif.type] || '🔔'}
                    </Text>
                  )}
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[Typography.heading.sm, { color: Colors.text }]}>
                    {notif.title}
                  </Text>
                  <Text style={[Typography.body.sm, { color: Colors.textDim, lineHeight: 20 }]}>
                    {notif.body}
                  </Text>
                  <Text style={[Typography.label.sm, { color: Colors.muted, marginTop: 2 }]}>
                    {formatRelativeTime(notif.createdAt)}
                  </Text>
                </View>
                <View
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: Colors.saffron,
                    marginTop: 6,
                  }}
                />
              </TouchableOpacity>
            ))}
          </>
        )}

        {read.length > 0 && (
          <>
            <View style={{ paddingHorizontal: Spacing.md, marginTop: 16, marginBottom: 8 }}>
              <Text style={[Typography.heading.md, { color: Colors.muted }]}>Earlier</Text>
            </View>
            {read.map((notif) => (
              <TouchableOpacity
                key={notif.id}
                onPress={() => handlePress(notif.id, notif.actionUrl)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'flex-start',
                  paddingHorizontal: Spacing.md,
                  paddingVertical: 14,
                  gap: 12,
                  marginBottom: 2,
                }}
              >
                <View
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    backgroundColor: Colors.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {notif.avatarUrl ? (
                    <Avatar uri={notif.avatarUrl} name="" size={44} />
                  ) : (
                    <Text style={{ fontSize: 22 }}>
                      {NOTIFICATION_ICONS[notif.type] || '🔔'}
                    </Text>
                  )}
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[Typography.heading.sm, { color: Colors.textDim }]}>
                    {notif.title}
                  </Text>
                  <Text style={[Typography.body.sm, { color: Colors.muted, lineHeight: 20 }]}>
                    {notif.body}
                  </Text>
                  <Text style={[Typography.label.sm, { color: Colors.muted + '80', marginTop: 2 }]}>
                    {formatRelativeTime(notif.createdAt)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </>
        )}

        {notifications.length === 0 && (
          <View style={{ alignItems: 'center', paddingTop: 80, gap: 12 }}>
            <Text style={{ fontSize: 48 }}>🔔</Text>
            <Text style={[Typography.heading.xl, { color: Colors.textDim }]}>All caught up!</Text>
            <Text style={[Typography.body.md, { color: Colors.muted, textAlign: 'center' }]}>
              No new notifications
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
