# Expo Android Steps

This project is now set up as an **Expo managed app**.

## What is already configured

- Expo SDK 55 is installed
- `react-native-webview` is installed
- `app.json` is configured for `ZippyPair`
- `eas.json` includes:
  - `preview` profile for `.apk`
  - `production` profile for `.aab`
- Android cleartext traffic is enabled through `expo-build-properties` because the app currently loads:

`http://zippypair.online/`

## Run the app with Expo

From the project folder:

```powershell
cd C:\Users\DELL\Desktop\app structure
npm start
```

or:

```powershell
npx expo start
```

Then:

- press `a` to open Android Emulator
- or scan the QR code with Expo Go on your Android phone

## If you use a real Android phone

1. Install **Expo Go** from the Play Store.
2. Make sure the phone and laptop are on the same Wi-Fi.
3. Run:

```powershell
npx expo start
```

4. Scan the QR code from Expo Go.

## Build APK with Expo EAS

Use this for testing or direct install on Android devices.

1. Log in to Expo:

```powershell
npx eas-cli@latest login
```

2. Configure EAS if prompted:

```powershell
npx eas-cli@latest build:configure
```

3. Build the APK using the `preview` profile:

```powershell
npx eas-cli@latest build --platform android --profile preview
```

Result:

- EAS will generate an **APK**
- you will get a download link when the cloud build finishes

## Build AAB with Expo EAS

Use this for Google Play Store upload.

```powershell
npx eas-cli@latest build --platform android --profile production
```

Result:

- EAS will generate an **AAB**
- this is the file format expected by Google Play

## What the profiles mean

These are already configured in `eas.json`:

- `preview`
  - internal distribution
  - Android build type `apk`
- `production`
  - Android build type `app-bundle`
  - outputs `.aab`

## Important note about your website URL

Your app is currently pointing to:

`http://zippypair.online/`

That is plain HTTP, not HTTPS.

Expo Android builds normally need cleartext traffic enabled for that case, and this project already has that setting in `app.json` via:

- `expo-build-properties`
- `android.usesCleartextTraffic = true`

If your website supports HTTPS, it is better to change the URL in `App.tsx` to:

```tsx
defaultUrl="https://zippypair.online/"
```

## Quick commands

Run locally:

```powershell
npm start
```

Build APK:

```powershell
npx eas-cli@latest build --platform android --profile preview
```

Build AAB:

```powershell
npx eas-cli@latest build --platform android --profile production
```
