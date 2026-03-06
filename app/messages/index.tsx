import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Avatar } from '../../src/components/ui/Avatar';
import { MOCK_HOSTS } from '../../src/constants/mockData';
import { formatRelativeTime } from '../../src/utils/format';

const MOCK_CONVERSATIONS = [
  {
    id: 'c1',
    user: MOCK_HOSTS[2],
    lastMessage: 'See you in the biryani session! Have your ingredients ready 🍛',
    lastMessageTime: new Date(Date.now() - 20 * 60 * 1000),
    unread: 1,
  },
  {
    id: 'c2',
    user: MOCK_HOSTS[0],
    lastMessage: 'The secret to the broth is the vigorous boil. See you tomorrow!',
    lastMessageTime: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: 0,
  },
  {
    id: 'c3',
    user: MOCK_HOSTS[3],
    lastMessage: 'Great question about the tahini. Use 100% pure sesame paste.',
    lastMessageTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
    unread: 0,
  },
];

export default function MessagesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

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
        <Text style={[Typography.display.lg, { color: Colors.text, flex: 1 }]}>Messages</Text>
        <TouchableOpacity
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: Colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 20 }}>✏️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {MOCK_CONVERSATIONS.map((conv) => (
          <TouchableOpacity
            key={conv.id}
            onPress={() => router.push(`/messages/${conv.user.id}` as any)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingHorizontal: Spacing.md,
              paddingVertical: 14,
              gap: 12,
              borderBottomWidth: 0.5,
              borderBottomColor: Colors.border,
            }}
          >
            <Avatar
              uri={conv.user.avatar}
              name={conv.user.name}
              size={52}
              isVerified={conv.user.isVerified}
            />
            <View style={{ flex: 1, gap: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={[Typography.heading.md, { color: conv.unread > 0 ? Colors.text : Colors.textDim }]}>
                  {conv.user.name}
                </Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                  {formatRelativeTime(conv.lastMessageTime)}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text
                  style={[
                    Typography.body.sm,
                    {
                      color: conv.unread > 0 ? Colors.text : Colors.muted,
                      fontFamily: conv.unread > 0 ? 'DMSans_500Medium' : 'DMSans_400Regular',
                      flex: 1,
                    },
                  ]}
                  numberOfLines={1}
                >
                  {conv.lastMessage}
                </Text>
                {conv.unread > 0 && (
                  <View
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 10,
                      backgroundColor: Colors.saffron,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: 8,
                    }}
                  >
                    <Text style={{ color: '#0d0b08', fontSize: 11, fontWeight: '700' }}>{conv.unread}</Text>
                  </View>
                )}
              </View>
              <Text style={[Typography.label.sm, { color: Colors.muted }]}>
                {conv.user.countryFlag} {conv.user.cuisines[0]}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
