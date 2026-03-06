import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Avatar } from '../../src/components/ui/Avatar';
import { MOCK_HOSTS } from '../../src/constants/mockData';

const MOCK_MESSAGES = [
  { id: '1', senderId: 'host', text: 'Hi! Great to connect. I saw you registered for my biryani session!', time: '10:30' },
  { id: '2', senderId: 'me', text: 'Yes! So excited. I\'ve been wanting to learn authentic biryani for years 🙏', time: '10:31' },
  { id: '3', senderId: 'host', text: 'Perfect! Please have your rice soaked for at least 30 minutes before we start. Use aged basmati if possible.', time: '10:32' },
  { id: '4', senderId: 'me', text: 'Got it. Is Pusa 1121 rice good enough?', time: '10:33' },
  { id: '5', senderId: 'host', text: 'That\'s perfect! One of the best varieties. Also, get your whole spices ready — we\'ll toast them live.', time: '10:35' },
  { id: '6', senderId: 'me', text: 'See you in the biryani session! Have your ingredients ready 🍛', time: '10:40' },
];

export default function MessageThreadScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const flatListRef = useRef<FlatList>(null);

  const host = MOCK_HOSTS.find((h) => h.id === userId) || MOCK_HOSTS[2];
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(MOCK_MESSAGES);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        senderId: 'me',
        text: message.trim(),
        time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setMessage('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 8,
          paddingHorizontal: Spacing.md,
          paddingBottom: 12,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          borderBottomWidth: 0.5,
          borderBottomColor: Colors.border,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: Colors.text, fontSize: 22 }}>←</Text>
        </TouchableOpacity>
        <Avatar uri={host.avatar} name={host.name} size={40} isVerified={host.isVerified} />
        <View style={{ flex: 1 }}>
          <Text style={[Typography.heading.md, { color: Colors.text }]}>{host.name}</Text>
          <Text style={[Typography.label.sm, { color: Colors.herb }]}>● Online</Text>
        </View>
        <TouchableOpacity
          onPress={() => router.push(`/profile/${host.id}` as any)}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: Colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 16 }}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        contentContainerStyle={{ padding: Spacing.md, gap: 12 }}
        renderItem={({ item }) => {
          const isMe = item.senderId === 'me';
          return (
            <View
              style={{
                flexDirection: isMe ? 'row-reverse' : 'row',
                alignItems: 'flex-end',
                gap: 8,
              }}
            >
              {!isMe && (
                <Avatar uri={host.avatar} name={host.name} size={30} />
              )}
              <View
                style={{
                  maxWidth: '72%',
                  backgroundColor: isMe ? Colors.saffron : Colors.surface,
                  borderRadius: Radius.lg,
                  borderBottomRightRadius: isMe ? 4 : Radius.lg,
                  borderBottomLeftRadius: isMe ? Radius.lg : 4,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  gap: 4,
                }}
              >
                <Text style={[Typography.body.md, { color: isMe ? '#0d0b08' : Colors.text, lineHeight: 22 }]}>
                  {item.text}
                </Text>
                <Text style={[Typography.label.sm, { color: isMe ? 'rgba(13,11,8,0.6)' : Colors.muted, alignSelf: isMe ? 'flex-start' : 'flex-end' }]}>
                  {item.time}
                </Text>
              </View>
            </View>
          );
        }}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
      />

      {/* Input */}
      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: Spacing.md,
          paddingVertical: 12,
          paddingBottom: insets.bottom + 12,
          gap: 10,
          borderTopWidth: 0.5,
          borderTopColor: Colors.border,
        }}
      >
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message..."
          placeholderTextColor={Colors.muted}
          multiline
          style={[
            Typography.body.md,
            {
              flex: 1,
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              paddingHorizontal: 16,
              paddingVertical: 10,
              color: Colors.text,
              maxHeight: 100,
            },
          ]}
        />
        <TouchableOpacity
          onPress={sendMessage}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: message.trim() ? Colors.saffron : Colors.surface,
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'flex-end',
          }}
        >
          <Text style={{ fontSize: 20 }}>↑</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
