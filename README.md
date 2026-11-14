# RentSync

A boarding-house / rental property management app built with **Expo + React Native**.
It covers the full 10-screen flow: onboarding, login, dashboard, rooms, room details,
tenants, payments, add payment, reports and profile — all wired to a shared mock data
store so every screen shows consistent data and new payments appear everywhere at once.

## Stack

| Concern        | Library                                   |
| -------------- | ----------------------------------------- |
| Runtime        | Expo SDK 58, React Native 0.88, React 19  |
| Navigation     | Expo Router (file-based, typed routes)    |
| Styling        | NativeWind v4 (Tailwind CSS 3.4)          |
| Icons          | lucide-react-native                       |
| State          | Zustand + `persist` (AsyncStorage)        |
| Images         | expo-image                                |

## Getting started

```bash
npm install
npx expo start
```

Then press `w` for the web preview, `a` for an Android emulator, `i` for an iOS simulator,
or scan the QR code with **Expo Go** on a device. No native modules outside Expo Go's
bundle are used, so no development build is required.

Useful scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npm run doctor      # expo-doctor
```

## Demo login

The login screen is pre-filled with a demo account. Any valid-looking email with a
password of 4+ characters signs in, as does **Continue with Google**. Turn off
**Remember me** to drop the session on the next launch.

## Project layout

```
src/
  app/                 Expo Router routes
    _layout.tsx        root stack (welcome, login, (app))
    welcome.tsx        1. Onboarding            → redirects to / when signed in
    login.tsx          2. Login                 → redirects to / when signed in
    (app)/
      _layout.tsx      auth gate: redirects to /welcome when signed out
      (tabs)/          bottom tab bar (custom TabBar with centre "+" button)
        index.tsx      3. Home / dashboard      (/)
        rooms.tsx      4. Room list             (/rooms)
        payments.tsx   7. Payments, by month    (/payments)
        reports.tsx    9. Reports / analytics   (/reports)
        profile.tsx    10. Profile & settings   (/profile)
      room/[id].tsx    5. Room details          (/room/A-01)
      tenants.tsx      6. Tenant directory      (/tenants)
      payment/new.tsx  8. Add payment form      (/payment/new, modal)
  components/          reusable UI (cards, chips, sheets, chart, tab bar…)
  store/               Zustand stores (auth + app data)
  data/mock.ts         generated mock dataset (24 rooms, 20 tenants, 6 months of payments)
  types/               shared TypeScript types
  utils/format.ts      currency / date helpers
```

## How the data works

- `src/data/mock.ts` generates rooms, tenants and payments **relative to the current
  month**, so the dashboard always looks live.
- `useAppStore` holds the data and exposes `addPayment`, `setRoomStatus` and
  `resetDemoData`. Saving a payment replaces any open (pending/overdue) bill for the same
  tenant and period, and the Home, Payments, Room Details and Reports screens update
  immediately.
- Both stores persist to AsyncStorage. **Profile → Reset Demo Data** restores the sample
  dataset.
