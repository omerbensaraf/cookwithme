import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { useAppStore } from '../../src/store';
import { SessionCard } from '../../src/components/session/SessionCard';
import { Avatar } from '../../src/components/ui/Avatar';
import { COUNTRIES, MOCK_HOSTS } from '../../src/constants/mockData';
import { useRouter } from 'expo-router';

const FILTERS = ['All', 'Live', 'Beginner', 'Vegetarian', 'Asian', 'Middle Eastern', 'European', 'African', 'Latin'];

export default function SearchScreen() {
  const router = useRouter();
  const { sessions, recipes } = useAppStore();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = sessions.filter((s) => {
    const matchesQuery =
      !query ||
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.dishName.toLowerCase().includes(query.toLowerCase()) ||
      s.host.name.toLowerCase().includes(query.toLowerCase());

    const matchesFilter =
      activeFilter === 'All' ||
      (activeFilter === 'Live' && s.status === 'live') ||
      s.skillLevel === activeFilter.toLowerCase() ||
      s.cuisineTags.some((t) => t.toLowerCase().includes(activeFilter.toLowerCase()));

    return matchesQuery && matchesFilter;
  });

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Search header */}
      <View
        style={{
          paddingHorizontal: Spacing.md,
          paddingTop: 60,
          paddingBottom: Spacing.sm,
        }}
      >
        <Text style={[Typography.display.lg, { color: Colors.text, marginBottom: Spacing.md }]}>
          Search
        </Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: Colors.surface,
            borderRadius: Radius.lg,
            paddingHorizontal: 14,
            height: 50,
            borderWidth: 1,
            borderColor: query ? Colors.saffron : Colors.border,
            gap: 10,
          }}
        >
          <Text style={{ fontSize: 18, opacity: 0.5 }}>🔍</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search dishes, cooks, cuisines..."
            placeholderTextColor={Colors.muted}
            style={[Typography.body.md, { color: Colors.text, flex: 1 }]}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={{ color: Colors.muted, fontSize: 18 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Filters */}
        <FlatList
          data={FILTERS}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm, gap: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setActiveFilter(item)}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: Radius.full,
                backgroundColor: activeFilter === item ? Colors.saffron : Colors.surface,
                borderWidth: 1,
                borderColor: activeFilter === item ? Colors.saffron : Colors.border,
              }}
            >
              <Text
                style={[
                  Typography.label.lg,
                  { color: activeFilter === item ? '#0d0b08' : Colors.text },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
        />

        {query.length === 0 && activeFilter === 'All' ? (
          // Default state: show popular cooks and countries
          <>
            <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.lg, marginBottom: Spacing.md }}>
              <Text style={[Typography.heading.xl, { color: Colors.text }]}>
                Popular Cooks
              </Text>
            </View>
            {MOCK_HOSTS.slice(0, 4).map((host) => (
              <TouchableOpacity
                key={host.id}
                onPress={() => router.push(`/profile/${host.id}` as any)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingHorizontal: Spacing.md,
                  paddingVertical: 12,
                  gap: 12,
                }}
              >
                <Avatar uri={host.avatar} name={host.name} size={52} isVerified={host.isVerified} />
                <View style={{ flex: 1 }}>
                  <Text style={[Typography.heading.md, { color: Colors.text }]}>{host.name}</Text>
                  <Text style={[Typography.body.sm, { color: Colors.textDim }]}>
                    {host.countryFlag} {host.cuisines.join(' · ')}
                  </Text>
                </View>
                <Text style={[Typography.label.lg, { color: Colors.saffron }]}>
                  ★ {host.rating}
                </Text>
              </TouchableOpacity>
            ))}

            <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.lg, marginBottom: Spacing.md }}>
              <Text style={[Typography.heading.xl, { color: Colors.text }]}>
                Browse by Cuisine
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                paddingHorizontal: Spacing.md,
                gap: 10,
              }}
            >
              {COUNTRIES.map((c) => (
                <TouchableOpacity
                  key={c.code}
                  onPress={() => router.push(`/cuisine/${c.code}` as any)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 6,
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.full,
                    paddingHorizontal: 14,
                    paddingVertical: 8,
                  }}
                >
                  <Text style={{ fontSize: 16 }}>{c.flag}</Text>
                  <Text style={[Typography.label.lg, { color: Colors.text }]}>{c.cuisine}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        ) : (
          // Search results
          <View style={{ paddingHorizontal: Spacing.md, marginTop: Spacing.md }}>
            <Text style={[Typography.body.md, { color: Colors.textDim, marginBottom: Spacing.md }]}>
              {filtered.length} result{filtered.length !== 1 ? 's' : ''}
              {query ? ` for "${query}"` : ''}
            </Text>
            {filtered.length === 0 ? (
              <View style={{ alignItems: 'center', paddingTop: 60, gap: 12 }}>
                <Text style={{ fontSize: 40 }}>🍽️</Text>
                <Text style={[Typography.heading.xl, { color: Colors.textDim, textAlign: 'center' }]}>
                  No results found
                </Text>
                <Text style={[Typography.body.md, { color: Colors.muted, textAlign: 'center' }]}>
                  Try searching for a different dish or cuisine
                </Text>
              </View>
            ) : (
              filtered.map((session) => (
                <View key={session.id} style={{ marginBottom: 12 }}>
                  <SessionCard session={session} variant="list" />
                </View>
              ))
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
