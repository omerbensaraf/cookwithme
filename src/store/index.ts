import { create } from 'zustand';
import { User, Session, Recipe, Notification } from '../types';
import { MOCK_HOSTS, MOCK_SESSIONS, MOCK_RECIPES } from '../constants/mockData';

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;

  // Data
  sessions: Session[];
  recipes: Recipe[];
  notifications: Notification[];

  // Saved
  savedSessionIds: Set<string>;
  savedRecipeIds: Set<string>;

  // Following
  followingIds: Set<string>;

  // Actions
  setCurrentUser: (user: User | null) => void;
  setAuthenticated: (v: boolean) => void;
  completeOnboarding: () => void;
  toggleSaveSession: (id: string) => void;
  toggleSaveRecipe: (id: string) => void;
  toggleFollow: (id: string) => void;
  markNotificationRead: (id: string) => void;
}

// Mock current user
const MOCK_CURRENT_USER: User = {
  id: 'current-user',
  name: 'Alex Chen',
  username: 'alexchen',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
  country: 'US',
  countryFlag: '🇺🇸',
  bio: 'Food lover exploring world cuisines 🌍',
  languages: ['English', 'Mandarin'],
  cookingLevel: 'intermediate',
  role: 'both',
  sessionsHosted: 3,
  rating: 4.6,
  followers: 127,
  cuisines: ['Asian', 'Mediterranean'],
  isVerified: false,
  badges: [],
};

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'session_starting',
    title: 'Yuki\'s Ramen session is LIVE!',
    body: 'Yuki Tanaka just started "Homemade Ramen — Tonkotsu Style". Join now!',
    avatarUrl: MOCK_HOSTS[0].avatar,
    createdAt: new Date(Date.now() - 5 * 60 * 1000),
    isRead: false,
    actionUrl: '/session/session-2',
  },
  {
    id: 'n2',
    type: 'new_follower',
    title: 'Priya Sharma started following you',
    body: 'Priya Sharma (@priyaspices) is now following you.',
    avatarUrl: MOCK_HOSTS[2].avatar,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
  },
  {
    id: 'n3',
    type: 'session_reminder',
    title: 'Reminder: Biryani session in 1 hour',
    body: 'Priya Sharma\'s Hyderabadi Biryani session starts in 1 hour. Check your ingredients!',
    avatarUrl: MOCK_HOSTS[2].avatar,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    isRead: true,
    actionUrl: '/session/session-1',
  },
  {
    id: 'n4',
    type: 'challenge',
    title: '🇵🇪 This week\'s challenge: Peruvian Ceviche!',
    body: '1,847 cooks are participating. Cook the world challenge ends in 5 days.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    isRead: true,
  },
];

export const useAppStore = create<AppState>((set) => ({
  currentUser: MOCK_CURRENT_USER,
  isAuthenticated: true, // For demo purposes
  hasCompletedOnboarding: true, // For demo purposes

  sessions: MOCK_SESSIONS,
  recipes: MOCK_RECIPES,
  notifications: MOCK_NOTIFICATIONS,

  savedSessionIds: new Set(['session-1', 'session-3']),
  savedRecipeIds: new Set(['recipe-2']),
  followingIds: new Set(['host-3', 'host-1']),

  setCurrentUser: (user) => set({ currentUser: user }),
  setAuthenticated: (v) => set({ isAuthenticated: v }),
  completeOnboarding: () => set({ hasCompletedOnboarding: true }),

  toggleSaveSession: (id) =>
    set((state) => {
      const next = new Set(state.savedSessionIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { savedSessionIds: next };
    }),

  toggleSaveRecipe: (id) =>
    set((state) => {
      const next = new Set(state.savedRecipeIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { savedRecipeIds: next };
    }),

  toggleFollow: (id) =>
    set((state) => {
      const next = new Set(state.followingIds);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return { followingIds: next };
    }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    })),
}));
