# Cook With Me

Cook With Me is an Expo + React Native app for exploring world cuisines, joining live cooking sessions, and discovering cultural stories behind dishes.

## Features

- Expo Router based navigation
- Auth and onboarding flow
- Tab navigation: Explore, Search, Live, Saved, Profile
- Session details, live session UI, and replays
- Recipe detail pages with ingredients and steps
- Explore Cuisines flow with top dishes, stories, facts, and photos
- Local app state with Zustand

## Tech Stack

- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript
- Zustand

## Project Structure

```text
app/                # Routes and screens (Expo Router)
src/components/     # UI + feature components
src/constants/      # Theme and mock data
src/store/          # Zustand app store
src/types/          # Shared TypeScript types
src/utils/          # Format and helper utilities
```

## Prerequisites

- Node.js 20.19.4+ recommended
- npm (or yarn)
- Expo Go app on iPhone/Android for device testing

## Install

```bash
npm install
```

## Run

Start dev server:

```bash
npx expo start
```

Start with tunnel (best for real device testing):

```bash
npx expo start --tunnel --clear
```

Web:

```bash
npx expo start --web
```

## Run on iPhone (Expo Go)

1. Install **Expo Go** from the App Store.
2. Run:

```bash
npx expo start --tunnel --clear
```

3. Scan the QR code from terminal using Expo Go.

If it does not load:

- Fully close Expo Go and reopen
- Restart with `--clear --tunnel`
- Confirm Node version is `20.19.4+`

## Type Check

```bash
npx tsc --noEmit
```

## Git

Initial push example:

```bash
git remote add origin https://github.com/omerbensaraf/cookwithme.git
git push -u origin master
```
