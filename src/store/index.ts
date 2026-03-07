import { create } from 'zustand';
import { User, Session, Recipe, Notification, CreateSessionInput } from '../types';
import { MOCK_HOSTS, MOCK_SESSIONS, MOCK_RECIPES } from '../constants/mockData';
import { SessionsAPI } from '../api/sessions';
import { UsersAPI } from '../api/users';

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

  // Schedule
  registeredSessionIds: Set<string>;
  pendingRegistrationSyncIds: Set<string>;

  // Actions
  setCurrentUser: (user: User | null) => void;
  setAuthenticated: (v: boolean) => void;
  completeOnboarding: () => void;
  setUserPreferences: (prefs: { cuisines?: string[]; cookingLevel?: User['cookingLevel'] }) => void;
  toggleSaveSession: (id: string) => void;
  toggleSaveRecipe: (id: string) => void;
  toggleFollow: (id: string) => void;
  toggleChallengeEntry: (week: number) => void;
  registerForSession: (sessionId: string) => Promise<{ ok: boolean; synced: boolean; message: string }>;
  unregisterFromSession: (sessionId: string) => Promise<{ ok: boolean; synced: boolean; message: string }>;
  syncPendingRegistrations: () => Promise<void>;
  hydrateUserScheduleFromDB: () => Promise<void>;
  updateCookProfile: (payload: {
    bio: string;
    avatar?: string;
    cookTags: string[];
    presentedCuisines: string[];
    spotlightSessionTopics: string[];
    spotlightRecipeNames: string[];
  }) => Promise<{ ok: boolean; message: string }>;
  createSessionAsCurrentUser: (input: CreateSessionInput) => Promise<{ ok: boolean; message: string; sessionId?: string }>;
  markNotificationRead: (id: string) => void;
  signOut: () => void;
}

// ─── Simple localStorage helpers ────────────────────────────────────────────

const STORAGE_KEY = 'cwm-auth';
const SCHEDULE_STORAGE_KEY = 'cwm-schedule';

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

function loadSchedule(): { registeredSessionIds: string[]; pendingRegistrationSyncIds: string[] } {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch {}

  return { registeredSessionIds: [], pendingRegistrationSyncIds: [] };
}

function saveSchedule(data: { registeredSessionIds: string[]; pendingRegistrationSyncIds: string[] }) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(data));
    }
  } catch {}
}

function clearSchedule() {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(SCHEDULE_STORAGE_KEY);
    }
  } catch {}
}

function persistScheduleSets(registeredSessionIds: Set<string>, pendingRegistrationSyncIds: Set<string>) {
  saveSchedule({
    registeredSessionIds: Array.from(registeredSessionIds),
    pendingRegistrationSyncIds: Array.from(pendingRegistrationSyncIds),
  });
}

// ─── Read persisted auth on startup ─────────────────────────────────────────
const persisted = loadAuth();
const persistedSchedule = loadSchedule();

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
  registeredSessionIds: new Set<string>(persistedSchedule.registeredSessionIds),
  pendingRegistrationSyncIds: new Set<string>(persistedSchedule.pendingRegistrationSyncIds),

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

  registerForSession: async (sessionId) => {
    const { currentUser, registeredSessionIds, sessions, pendingRegistrationSyncIds } = get();

    if (!currentUser) {
      return { ok: false, synced: false, message: 'Please sign in to register for sessions.' };
    }

    if (registeredSessionIds.has(sessionId)) {
      return { ok: true, synced: !pendingRegistrationSyncIds.has(sessionId), message: 'You are already registered.' };
    }

    const targetSession = sessions.find((s) => s.id === sessionId);
    if (!targetSession) {
      return { ok: false, synced: false, message: 'Session not found.' };
    }

    set((state) => {
      const nextRegistered = new Set(state.registeredSessionIds);
      nextRegistered.add(sessionId);

      const nextSessions = state.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              currentParticipants: Math.min(s.currentParticipants + 1, s.maxParticipants),
            }
          : s
      );

      persistScheduleSets(nextRegistered, state.pendingRegistrationSyncIds);

      return {
        registeredSessionIds: nextRegistered,
        sessions: nextSessions,
      };
    });

    const synced = await SessionsAPI.registerParticipant(sessionId, currentUser.id);

    if (synced) {
      set((state) => {
        const nextPending = new Set(state.pendingRegistrationSyncIds);
        nextPending.delete(sessionId);
        persistScheduleSets(state.registeredSessionIds, nextPending);
        return { pendingRegistrationSyncIds: nextPending };
      });

      return { ok: true, synced: true, message: 'Registered and synced to the database.' };
    }

    set((state) => {
      const nextPending = new Set(state.pendingRegistrationSyncIds);
      nextPending.add(sessionId);
      persistScheduleSets(state.registeredSessionIds, nextPending);
      return { pendingRegistrationSyncIds: nextPending };
    });

    return { ok: true, synced: false, message: 'Registered locally. Database sync is pending.' };
  },

  unregisterFromSession: async (sessionId) => {
    const { currentUser, registeredSessionIds } = get();

    if (!currentUser) {
      return { ok: false, synced: false, message: 'Please sign in to update your schedule.' };
    }

    if (!registeredSessionIds.has(sessionId)) {
      return { ok: true, synced: true, message: 'You were not registered for this session.' };
    }

    set((state) => {
      const nextRegistered = new Set(state.registeredSessionIds);
      nextRegistered.delete(sessionId);

      const nextSessions = state.sessions.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              currentParticipants: Math.max(s.currentParticipants - 1, 0),
            }
          : s
      );

      const nextPending = new Set(state.pendingRegistrationSyncIds);
      nextPending.delete(sessionId);

      persistScheduleSets(nextRegistered, nextPending);

      return {
        registeredSessionIds: nextRegistered,
        pendingRegistrationSyncIds: nextPending,
        sessions: nextSessions,
      };
    });

    const synced = await SessionsAPI.unregisterParticipant(sessionId, currentUser.id);
    if (!synced) {
      set((state) => {
        const nextPending = new Set(state.pendingRegistrationSyncIds);
        nextPending.add(sessionId);
        persistScheduleSets(state.registeredSessionIds, nextPending);
        return { pendingRegistrationSyncIds: nextPending };
      });

      return { ok: true, synced: false, message: 'Updated locally. Database sync is pending.' };
    }

    return { ok: true, synced: true, message: 'Updated and synced to the database.' };
  },

  syncPendingRegistrations: async () => {
    const { currentUser, pendingRegistrationSyncIds, registeredSessionIds } = get();
    if (!currentUser || pendingRegistrationSyncIds.size === 0) return;

    const syncedIds: string[] = [];

    for (const sessionId of pendingRegistrationSyncIds) {
      const shouldBeRegistered = registeredSessionIds.has(sessionId);
      const ok = shouldBeRegistered
        ? await SessionsAPI.registerParticipant(sessionId, currentUser.id)
        : await SessionsAPI.unregisterParticipant(sessionId, currentUser.id);

      if (ok) syncedIds.push(sessionId);
    }

    if (syncedIds.length > 0) {
      set((state) => {
        const nextPending = new Set(state.pendingRegistrationSyncIds);
        syncedIds.forEach((id) => nextPending.delete(id));
        persistScheduleSets(state.registeredSessionIds, nextPending);
        return { pendingRegistrationSyncIds: nextPending };
      });
    }
  },

  hydrateUserScheduleFromDB: async () => {
    const { currentUser } = get();
    if (!currentUser) return;

    const dbSessionIds = await SessionsAPI.getRegisteredSessionIds(currentUser.id);
    if (!dbSessionIds) return;

    set((state) => {
      const merged = new Set<string>([...state.registeredSessionIds, ...dbSessionIds]);
      persistScheduleSets(merged, state.pendingRegistrationSyncIds);
      return { registeredSessionIds: merged };
    });
  },

  updateCookProfile: async (payload) => {
    const { currentUser } = get();
    if (!currentUser) {
      return { ok: false, message: 'Please sign in before creating a cook profile.' };
    }

    const updatedUser: User = {
      ...currentUser,
      bio: payload.bio,
      avatar: payload.avatar || currentUser.avatar,
      cookTags: payload.cookTags,
      presentedCuisines: payload.presentedCuisines,
      spotlightSessionTopics: payload.spotlightSessionTopics,
      spotlightRecipeNames: payload.spotlightRecipeNames,
      role: currentUser.role === 'learner' ? 'both' : currentUser.role,
      isDiscoverableCook: true,
      cuisines: payload.presentedCuisines.length > 0 ? payload.presentedCuisines : currentUser.cuisines,
    };

    set({ currentUser: updatedUser });
    const { isAuthenticated, hasCompletedOnboarding } = get();
    saveAuth({ currentUser: updatedUser, isAuthenticated, hasCompletedOnboarding });

    const synced = await UsersAPI.updateProfile(updatedUser.id, updatedUser);
    return {
      ok: true,
      message: synced
        ? 'Cook profile saved and synced.'
        : 'Cook profile saved locally. Database sync will happen when backend is configured.',
    };
  },

  createSessionAsCurrentUser: async (input) => {
    const { currentUser } = get();
    if (!currentUser) {
      return { ok: false, message: 'Please sign in before creating a session.' };
    }

    const sessionId = `session-user-${Date.now()}`;
    const newSession: Session = {
      id: sessionId,
      hostId: currentUser.id,
      host: currentUser,
      title: input.title,
      description: input.description,
      coverImage:
        input.coverImage ||
        'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=900&h=600&fit=crop',
      dishName: input.dishName,
      cultureOrigin: input.cultureOrigin,
      cultureFlag: input.cultureFlag,
      cultureName: input.cultureName,
      cuisineTags: input.cuisineTags && input.cuisineTags.length > 0 ? input.cuisineTags : [input.cultureName],
      skillLevel: input.skillLevel,
      language: input.language,
      scheduledAt: input.scheduledAt,
      durationMinutes: input.durationMinutes,
      maxParticipants: input.maxParticipants,
      currentParticipants: 0,
      status: input.scheduledAt.getTime() <= Date.now() ? 'live' : 'scheduled',
      ingredients: input.ingredients,
      kitchenTools: input.kitchenTools,
      isFeatured: !!input.isFeatured,
      isTrending: !!input.isTrending,
      weeklyChallenge: !!input.weeklyChallenge,
    };

    const updatedUser: User = {
      ...currentUser,
      role: currentUser.role === 'learner' ? 'both' : currentUser.role,
      sessionsHosted: currentUser.sessionsHosted + 1,
      isDiscoverableCook: true,
      spotlightSessionTopics: Array.from(
        new Set([...(currentUser.spotlightSessionTopics || []), input.title])
      ).slice(0, 8),
    };

    set((state) => ({
      sessions: [newSession, ...state.sessions],
      currentUser: updatedUser,
      registeredSessionIds: new Set([...state.registeredSessionIds, sessionId]),
    }));

    persistScheduleSets(new Set([...get().registeredSessionIds]), get().pendingRegistrationSyncIds);
    const { isAuthenticated, hasCompletedOnboarding } = get();
    saveAuth({ currentUser: updatedUser, isAuthenticated, hasCompletedOnboarding });

    const syncedSession = await SessionsAPI.create(newSession);
    await UsersAPI.updateProfile(updatedUser.id, updatedUser);

    return {
      ok: true,
      sessionId,
      message: syncedSession
        ? 'Session created and synced to database.'
        : 'Session created locally. Database sync will happen when backend is configured.',
    };
  },

  markNotificationRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    })),

  signOut: () => {
    clearAuth();
    clearSchedule();
    set({
      currentUser: null,
      isAuthenticated: false,
      hasCompletedOnboarding: false,
      registeredSessionIds: new Set<string>(),
      pendingRegistrationSyncIds: new Set<string>(),
    });
  },
}));
