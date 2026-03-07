import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WEEKLY_CHALLENGE } from '../../src/constants/mockData';
import { Colors, Radius, Spacing, Typography } from '../../src/constants/theme';
import { formatCount } from '../../src/utils/format';
import { Badge } from '../../src/components/ui/Badge';
import { Button } from '../../src/components/ui/Button';
import { useAppStore } from '../../src/store';

function getDaysLeft(endDate: Date): number {
  const msLeft = endDate.getTime() - Date.now();
  return Math.max(0, Math.ceil(msLeft / (24 * 60 * 60 * 1000)));
}

export default function ChallengeDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { joinedChallengeWeeks, toggleChallengeEntry } = useAppStore();

  const isJoined = joinedChallengeWeeks.has(WEEKLY_CHALLENGE.week);
  const daysLeft = getDaysLeft(WEEKLY_CHALLENGE.endDate);

  const handleEnterChallenge = () => {
    toggleChallengeEntry(WEEKLY_CHALLENGE.week);

    if (!isJoined) {
      Alert.alert(
        'Challenge Joined',
        `You are in for Week ${WEEKLY_CHALLENGE.week}: ${WEEKLY_CHALLENGE.dish}. Share your result in the gallery before the deadline.`
      );
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={{ height: 320 }}>
          <Image
            source={{ uri: WEEKLY_CHALLENGE.gallery[0].image }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.1)', 'rgba(13,11,8,0.55)', Colors.bg]}
            locations={[0, 0.55, 1]}
            style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
          />

          <View
            style={{
              position: 'absolute',
              top: insets.top + 8,
              left: Spacing.md,
              right: Spacing.md,
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: 'rgba(13,11,8,0.6)',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: Colors.text, fontSize: 18 }}>←</Text>
            </TouchableOpacity>

            <Badge label={`Week ${WEEKLY_CHALLENGE.week}`} variant="challenge" />
          </View>

          <View style={{ position: 'absolute', left: Spacing.md, right: Spacing.md, bottom: Spacing.lg }}>
            <Text style={[Typography.label.md, { color: 'rgba(255,255,255,0.88)', marginBottom: 6 }]}> 
              COOK THE WORLD CHALLENGE
            </Text>
            <Text style={[Typography.display.lg, { color: '#fff' }]}>
              {WEEKLY_CHALLENGE.flag} {WEEKLY_CHALLENGE.dish}
            </Text>
            <Text style={[Typography.body.md, { color: 'rgba(255,255,255,0.86)', marginTop: 4 }]}> 
              {WEEKLY_CHALLENGE.country} • {formatCount(WEEKLY_CHALLENGE.participants)} cooks • {daysLeft}d left
            </Text>
          </View>
        </View>

        <View style={{ paddingHorizontal: Spacing.md, gap: Spacing.lg }}>
          <View style={{ marginTop: Spacing.md }}>
            <Button
              label={isJoined ? 'Joined - Leave Challenge' : 'Enter This Challenge'}
              onPress={handleEnterChallenge}
              variant={isJoined ? 'outline' : 'primary'}
              size="lg"
            />
          </View>

          <Text style={[Typography.body.lg, { color: Colors.textDim }]}>{WEEKLY_CHALLENGE.description}</Text>

          <View
            style={{
              backgroundColor: Colors.surface,
              borderRadius: Radius.xl,
              padding: Spacing.md,
              flexDirection: 'row',
              gap: 10,
            }}
          >
            {[
              { label: 'Difficulty', value: WEEKLY_CHALLENGE.difficulty.toUpperCase() },
              { label: 'Time', value: `${WEEKLY_CHALLENGE.timeToMakeMinutes} min` },
              { label: 'Servings', value: WEEKLY_CHALLENGE.servings },
            ].map((item, i, arr) => (
              <View
                key={item.label}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  borderRightWidth: i < arr.length - 1 ? 1 : 0,
                  borderRightColor: Colors.border,
                }}
              >
                <Text style={[Typography.heading.sm, { color: Colors.text }]}>{item.value}</Text>
                <Text style={[Typography.label.sm, { color: Colors.muted }]}>{item.label}</Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Challenge Instructions</Text>
            {WEEKLY_CHALLENGE.instructions.map((instruction, index) => (
              <View
                key={instruction}
                style={{
                  backgroundColor: Colors.surface,
                  borderRadius: Radius.lg,
                  padding: 12,
                  flexDirection: 'row',
                  gap: 10,
                }}
              >
                <View
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: `${Colors.saffron}33`,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 2,
                  }}
                >
                  <Text style={[Typography.label.md, { color: Colors.saffron }]}>{index + 1}</Text>
                </View>
                <Text style={[Typography.body.md, { color: Colors.text, flex: 1 }]}>{instruction}</Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Possible Outcomes Gallery</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
              {WEEKLY_CHALLENGE.gallery.map((item) => (
                <View
                  key={item.id}
                  style={{
                    width: 260,
                    backgroundColor: Colors.surface,
                    borderRadius: Radius.lg,
                    overflow: 'hidden',
                  }}
                >
                  <Image source={{ uri: item.image }} style={{ width: '100%', height: 140 }} contentFit="cover" />
                  <View style={{ padding: 12, gap: 4 }}>
                    <Text style={[Typography.heading.md, { color: Colors.text }]}>{item.title}</Text>
                    <Text style={[Typography.body.sm, { color: Colors.textDim }]}>{item.note}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Motivation and Vibe</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {WEEKLY_CHALLENGE.motivation.map((item) => (
                <Badge key={item} label={item} variant="challenge" />
              ))}
            </View>
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Dish Tags</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {WEEKLY_CHALLENGE.tags.map((tag) => (
                <Badge key={tag.label} label={tag.label} variant={tag.type === 'occasion' ? 'challenge' : 'tag'} />
              ))}
            </View>
          </View>

          <View style={{ backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: Spacing.md, gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Story Behind The Dish</Text>
            <Text style={[Typography.body.md, { color: Colors.textDim }]}>{WEEKLY_CHALLENGE.story}</Text>
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Submission Checklist</Text>
            {WEEKLY_CHALLENGE.submissionChecklist.map((item) => (
              <View key={item} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                <Text style={{ color: Colors.herb, fontSize: 16 }}>✓</Text>
                <Text style={[Typography.body.md, { color: Colors.text }]}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={{ gap: 10 }}>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>How Entries Are Judged</Text>
            {WEEKLY_CHALLENGE.judgingCriteria.map((item) => (
              <View key={item} style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
                <Text style={{ color: Colors.saffron, fontSize: 16 }}>•</Text>
                <Text style={[Typography.body.md, { color: Colors.text }]}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: Spacing.md,
          paddingBottom: insets.bottom + Spacing.md,
          backgroundColor: Colors.bg,
          borderTopWidth: 1,
          borderTopColor: Colors.border,
        }}
      >
        <Button
          label={isJoined ? 'You Are In This Challenge' : 'Join and Start Cooking'}
          onPress={handleEnterChallenge}
          disabled={isJoined}
          size="lg"
        />
      </View>
    </View>
  );
}
