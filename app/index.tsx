import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useAppStore } from '../src/store';
import { View } from 'react-native';
import { Colors } from '../src/constants/theme';

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, hasCompletedOnboarding } = useAppStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated && hasCompletedOnboarding) {
        router.replace('/(tabs)');
      } else if (isAuthenticated) {
        router.replace('/(auth)/onboarding' as any);
      } else {
        router.replace('/(auth)/welcome');
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return <View style={{ flex: 1, backgroundColor: Colors.bg }} />;
}
