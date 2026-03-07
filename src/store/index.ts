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

  // Challenges
  joinedChallengeWeeks: Set<number>;

  // Actions
  setCurrentUser: (user: User | null) => void;
  setAuthenticated: (v: boolean) => void;
  completeOnboarding: () => void;
  setUserPreferences: (prefs: { cuisines?: string[]; cookingLevel?: User['cookingLevel'] }) => void;
  toggleSaveSession: (id: string) => void;
  toggleSaveRecipe: (id: string) => void;
  toggleFollow: (id: string) => void;
  toggleChallengeEntry: (week: number) => void;
  markNotificationRead: (id: string) => void;
  signOut: () => void;
}

// ─── Simple localStorage helpers ────────────────────────────────────────────

const STORAGE_KEY = 'cwm-auth';

function loadAuth(): { currentUser: User | null; isAuthenticated: boolean; hasCompletedOnboarding: boolean } {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch {}
  return { currentUser: null, isAuthenticated: false, hasCompletedOnboarding: false };
}

function saveAuth(data: { currentUser: User | null; isAuthenticated: boolean; hasCompletedOnboarding: boolean }) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  } catch {}
}

function clearAuth() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {}
}

// ─── Read persisted auth on startup ─────────────────────────────────────────
const persisted = loadAuth();

// ─── Mock notifications ──────────────────────────────────────────────────────
const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'session_starting',
    title: "Yuki's Ramen session is LIVE!",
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
    body: "Priya Sharma's Hyderabadi Biryani session starts in 1 hour. Check your ingredients!",
    avatarUrl: MOCK_HOSTS[2].avatar,
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    isRead: true,
    actionUrl: '/session/session-1',
  },
  {
    id: 'n4',
    type: 'challenge',
    title: "🇵🇪 This week's challenge: Peruvian Ceviche!",
    body: '1,847 cooks are participating. Cook the world challenge ends in 5 days.',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    isRead: true,
  },
];

// ─── Store ───────────────────────────────────────────────────────────────────
export const useAppStore = create<AppState>()((set, get) => ({
  // Auth — seeded from localStorage if available
  currentUser: persisted.currentUser,
  isAuthenticated: persisted.isAuthenticated,
  hasCompletedOnboarding: persisted.hasCompletedOnboarding,

  sessions: MOCK_SESSIONS,
  recipes: MOCK_RECIPES,
  notifications: MOCK_NOTIFICATIONS,

  savedSessionIds: new Set(['session-1', 'session-3']),
  savedRecipeIds: new Set(['recipe-2']),
  followingIds: new Set(['host-3', 'host-1']),
  joinedChallengeWeeks: new Set<number>(),

  setCurrentUser: (user) => set({ currentUser: user }),

  setAuthenticated: (v) => {
    set({ isAuthenticated: v });
    const { currentUser, hasCompletedOnboarding } = get();
    saveAuth({ currentUser, isAuthenticated: v, hasCompletedOnboarding });
  },

  completeOnboarding: () => {
    set({ hasCompletedOnboarding: true });
    const { currentUser, isAuthenticated } = get();
    saveAuth({ currentUser, isAuthenticated, hasCompletedOnboarding: true });
  },

  setUserPreferences: (prefs) => {
    set((state) => ({
      currentUser: state.currentUser
        ? {
            ...state.currentUser,
            ...(prefs.cuisines ? { cuisines: prefs.cuisines } : {}),
            ...(prefs.cookingLevel ? { cookingLevel: prefs.cookingLevel } : {}),
          }
        : state.currentUser,
    }));
    // Also persist updated user
    const { currentUser, isAuthenticated, hasCompletedOnboarding } = get();
    saveAuth({ currentUser, isAuthenticated, hasCompletedOnboarding });
  },

  toggleSaveSession: (id) =>
    set((state) => {
      const next = new Set(state.savedSessionIds);
      if (next.has(id)) next.delete(id); else next.add(id);
      return { savedSessionIds: next };
    }),

  toggleSaveRecipe: (id) =>
    set((state) => {
      const next = new Set(state.savedRecipeIds);
      if (next.has(id)) next.delete(id); else next.add(id);
      return { savedRecipeIds: next };
    }),

  toggleFollow: (id) =>
    set((state) => {
      const next = new Set(state.followingIds);
      if (next.has(id)) next.delete(id); else next.add(id);
      return { followingIds: next };
    }),

  toggleChallengeEntry: (week) =>
    set((state) => {
      const next = new Set(state.joinedChallengeWeeks);
      if (next.has(week)) next.delete(week); else next.add(week);
      return { joinedChallengeWeeks: next };
    }),

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    })),

  signOut: () => {
    clearAuth();
    set({ currentUser: null, isAuthenticated: false, hasCompletedOnboarding: false });
  },
}));
