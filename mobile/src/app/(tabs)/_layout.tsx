import { Tabs } from 'expo-router';
import type { BottomTabBarProps } from 'expo-router/tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Tap } from '@/components/ui';
import type { AgentContext } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

const TABS: Record<string, { label: string; icon: IconName; ctx: AgentContext }> = {
  home: { label: 'Home', icon: 'home', ctx: 'home' },
  shop: { label: 'Shop', icon: 'bag', ctx: 'shop' },
  consult: { label: 'Consult', icon: 'briefcase', ctx: 'consult' },
  activity: { label: 'Activity', icon: 'calendar', ctx: 'activity' },
  account: { label: 'Account', icon: 'user', ctx: 'account' },
};
const LEFT = ['home', 'shop'];
const RIGHT = ['consult', 'activity'];

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.white } }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="shop" />
      <Tabs.Screen name="consult" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="account" />
    </Tabs>
  );
}

/** Floating tab bar with the agent button raised in the middle. */
function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { openAgent } = useApp();
  const current = state.routes[state.index]?.name ?? 'home';

  const tab = (name: string) => {
    const t = TABS[name];
    const on = current === name;
    const route = state.routes.find((r) => r.name === name);
    return (
      <Tap
        key={name}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={t.label}
        onPress={() => route && navigateToTab(route.key)}
        style={{ flex: 1, height: 60, alignItems: 'center', justifyContent: 'center', gap: 3 }}
      >
        <Icon name={t.icon} size={23} color={on ? colors.tealDark : colors.muted} strokeWidth={on ? 2.4 : 2} />
        <Txt size={11} weight={on ? 800 : 600} color={on ? colors.tealDark : colors.muted}>{t.label}</Txt>
        <View style={{ width: 16, height: 3, borderRadius: 2, backgroundColor: on ? colors.teal : 'transparent' }} />
      </Tap>
    );
  };

  return (
    <View
      style={{
        position: 'absolute',
        left: 12,
        right: 12,
        bottom: Math.max(insets.bottom, 12) + 4,
        height: 72,
        borderRadius: 26,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 4,
        shadowColor: colors.navy,
        shadowOpacity: 0.16,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 14 },
        elevation: 12,
      }}
    >
      {LEFT.map(tab)}
      <Tap
        onPress={() => openAgent(TABS[current]?.ctx ?? 'home')}
        accessibilityRole="button"
        accessibilityLabel="Open the AI agent"
        style={{
          width: 62,
          height: 62,
          marginTop: -36,
          borderRadius: 22,
          backgroundColor: colors.navy,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 5,
          borderColor: colors.white,
          shadowColor: colors.navy,
          shadowOpacity: 0.35,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 10 },
          elevation: 10,
        }}
      >
        <Icon name="agent" size={28} color={colors.teal} strokeWidth={1.9} />
      </Tap>
      {RIGHT.map(tab)}
    </View>
  );
}
