import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Txt } from '@/components/Txt';
import { Dots, Float } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

/** Splash: brand mark, then the walkthrough (or straight into the app when signed in). */
export default function Splash() {
  const { signedIn } = useApp();
  const next = () => router.replace(signedIn ? '/home' : '/onboarding');

  useEffect(() => {
    const t = setTimeout(next, 2200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Pressable onPress={next} accessibilityLabel="Start PG NET" style={styles.root}>
      <StatusBar style="light" />
      <View style={[styles.circle, { width: 520, height: 520, backgroundColor: colors.navySoft, right: -280, top: -200 }]} />
      <View style={[styles.circle, { width: 320, height: 320, backgroundColor: colors.teal, left: -170, bottom: -130 }]} />
      <Float>
        <View style={styles.logo}>
          <Txt size={34} weight={800} color={colors.white} style={{ letterSpacing: -1.2 }}>PG</Txt>
        </View>
      </Float>
      <Txt size={46} weight={800} color={colors.white}>PG NET</Txt>
      <Txt size={16} weight={600} color={colors.tealBright} align="center">Professional services, wherever you are</Txt>
      <View style={{ position: 'absolute', bottom: 70 }}>
        <Dots color={colors.tealBright} size={8} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center', gap: 18, overflow: 'hidden', paddingHorizontal: 24 },
  circle: { position: 'absolute', borderRadius: 999 },
  logo: { width: 92, height: 92, borderRadius: 28, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', borderWidth: 12, borderColor: 'rgba(14,165,164,0.25)' },
});
