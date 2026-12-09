import { Tabs } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useVals } from '@/proto';
import { C, Ic, T, Tap } from '@/proto/ui';

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: '#fff' } }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="shop" />
      <Tabs.Screen name="consult" />
      <Tabs.Screen name="bookings" />
    </Tabs>
  );
}

/** Floating tab bar: the active tab grows into a teal pill, the assistant sits in the middle. */
function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const current = state.routes[state.index]?.name ?? 'home';
  const tabs = useVals(current).tabs;
  const keyFor = (label: string) => state.routes.find((r) => r.name === label.toLowerCase())?.key;
  return (
    <View style={{ position: 'absolute', left: 14, right: 14, bottom: Math.max(insets.bottom, 12) + 6, height: 66, padding: 7, borderRadius: 33, backgroundColor: C.white, flexDirection: 'row', alignItems: 'center', gap: 4, shadowColor: C.navy, shadowOpacity: 0.16, shadowRadius: 22, shadowOffset: { width: 0, height: 12 }, elevation: 12 }}>
      {tabs.items.map((t: any) => {
        if (t.isAgent) return (
          <Tap key="agent" onPress={t.go} label="Assistant" style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}>
            <Ic d={t.icon} size={24} color={C.tealBright} />
          </Tap>
        );
        const on = t.cls.indexOf('on') >= 0;
        const key = keyFor(t.label);
        return (
          <Tap key={t.label} onPress={() => key && navigateToTab(key)} label={t.label} accessibilityRole="tab" accessibilityState={{ selected: on }} style={{ flex: on ? 1.9 : 1, height: 52, borderRadius: 26, backgroundColor: on ? C.tealLight : 'transparent', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            <Ic d={t.icon} color={on ? C.tealDark : '#7D8F9A'} />
            {on ? <T s={12} w={500} c={C.tealDark}>{t.label}</T> : null}
            {t.hasBadge ? <View style={{ position: 'absolute', top: 10, right: on ? 14 : 18, width: 8, height: 8, borderRadius: 4, backgroundColor: C.teal, borderWidth: 2, borderColor: C.white }} /> : null}
          </Tap>
        );
      })}
    </View>
  );
}
