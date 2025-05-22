import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { SplashScreen } from 'expo-router'
import { useFrameworkReady } from '../hooks/useFrameworkReady';
import { HymnsProvider } from '../Store/Contexts/HymnsContext';

export default function RootLayout() {
  useFrameworkReady();
  const [fontsLoaded, fontError] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <HymnsProvider>
      <Stack screenOptions={{
        headerStyle: {
          backgroundColor: '#1a1b4b',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontFamily: 'Inter-SemiBold',
        },
        headerTitleAlign: 'center',
      }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </HymnsProvider>
  );
}
