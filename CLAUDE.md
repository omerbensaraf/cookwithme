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

### State Management (Zustand)
Single store at `src/store/index.ts`. Holds auth state (`isAuthenticated`, `hasCompletedOnboarding`, `currentUser`) plus all data arrays (`sessions`, `recipes`, `notifications`) and toggle actions. No backend yet — all data is seeded from `src/constants/mockData.ts`. The store is designed for Firebase Auth + Supabase when the backend is wired up.

### Design System
**All design tokens live in `src/constants/theme.ts`** — always import from there, never hardcode values.

- **Colors:** Dark-first warm palette. Key values: bg `#0d0b08`, surface `#141210`, card `#1a1714`, saffron `#f4a435` (primary), turmeric `#e8891a`, chili `#e03e2d`, herb `#5a9e6f`, sky `#4a90c4`
- **Typography:** Two families — `PlayfairDisplay` (Display scale, serif, for headlines) and `DMSans` (Heading/Body/Label scales, sans-serif). Fonts are loaded in `app/_layout.tsx` via `useFonts()`. The null-guard was intentionally removed — the app renders immediately with system fonts as fallback while custom fonts load.
- **Gradients:** Pre-defined gradient arrays in `Colors.gradient.*` for use with `expo-linear-gradient`

### Reusable Components
- `src/components/ui/` — `Button` (5 variants: primary/secondary/ghost/danger/outline), `Avatar` (with verified badge), `Badge` (8 variants: live/scheduled/replay/skill/tag/challenge/verified/cuisine)
- `src/components/session/SessionCard.tsx` — 3 layout variants: `featured` (large hero), `compact` (horizontal thumbnail), `list` (full-width row)

### Key Dependencies & Their Quirks
- **Reanimated v4:** Requires both `react-native-reanimated` AND `react-native-worklets`. The babel plugin `'react-native-reanimated/plugin'` must stay last in `babel.config.js`.
- **NativeWind:** Installed and configured (`babel-preset-expo` with `jsxImportSource: 'nativewind'`, `tailwind.config.js` present) but most screens currently use manual `StyleSheet` objects. Either approach works — don't mix inline Tailwind className strings with StyleSheet on the same element.
- **expo-image:** Used instead of React Native's `<Image>` throughout for better performance/caching.
- **react-dom version:** Must match `react` version exactly. If you see "Incompatible React versions" errors on web, run `npm install react-dom@<same-version-as-react> --legacy-peer-deps`.

### Mock Data
`src/constants/mockData.ts` contains 6 hosts (JP, MX, IN, LB, ET, IT), 6 sessions (1 live, 4 scheduled, 1 replay), 3 full recipes with cultural stories, cuisine dishes, and a weekly challenge (Peruvian Ceviche 🇵🇪). IDs follow the pattern `host-1`, `session-1`, `recipe-1`.

`src/constants/cuisineDishes.ts` contains extended dish data for the cuisine explorer screens.

### Not Yet Implemented
- Backend: Firebase Auth + Supabase (see `/Users/omerbensaraf/Downloads/flavors-architecture.html` for the full schema)
- Live video: Agora.io SDK (placeholder in `app/session/live.tsx`)
- Empty directories ready for expansion: `src/hooks/`, `src/api/`, `src/components/home/`, `src/components/recipe/`, `src/components/profile/`
- Onboarding screen (`app/(auth)/onboarding/`) — referenced in router gate but not built
