import '@expo/metro-runtime';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useFonts } from '@expo-google-fonts/manrope/useFonts';
import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_600SemiBold } from '@expo-google-fonts/manrope/600SemiBold';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { ProfileProvider } from './src/context/ProfileContext';
import { AppNavigator } from './src/navigation/AppNavigator';
import { colors, fonts } from './src/theme/colors';
import { WebAccessibility } from './src/components/WebAccessibility';
import { FeedbackProvider } from './src/context/FeedbackContext';
import { BrandLogo } from './src/components/BrandLogo';
import { MotionProvider } from './src/components/Motion';

export default function App() {
  const [loaded] = useFonts({
    [fonts.regular]: Manrope_400Regular,
    [fonts.medium]: Manrope_500Medium,
    [fonts.semibold]: Manrope_600SemiBold,
    [fonts.bold]: Manrope_700Bold
  });
  return <SafeAreaProvider>
    <WebAccessibility />
    <StatusBar style="light" />
    <MotionProvider>
      {loaded ? <AuthProvider>
        <ProfileProvider>
          <FeedbackProvider><AppNavigator /></FeedbackProvider>
        </ProfileProvider>
      </AuthProvider> : <View style={styles.loading}>
        <BrandLogo size={72} /><ActivityIndicator size="large" color={colors.primary} />
      </View>}
    </MotionProvider>
  </SafeAreaProvider>;
}

const styles = StyleSheet.create({ loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 28, backgroundColor: colors.background } });
