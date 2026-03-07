import React, { useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography } from '../../src/constants/theme';
import { Button } from '../../src/components/ui/Button';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Cook With the World',
    subtitle: 'Join live cooking classes taught by real home cooks from 50+ countries.',
    image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?w=800&h=1000&fit=crop',
  },
  {
    id: '2',
    title: 'Authentic. Always.',
    subtitle: 'Every recipe comes with its cultural story. Food that carries history.',
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&h=1000&fit=crop',
  },
  {
    id: '3',
    title: 'Go Live. Teach. Connect.',
    subtitle: 'Share your family recipes with the world. Your culture deserves to be tasted.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=1000&fit=crop',
  },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = SLIDES[activeIndex];

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      setActiveIndex(activeIndex + 1);
    } else {
      router.replace('/(auth)/sign-in');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Colors.bg }}>
      {/* Background image — swaps on index change */}
      <Image
        source={{ uri: slide.image }}
        style={{ position: 'absolute', width, height }}
        contentFit="cover"
      />
      <LinearGradient
        colors={['transparent', 'rgba(13,11,8,0.6)', '#0d0b08']}
        locations={[0.2, 0.6, 1]}
        style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: height * 0.55 }}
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
            <Text style={[Typography.heading.xl, { color: Colors.text }]}>Cook With Me</Text>
            <Text style={[Typography.label.md, { color: Colors.saffron, letterSpacing: 1 }]}>
              CULTURAL LIVE COOKING
            </Text>
          </View>
        </View>

        {/* Slide text */}
        <Text style={[Typography.display.xl, { color: Colors.text, marginBottom: Spacing.sm }]}>
          {slide.title}
        </Text>
        <Text style={[Typography.body.lg, { color: Colors.textDim, marginBottom: Spacing.xl, lineHeight: 26 }]}>
          {slide.subtitle}
        </Text>

        {/* Dots */}
        <View style={{ flexDirection: 'row', gap: 6, marginBottom: Spacing.lg }}>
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
