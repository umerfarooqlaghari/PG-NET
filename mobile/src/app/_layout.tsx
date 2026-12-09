import { useEffect } from 'react';
import { View } from 'react-native';
import { Stack, router } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Lexend_300Light, Lexend_400Regular, Lexend_500Medium, Lexend_600SemiBold, Lexend_700Bold } from '@expo-google-fonts/lexend';
import { store } from '@/proto';
import { Overlays } from '@/proto/chrome';

const TABS = ['home', 'shop', 'consult', 'bookings'];
const path = (n: string) => (TABS.indexOf(n) >= 0 ? `/(tabs)/${n}` : n === 'auth' ? '/login' : n === 'splash' ? '/' : `/${n}`);
const href = (n: string, p: Record<string, string> = {}) => ({ pathname: path(n), params: p }) as any;

// Connect the store's navigation calls to Expo Router.
store.nav = {
  push: (n, p) => router.push(href(n, p)),
  replace: (n, p) => router.replace(href(n, p)),
  back: () => (router.canGoBack() ? router.back() : router.replace(href('home'))),
  reset: (list) => {
    if (router.canDismiss()) router.dismissAll();
    let rest = list.slice(1);
    if (list[0].n === 'home' && rest[0] && TABS.indexOf(rest[0].n) >= 0) { router.replace(href(rest[0].n)); rest = rest.slice(1); }
    else router.replace(href(list[0].n, list[0].p));
    rest.forEach((r) => router.push(href(r.n, r.p)));
  },
};

export default function RootLayout() {
  const [loaded] = useFonts({ Lexend_300Light, Lexend_400Regular, Lexend_500Medium, Lexend_600SemiBold, Lexend_700Bold });
  useEffect(() => { store.start(); }, []);
  if (!loaded) return <View style={{ flex: 1, backgroundColor: '#0F2A3D' }} />;
  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#fff' }, animation: 'slide_from_right' }}>
          <Stack.Screen name="index" options={{ animation: 'fade' }} />
          <Stack.Screen name="onboarding" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="login" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="(tabs)" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="agent" options={{ animation: 'slide_from_bottom' }} />
          <Stack.Screen name="sosmatch" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="success" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="call" options={{ animation: 'fade', gestureEnabled: false }} />
        </Stack>
        <Overlays />
      </View>
    </SafeAreaProvider>
  );
}
