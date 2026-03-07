import { useAppStore } from '../store';

export function useAuthFlow() {
  const {
    currentUser,
    isAuthenticated,
    hasCompletedOnboarding,
    setAuthenticated,
    setCurrentUser,
    completeOnboarding,
  } = useAppStore();

  const signOut = () => {
    setAuthenticated(false);
    setCurrentUser(null);
  };

  return {
    currentUser,
    isAuthenticated,
    hasCompletedOnboarding,
    signOut,
    completeOnboarding,
  };
}
