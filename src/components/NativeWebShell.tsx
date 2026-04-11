import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

type NativeWebShellProps = {
  accentColor?: string;
  brandName?: string;
  defaultUrl?: string;
  logoSource?: ImageSourcePropType;
  overlayColor?: string;
};

const FALLBACK_URL = 'https://example.com';

const normalizeUrl = (value: string) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return null;
  }

  if (/^[a-z][a-z\d+\-.]*:\/\//i.test(trimmedValue)) {
    return trimmedValue;
  }

  return `https://${trimmedValue}`;
};

export function NativeWebShell({
  accentColor = '#5EEAD4',
  brandName = 'Nimbus',
  defaultUrl = FALLBACK_URL,
  logoSource,
  overlayColor = '#081120',
}: NativeWebShellProps) {
  const sourceUrl = useMemo(
    () => normalizeUrl(defaultUrl) ?? FALLBACK_URL,
    [defaultUrl],
  );
  const [showSplash, setShowSplash] = useState(true);
  const [hasLoadedFirstPage, setHasLoadedFirstPage] = useState(false);

  const overlayOpacity = useRef(new Animated.Value(1)).current;
  const webOpacity = useRef(new Animated.Value(0)).current;
  const spinValue = useRef(new Animated.Value(0)).current;
  const glowValue = useRef(new Animated.Value(0.92)).current;

  useEffect(() => {
    const spinAnimation = Animated.loop(
      Animated.timing(spinValue, {
        duration: 2200,
        easing: Easing.inOut(Easing.cubic),
        toValue: 1,
        useNativeDriver: true,
      }),
    );
    const glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(glowValue, {
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          toValue: 1.06,
          useNativeDriver: true,
        }),
        Animated.timing(glowValue, {
          duration: 850,
          easing: Easing.inOut(Easing.quad),
          toValue: 0.92,
          useNativeDriver: true,
        }),
      ]),
    );

    spinAnimation.start();
    glowAnimation.start();

    return () => {
      spinAnimation.stop();
      glowAnimation.stop();
    };
  }, [glowValue, spinValue]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const revealContent = () => {
    if (hasLoadedFirstPage) {
      return;
    }

    Animated.parallel([
      Animated.timing(overlayOpacity, {
        duration: 450,
        easing: Easing.out(Easing.cubic),
        toValue: 0,
        useNativeDriver: true,
      }),
      Animated.timing(webOpacity, {
        duration: 380,
        easing: Easing.out(Easing.cubic),
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setShowSplash(false);
        setHasLoadedFirstPage(true);
      }
    });
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
      <View style={styles.webContainer}>
        <Animated.View style={[styles.webLayer, { opacity: webOpacity }]}>
          <WebView
            originWhitelist={['*']}
            onLoadEnd={revealContent}
            setSupportMultipleWindows={false}
            sharedCookiesEnabled
            source={{ uri: sourceUrl }}
            style={styles.webview}
          />
        </Animated.View>

        {showSplash ? (
          <Animated.View
            style={[
              styles.splashOverlay,
              {
                backgroundColor: overlayColor,
                opacity: overlayOpacity,
              },
            ]}
          >
            <Animated.View
              style={[
                styles.logoWrapper,
                {
                  borderColor: `${accentColor}55`,
                  transform: [{ rotate: spin }, { scale: glowValue }],
                },
              ]}
            >
              <Animated.View
                style={[
                  styles.logoCore,
                  {
                    backgroundColor: accentColor,
                    transform: [{ scale: glowValue }],
                  },
                ]}
              >
                {logoSource ? (
                  <Image source={logoSource} style={styles.logoImage} />
                ) : (
                  <Text style={styles.logoText}>
                    {brandName.trim().charAt(0).toUpperCase() || 'N'}
                  </Text>
                )}
              </Animated.View>
            </Animated.View>

            <Text style={styles.brandName}>{brandName}</Text>
          </Animated.View>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  brandName: {
    color: '#F8FAFC',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  safeArea: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  logoCore: {
    alignItems: 'center',
    borderRadius: 34,
    height: 68,
    justifyContent: 'center',
    width: 68,
  },
  logoImage: {
    height: 36,
    resizeMode: 'contain',
    width: 36,
  },
  logoText: {
    color: '#081120',
    fontSize: 28,
    fontWeight: '900',
  },
  logoWrapper: {
    alignItems: 'center',
    borderRadius: 58,
    borderWidth: 2,
    height: 116,
    justifyContent: 'center',
    marginBottom: 24,
    width: 116,
  },
  splashOverlay: {
    alignItems: 'center',
    bottom: 0,
    justifyContent: 'center',
    left: 0,
    paddingHorizontal: 32,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  webContainer: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  webLayer: {
    flex: 1,
  },
  webview: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
});
