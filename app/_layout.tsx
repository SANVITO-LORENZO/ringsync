import { Stack } from 'expo-router';
import { LanguageProvider } from './LanguageContext';
import { CycleProvider } from './CycleContext';

export default function RootLayout() {
  return (
    <LanguageProvider>
      <CycleProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="privacy" />
          <Stack.Screen name="terms" />
        </Stack>
      </CycleProvider>
    </LanguageProvider>
  );
}