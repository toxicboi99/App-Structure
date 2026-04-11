# Native-feeling React Native WebView Shell

This workspace now contains a small Expo-managed React Native example that:

- lets the user type a website URL
- loads that URL inside a `WebView`
- shows an animated branded splash overlay while the site is loading
- fades the splash away once the page is ready so the transition feels native

The current app entry is preconfigured for `http://zippypair.online/` and uses `assets/ZippyPair.png` as the splash/logo asset.

## Run with Expo

```bash
npm start
```

For Android APK and AAB steps, see `ANDROID_BUILD_STEPS.md`.

## Files

- `App.tsx` wires the example into a simple app entry
- `src/components/NativeWebShell.tsx` contains the reusable component

## Main dependency

```bash
npm install react-native-webview
```

or

```bash
yarn add react-native-webview
```

## Swap in your own logo

Pass a `logoSource` prop to `NativeWebShell`:

```tsx
<NativeWebShell
  brandName="Your Brand"
  defaultUrl="https://your-site.com"
  logoSource={require('./assets/logo.png')}
/>
```

If you do not provide `logoSource`, the component renders an animated lettermark based on `brandName`.
