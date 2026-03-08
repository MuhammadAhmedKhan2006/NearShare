# NearShare - React Native Mobile App

A **mobile app** for the NearShare rental platform built with React Native and Expo. Designed for **Android** (and iOS).

## Features

- Full navigation, dark/light mode
- Login, Sign Up, Home, Add Item, My Items, My Bookings, Profile, Notifications

## Run on Android

### Option 1: Android Studio Emulator

1. Install **Android Studio** and set up an Android emulator.
2. Open terminal in the project folder:
   ```bash
   cd nearshare-app
   npm install
   npm start
   ```
3. Press **`a`** to open on the Android emulator.

### Option 2: Physical Android Device (Expo Go)

1. Install **Expo Go** from the Play Store.
2. Run:
   ```bash
   cd nearshare-app
   npm install
   npm start
   ```
3. Scan the QR code with Expo Go.

### Option 3: Custom APK (Development Build)

```bash
npx eas-cli login
npx eas-cli build --profile preview --platform android
```

Install the APK from the download link EAS provides.

## Quick Start

```bash
cd nearshare-app
npm install
npm start
```

Then press **`a`** for Android emulator.

## Project Structure (for GitHub)

```
nearshare-app/
├── App.js
├── app.json
├── eas.json
├── index.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   └── ...
└── src/
    ├── components/
    ├── context/
    ├── screens/
    └── theme.js
```

**Excluded by .gitignore:** `node_modules/`, `.expo/`, `web-build/`, `dist/`
