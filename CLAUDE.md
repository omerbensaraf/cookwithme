# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Start Metro (scan QR with Expo Go on device)
npx expo start

# Platform-specific
npx expo start --ios        # iOS Simulator (requires Xcode)
npx expo start --android    # Android Emulator (requires Android Studio)
npx expo start --web --port 8081  # Web preview (rough approximation only)

# Type checking
npx tsc --noEmit
```

No test runner is configured yet.

> **Note:** The project directory has a space in it — always quote the path:
> `cd "/Users/omerbensaraf/projects/chef app/cookwithme"`

## Architecture

### Routing (Expo Router — file-based)
All screens live in `app/`. The entry gate is `app/index.tsx`, which immediately redirects based on Zustand auth state:
- Not authenticated → `/(auth)/welcome`
- Authenticated, no onboarding → `/(auth)/onboarding`
- Fully authenticated → `/(tabs)`

Layout groups:
- `(auth)/` — welcome, sign-in, onboarding (no tabs)
- `(tabs)/` — main 5-tab navigation (Explore, Search, Live, Saved, Profile)
- `session/[id]`, `session/create` — modal presentation (slide from bottom)
- `recipe/[id]`, `cuisine/[code]`, `cuisine/dish/[id]`, `messages/`, `profile/[id]` — stack push
- `challenge/index` — weekly challenge details screen
- `schedule/index` — personal timeline with hosting & participating sessions
- `cook/register` — cook onboarding/profile creation flow

### State Management (Zustand)
Single store at `src/store/index.ts`. Holds auth state (`isAuthenticated`, `hasCompletedOnboarding`, `currentUser`) plus all data arrays (`sessions`, `recipes`, `notifications`) and toggle actions. Data is seeded from `src/constants/mockData.ts` at init, with optional Supabase sync when available.

**Persistence layers (localStorage):**
- `cwm-auth` — auth state (currentUser, isAuthenticated, hasCompletedOnboarding)
- `cwm-schedule` — schedule state (registeredSessionIds, pendingRegistrationSyncIds)

**Key store slices:**
- **Auth:** `setCurrentUser`, `setAuthenticated`, `completeOnboarding`, `signOut`
- **Schedule:** `registerForSession`, `unregisterFromSession`, `syncPendingRegistrations`, `hydrateUserScheduleFromDB` — registration persists locally and attempts DB sync via `SessionsAPI`; pending syncs are tracked in `pendingRegistrationSyncIds`
- **Cook profile:** `updateCookProfile` — updates `cookTags`, `presentedCuisines`, `spotlightSessionTopics`, `spotlightRecipeNames`, sets `isDiscoverableCook: true` and role to `'both'`
- **Session creation:** `createSessionAsCurrentUser` — builds a new `Session` from `CreateSessionInput`, adds to store `sessions` array, and syncs to DB via `SessionsAPI`
- **Social:** `toggleFollow`, `toggleSaveSession`, `toggleSaveRecipe`, `toggleChallengeEntry`

### Design System
**All design tokens live in `src/constants/theme.ts`** — always import from there, never hardcode values.

- **Colors:** Dark-first warm palette. Key values: bg `#0d0b08`, surface `#141210`, card `#1a1714`, saffron `#f4a435` (primary), turmeric `#e8891a`, chili `#e03e2d`, herb `#5a9e6f`, sky `#4a90c4`
- **Typography:** Two families — `PlayfairDisplay` (Display scale, serif, for headlines) and `DMSans` (Heading/Body/Label scales, sans-serif). Fonts are loaded in `app/_layout.tsx` via `useFonts()`. The null-guard was intentionally removed — the app renders immediately with system fonts as fallback while custom fonts load.
- **Gradients:** Pre-defined gradient arrays in `Colors.gradient.*` for use with `expo-linear-gradient`

### Reusable Components
- `src/components/ui/` — `Button` (5 variants: primary/secondary/ghost/danger/outline), `Avatar` (with verified badge), `Badge` (8 variants: live/scheduled/replay/skill/tag/challenge/verified/cuisine)
- `src/components/session/SessionCard.tsx` — 3 layout variants: `featured` (large hero), `compact` (horizontal thumbnail), `list` (full-width row)
- `src/components/home/` — `CookCard`, `SectionHeader`, `TrendingDishItem`, `WeeklyChallengeBanner`
- `src/components/recipe/` — `RecipeCard`, `IngredientRow`, `StepItem`
- `src/components/profile/` — `ProfileHeader`, `ProfileStats`, `FollowButton`

### Hooks
`src/hooks/` — custom hooks for data access and business logic:
- `useAuthFlow` — authentication state and flow management
- `useRecipes`, `useSearch`, `useSession`, `useSessions` — data fetching/filtering hooks
- `useTimeUntil` — countdown formatting for upcoming sessions

### Types
`src/types/index.ts` — full TypeScript definitions for `User` (with optional cook fields: `cookTags`, `presentedCuisines`, `spotlightSessionTopics`, `spotlightRecipeNames`, `isDiscoverableCook`), `Session`, `Recipe`, `Ingredient`, `Notification`, `CreateSessionInput`.

### Key Dependencies & Their Quirks
- **Reanimated v4:** Requires both `react-native-reanimated` AND `react-native-worklets`. The babel plugin `'react-native-reanimated/plugin'` must stay last in `babel.config.js`.
- **NativeWind:** Installed and configured (`babel-preset-expo` with `jsxImportSource: 'nativewind'`, `tailwind.config.js` present) but most screens currently use manual `StyleSheet` objects. Either approach works — don't mix inline Tailwind className strings with StyleSheet on the same element.
- **expo-image:** Used instead of React Native's `<Image>` throughout for better performance/caching.
- **react-dom version:** Must match `react` version exactly. If you see "Incompatible React versions" errors on web, run `npm install react-dom@<same-version-as-react> --legacy-peer-deps`.

### Mock Data
`src/constants/mockData.ts` contains 6 hosts (JP, MX, IN, LB, ET, IT), 6 sessions (1 live, 4 scheduled, 1 replay), 3 full recipes with cultural stories, cuisine dishes, a weekly challenge (Peruvian Ceviche 🇵🇪), and `COOK_PROFILE_TAGS` (24 tags: Street Food, Family Recipes, Date Night, Holiday Specials, Quick Meals, Budget Friendly, Comfort Food, Fine Dining, Meal Prep, Healthy, High Protein, Vegetarian, Vegan, Gluten Free, Seafood Expert, Pasta Master, Baking Lover, Spicy Food, Fusion Cuisine, Traditional, Beginner Friendly, Kids Friendly, Party Plating, Farm To Table). IDs follow the pattern `host-1`, `session-1`, `recipe-1`.

`src/constants/cuisineDishes.ts` contains extended dish data for the cuisine explorer screens.

### API Layer (Supabase — optional)
`src/api/` contains thin Supabase wrappers. The app works fully offline with mock data — API calls fail gracefully and the store tracks pending syncs.

- `client.ts` — Supabase client init
- `sessions.ts` — `registerParticipant`, `unregisterParticipant`, `getRegisteredSessionIds`, `createSession`
- `users.ts` — `updateProfile` (used by cook registration)
- `auth.ts`, `recipes.ts`, `agora.ts` — placeholder stubs

### Key Screens

- **Home / Explore** (`app/(tabs)/index.tsx`) — Feed mode toggle (All / Following), Weekly Challenge banner, Discover Cooks carousel (dynamically sourced from session hosts + registered cooks + current user), CTA for non-discoverable users to become a cook
- **Live** (`app/(tabs)/live.tsx`) — Live & upcoming sessions with All / Following filter, Create Session CTA (routes to cook registration or session creation based on user role)
- **Profile** (`app/(tabs)/profile.tsx`) — Current user profile with "My Schedule" shortcut (shows upcoming count), smart CTA ("Become a Cook" vs "+ Host Session")
- **Public Profile** (`app/profile/[id].tsx`) — Dynamic cook data from multiple sources (mock hosts, session hosts, current user), renders cookTags, cuisines, spotlight recipes/sessions
- **Schedule** (`app/schedule/index.tsx`) — Stats card (upcoming/participating/hosting), color-coded timeline, Unregister buttons, pending sync banner
- **Session Detail** (`app/session/[id].tsx`) — Registration flow with store persistence and DB sync, "View In Schedule" post-registration
- **Session Create** (`app/session/create.tsx`) — 4-step form (Basic Info, Details, Ingredients, Schedule) with validation, store + DB persistence
- **Cook Register** (`app/cook/register.tsx`) — Onboarding form with bio, avatar, 24 selectable tags, 12 cuisine countries, showcase fields
- **Challenge** (`app/challenge/index.tsx`) — Weekly challenge details with entry/exit flow

### Not Yet Implemented
- Backend auth: Firebase Auth (see `/Users/omerbensaraf/Downloads/flavors-architecture.html` for the full schema)
- Live video: Agora.io SDK (placeholder in `app/session/live.tsx`)
- Onboarding screen (`app/(auth)/onboarding/`) — referenced in router gate but not built
