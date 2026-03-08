# NearShare - React Native Mobile App

A mobile app for the NearShare rental platform built with **React Native**, **Tailwind CSS** (via theme-based styling), and **JavaScript**. The UI matches the provided designs exactly.

## Features

- **Full Navigation** - All screens connected with proper navigation flow
- **Dark / Light Mode** - Toggle button on Home and Sign Up screens
- **Screens Included:**
  - Login & Sign Up (auth flow)
  - Home (categories, nearby items, search)
  - Add Item (list new items)
  - My Items (manage listed items)
  - My Bookings (active bookings & history)
  - Profile (stats, settings, sign out)
  - Notifications
  - Item Detail
  - Booking Calendar

## Tech Stack

- React Native (Expo)
- React Navigation (Stack + Bottom Tabs)
- JavaScript
- Tailwind-inspired theme (colors, spacing from designs)

## Run the App

### Option A: Development Build (Recommended – no Expo Go version mismatch)

1. **Build the development APK** (one-time setup):
   ```bash
   npx eas login          # Log in to Expo account (create one at expo.dev)
   npm run build:preview:android
   ```
2. Download the APK from the link EAS provides and install on your device.
3. Start the dev server and connect:
   ```bash
   npm start
   ```
4. Scan the QR code with your custom app (or shake device → enter URL).

### Option B: Expo Go (requires matching SDK version)

```bash
npm start
```
- Press `a` for Android emulator
- Press `w` for web
- Scan QR code with Expo Go on your phone

## Project Structure

```
nearshare-app/
├── App.js                 # Root, navigation, providers
├── src/
│   ├── components/        # Icon, IconButton
│   ├── context/           # ThemeContext, AuthContext
│   ├── screens/           # All screen components
│   ├── theme.js           # Colors, theme tokens
```
