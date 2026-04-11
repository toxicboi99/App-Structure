import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NativeWebShell } from './src/components/NativeWebShell';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor="#FFFFFF" style="dark" translucent={false} />
      <View style={styles.container}>
        <NativeWebShell
          accentColor="#22C1FF"
          brandName="ZippyPair"
          defaultUrl="http://zippypair.online/"
          logoSource={require('./assets/ZippyPair.png')}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
