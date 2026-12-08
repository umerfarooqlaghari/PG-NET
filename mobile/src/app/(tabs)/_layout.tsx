import { Tabs, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { colors } from '@/theme';

function tabIcon(name: IconName) {
  return ({ focused }: { focused: boolean }) => (
    <Icon
      name={name}
      size={24}
      color={focused ? colors.navy : colors.muted}
      filled={focused && name === 'home'}
    />
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  // Fixed height so the custom font's labels never clip (Android, iOS and web).
  const bottom = Math.max(insets.bottom, 10);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.navy,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 58 + bottom,
          paddingTop: 8,
          paddingBottom: bottom,
        },
        // Own label component: the default label clips this font's descenders.
        tabBarLabel: ({ focused, children }) => (
          <Txt size={11} weight={focused ? 800 : 600} color={focused ? colors.navy : colors.muted} lineHeight={15}>
            {children}
          </Txt>
        ),
        sceneStyle: { backgroundColor: colors.white },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: tabIcon('home') }} />
      <Tabs.Screen name="shop" options={{ title: 'Shop', tabBarIcon: tabIcon('bag') }} />
      <Tabs.Screen name="consult" options={{ title: 'Consult', tabBarIcon: tabIcon('briefcase') }} />
      <Tabs.Screen
        name="activity"
        options={{ title: 'Activity', tabBarIcon: tabIcon('activity') }}
        listeners={{
          // In the design, Activity opens the live job screen full-screen.
          tabPress: (e) => {
            e.preventDefault();
            router.push('/tracking');
          },
        }}
      />
      <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: tabIcon('user') }} />
    </Tabs>
  );
}
