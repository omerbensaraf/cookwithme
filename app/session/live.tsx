import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { Avatar } from '../../src/components/ui/Avatar';
import { Badge } from '../../src/components/ui/Badge';
import { formatCount } from '../../src/utils/format';

const { width, height } = Dimensions.get('window');

const MOCK_CHAT = [
  { id: '1', user: 'Maria K.', flag: '🇧🇷', msg: 'This looks amazing! 😍', time: '12:01' },
  { id: '2', user: 'Kenji T.', flag: '🇯🇵', msg: 'What brand of rice do you use?', time: '12:02' },
  { id: '3', user: 'Priya', flag: '🇮🇳', msg: '❤️ Love the saffron color!', time: '12:03' },
  { id: '4', user: 'Carlos', flag: '🇲🇽', msg: 'My mom makes something similar!', time: '12:04' },
  { id: '5', user: 'Yuki', flag: '🇯🇵', msg: 'Can I substitute with jasmine rice?', time: '12:05' },
  { id: '6', user: 'Sophie', flag: '🇫🇷', msg: 'The aroma must be incredible 🌶️', time: '12:06' },
];

const REACTIONS = ['❤️', '🔥', '😍', '👏', '🤤', '⭐'];

export default function LiveSessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { sessions } = useAppStore();
  const session = sessions.find((s) => s.id === id) || sessions.find((s) => s.status === 'live');

  const [chatVisible, setChatVisible] = useState(true);
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState(MOCK_CHAT);
  const [isMuted, setIsMuted] = useState(false);
  const [viewerCount, setViewerCount] = useState(session?.currentParticipants || 28);
  const [floatingReactions, setFloatingReactions] = useState<{ id: string; emoji: string; x: number }[]>([]);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount((v) => v + Math.floor(Math.random() * 3 - 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const sendReaction = (emoji: string) => {
    const id = Date.now().toString();
    setFloatingReactions((prev) => [
      ...prev,
      { id, emoji, x: Math.random() * 200 + 100 },
    ]);
    setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((r) => r.id !== id));
    }, 2000);
  };

  const sendMessage = () => {
    if (!message.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        user: 'You',
        flag: '🇺🇸',
        msg: message.trim(),
        time: new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setMessage('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const handleLeave = () => {
    Alert.alert('Leave Session?', 'Are you sure you want to leave this live session?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Leave', style: 'destructive', onPress: () => router.back() },
    ]);
  };

  if (!session) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={[Typography.heading.xl, { color: Colors.textDim }]}>Session not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#000' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Video area (simulated) */}
      <View style={{ flex: 1, position: 'relative' }}>
        <LinearGradient
          colors={['#1a0a00', '#2d1a00', '#1a0a00']}
          style={{ position: 'absolute', inset: 0 }}
        />

        {/*
         * ─── AGORA VIDEO INTEGRATION ───────────────────────────────────────────────
         * To enable real live video:
         *
         *  1. Run: npx expo install react-native-agora
         *  2. Get a token: const { token, uid, channel, appId } =
         *       await AgoraService.generateToken(session.id, currentUser.id)
         *  3. Replace the placeholder below with:
         *
         *     import { RtcEngine, AgoraView, ClientRoleType, ChannelProfileType } from 'react-native-agora';
         *
         *     useEffect(() => {
         *       const engine = AgoraRtcEngine.createAgoraRtcEngine();
         *       engine.initialize({ appId, channelProfile: ChannelProfileType.ChannelProfileLiveBroadcasting });
         *       engine.setClientRole(ClientRoleType.ClientRoleAudience);
         *       engine.joinChannel(token, channel, uid, {});
         *       return () => { engine.leaveChannel(); engine.release(); };
         *     }, []);
         *
         *     <AgoraView style={{ flex: 1 }} canvas={{ uid: hostUid }} />
         *
         * See full docs: https://docs.agora.io/en/video-calling/get-started/get-started-sdk
         * ───────────────────────────────────────────────────────────────────────────
         */}

        {/* Video placeholder — replace with <AgoraView> when SDK is wired up */}
        <View
          style={{
            position: 'absolute',
            inset: 0,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              borderWidth: 3,
              borderColor: Colors.saffron,
              overflow: 'hidden',
            }}
          >
            <Avatar uri={session.host.avatar} name={session.host.name} size={120} />
          </View>
          <Text style={[Typography.heading.xl, { color: Colors.text }]}>
            🍳 {session.host.name} is cooking
          </Text>
          <Text style={[Typography.body.md, { color: Colors.textDim }]}>
            {session.dishName}
          </Text>
          <View
            style={{
              backgroundColor: Colors.saffron + '20',
              borderRadius: Radius.xl,
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderWidth: 1,
              borderColor: Colors.saffron + '40',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text style={[Typography.body.md, { color: Colors.saffron }]}>
              📡 Live video · Powered by Agora.io
            </Text>
            <Text style={[Typography.label.sm, { color: Colors.muted }]}>
              Add EXPO_PUBLIC_AGORA_APP_ID to enable
            </Text>
          </View>
        </View>

        {/* Top overlay */}
        <View
          style={{
            position: 'absolute',
            top: insets.top + 8,
            left: 0,
            right: 0,
            paddingHorizontal: Spacing.md,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Badge label={`● LIVE · ${formatCount(viewerCount)} watching`} variant="live" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TouchableOpacity
              onPress={() => setIsMuted((m) => !m)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(13,11,8,0.7)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 18 }}>{isMuted ? '🔇' : '🔊'}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setChatVisible((v) => !v)}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(13,11,8,0.7)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 18 }}>💬</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleLeave}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: Colors.chili,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 16 }}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Floating reactions */}
        {floatingReactions.map((r) => (
          <View
            key={r.id}
            style={{
              position: 'absolute',
              bottom: chatVisible ? 320 : 100,
              left: r.x,
              pointerEvents: 'none',
            }}
          >
            <Text style={{ fontSize: 30, opacity: 0.9 }}>{r.emoji}</Text>
          </View>
        ))}

        {/* Reaction bar */}
        <View
          style={{
            position: 'absolute',
            bottom: chatVisible ? 270 : 70,
            right: Spacing.md,
            gap: 8,
          }}
        >
          {REACTIONS.map((emoji) => (
            <TouchableOpacity
              key={emoji}
              onPress={() => sendReaction(emoji)}
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: 'rgba(26,23,20,0.8)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 22 }}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Chat overlay */}
        {chatVisible && (
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 260,
            }}
          >
            <LinearGradient
              colors={['transparent', 'rgba(13,11,8,0.85)', 'rgba(13,11,8,0.95)']}
              style={{ position: 'absolute', inset: 0 }}
            />
            <FlatList
              ref={flatListRef}
              data={chatMessages}
              contentContainerStyle={{ paddingHorizontal: Spacing.md, paddingTop: 60, paddingBottom: 8 }}
              renderItem={({ item }) => (
                <View style={{ flexDirection: 'row', gap: 6, marginBottom: 4, alignItems: 'flex-start' }}>
                  <Text style={{ fontSize: 12 }}>{item.flag}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
                      <Text style={[Typography.label.md, { color: Colors.saffron }]}>
                        {item.user}
                      </Text>
                      <Text style={[Typography.body.sm, { color: 'rgba(245,237,224,0.85)' }]}>
                        {' '}{item.msg}
                      </Text>
                    </Text>
                  </View>
                </View>
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
            />

            {/* Message input */}
            <View
              style={{
                flexDirection: 'row',
                paddingHorizontal: Spacing.md,
                paddingBottom: insets.bottom + 8,
                paddingTop: 8,
                gap: 8,
                borderTopWidth: 0.5,
                borderTopColor: Colors.border,
              }}
            >
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Say something..."
                placeholderTextColor={Colors.muted}
                style={[
                  Typography.body.md,
                  {
                    flex: 1,
                    height: 40,
                    backgroundColor: Colors.surface,
                    borderRadius: 20,
                    paddingHorizontal: 16,
                    color: Colors.text,
                  },
                ]}
                onSubmitEditing={sendMessage}
                returnKeyType="send"
              />
              <TouchableOpacity
                onPress={sendMessage}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: Colors.saffron,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 18 }}>↑</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
