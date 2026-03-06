import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  FlatList,
  TouchableOpacity,
  ViewToken,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, Radius } from '../../src/constants/theme';
import { Button } from '../../src/components/ui/Button';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    flag: '🌍',
    title: 'Cook With the World',
    subtitle: 'Join live cooking classes taught by real home cooks from 50+ countries.',
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=800&h=1000&fit=crop',
    accent: Colors.saffron,
  },
  {
    id: '2',
    flag: '🍜',
    title: 'Authentic. Always.',
    subtitle: 'Every recipe comes with its cultural story. Food that carries history.',
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&h=1000&fit=crop',
    accent: Colors.turmeric,
  },
  {
    id: '3',
    flag: '🎥',
    title: 'Go Live. Teach. Connect.',
    subtitle: 'Share your family recipes with the world. Your culture deserves to be tasted.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=1000&fit=crop',
    accent: Colors.chili,
  },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setActiveIndex(viewableItems[0].index ?? 0);
      }
    }
  ).current;

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: activeIndex + 1 });
    } else {
      router.replace('/(auth)/sign-in');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={{ width, height }}>
            <Image
              source={{ uri: item.image }}
              style={{ width, height }}
              contentFit="cover"
            />
            <LinearGradient
              colors={['transparent', 'rgba(13,11,8,0.6)', '#0d0b08']}
              locations={[0.2, 0.6, 1]}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: height * 0.55,
              }}
            />
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      {/* Content overlay */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: Spacing.lg,
          paddingBottom: 60,
        }}
      >
        {/* Logo */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: Spacing.xl }}>
          <View
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: Colors.saffron,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 22 }}>♾️</Text>
          </View>
          <View>
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>
              Cook With Me
            </Text>
            <Text style={[Typography.label.md, { color: Colors.saffron, letterSpacing: 1 }]}>
              CULTURAL LIVE COOKING
            </Text>
          </View>
        </View>

        {/* Slide text */}
        <Text
          style={[
            Typography.display.xl,
            { color: Colors.text, marginBottom: Spacing.sm },
          ]}
        >
          {SLIDES[activeIndex].title}
        </Text>
        <Text
          style={[
            Typography.body.lg,
            { color: Colors.textDim, marginBottom: Spacing.xl, lineHeight: 26 },
          ]}
        >
          {SLIDES[activeIndex].subtitle}
        </Text>

        {/* Dots */}
        <View
          style={{
            flexDirection: 'row',
            gap: 6,
            marginBottom: Spacing.lg,
          }}
        >
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={{
                height: 4,
                width: i === activeIndex ? 28 : 8,
                borderRadius: 2,
                backgroundColor: i === activeIndex ? Colors.saffron : Colors.border,
              }}
            />
          ))}
        </View>

        <Button
          label={activeIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          size="lg"
        />

        <TouchableOpacity
          onPress={() => router.replace('/(auth)/sign-in')}
          style={{ alignItems: 'center', marginTop: Spacing.md }}
        >
          <Text style={[Typography.body.md, { color: Colors.muted }]}>
            Already have an account?{' '}
            <Text style={{ color: Colors.saffron }}>Sign in</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
