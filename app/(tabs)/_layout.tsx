import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';

function TabIcon({ emoji, label, focused }: { emoji: string; label: string; focused: boolean }) {
  return (
    <View style={{ alignItems: 'center', gap: 2, paddingTop: 8, width: 62 }}>
      <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.45 }}>{emoji}</Text>
      <Text
        numberOfLines={1}
        style={{
          fontSize: 9,
          lineHeight: 11,
          fontFamily: 'DMSans_500Medium',
          color: focused ? Colors.saffron : Colors.muted,
          letterSpacing: 0,
          textAlign: 'center',
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const notifications = useAppStore((s) => s.notifications);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          backgroundColor: 'rgba(20,18,16,0.9)',
          borderTopWidth: 0.5,
          borderTopColor: Colors.border,
          paddingBottom: 0,
        },
        tabBarBackground: () => (
          <BlurView
            tint="dark"
            intensity={60}
            style={{ position: 'absolute', inset: 0 }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🌍" label="Explore" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🔍" label="Search" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="live"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ position: 'relative' }}>
              <View
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 26,
                  backgroundColor: focused ? Colors.saffron : Colors.turmeric,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: -8,
                  shadowColor: Colors.saffron,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.5,
                  shadowRadius: 8,
                  elevation: 8,
                }}
              >
                <Text style={{ fontSize: 24 }}>🎥</Text>
              </View>
              <Text
                style={{
                  fontSize: 10,
                  fontFamily: 'DMSans_500Medium',
                  color: focused ? Colors.saffron : Colors.muted,
                  textAlign: 'center',
                  marginTop: 2,
                }}
              >
                Live
              </Text>
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon emoji="🔖" label="Saved" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ position: 'relative' }}>
              <TabIcon emoji="👤" label="Profile" focused={focused} />
              {unreadCount > 0 && (
                <View
                  style={{
                    position: 'absolute',
                    top: 4,
                    right: -4,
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
                  <Text style={{ color: '#fff', fontSize: 9, fontWeight: '700' }}>
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </Text>
                </View>
              )}
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
