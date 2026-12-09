import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { PrimaryButton, Tap } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors, fonts } from '@/theme';

const ACCOUNT_TYPES = ['Business', 'Individual', 'Public body'] as const;

/** Login / sign-up. Demo build: every button signs in with sample data, no real auth. */
export default function Login() {
  const params = useLocalSearchParams<{ mode?: string }>();
  const [mode, setMode] = useState<'login' | 'signup'>(params.mode === 'signup' ? 'signup' : 'login');
  const [type, setType] = useState<(typeof ACCOUNT_TYPES)[number]>('Business');
  const insets = useSafeAreaInsets();
  const { signIn } = useApp();
  const login = mode === 'login';

  const enter = () => {
    signIn();
    router.replace('/home');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={[styles.circle, { width: 300, height: 300, right: -120, top: -110, backgroundColor: colors.teal, opacity: 0.22 }]} />
      <View style={[styles.circle, { width: 160, height: 160, left: -60, top: 150, backgroundColor: colors.navySoft }]} />
      <View style={{ paddingTop: insets.top + 16, paddingHorizontal: 24, gap: 22 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={styles.logo}><Txt size={14} weight={800} color={colors.white}>PG</Txt></View>
          <Txt size={18} weight={800} color={colors.white}>PG NET</Txt>
        </View>
        <View style={{ gap: 6 }}>
          <Txt size={30} weight={800} color={colors.white} lineHeight={36}>{login ? 'Welcome back' : 'Create your account'}</Txt>
          <Txt size={15} color={colors.mutedLight}>{login ? 'Log in to book, shop and get advice.' : 'One account for services, materials and experts.'}</Txt>
        </View>
      </View>

      <KeyboardAvoidingView style={styles.sheet} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 22, paddingBottom: insets.bottom + 30, gap: 14 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.segment}>
            {(['login', 'signup'] as const).map((m) => (
              <Tap key={m} onPress={() => setMode(m)} accessibilityRole="tab" accessibilityState={{ selected: mode === m }} style={[styles.segBtn, mode === m && styles.segOn]}>
                <Txt size={14} weight={800} color={mode === m ? colors.navy : colors.muted}>{m === 'login' ? 'Log in' : 'Sign up'}</Txt>
              </Tap>
            ))}
          </View>

          {!login ? <Field label="Full name" icon="user" placeholder="Marco Rossi" /> : null}
          <Field label="Email" icon="mail" placeholder="you@company.com" keyboard="email-address" />
          <Field label="Password" icon="lock" placeholder="At least 8 characters" secure />

          {!login ? (
            <View style={{ gap: 6 }}>
              <Txt size={13} weight={700}>I'm booking for</Txt>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {ACCOUNT_TYPES.map((t) => (
                  <Tap key={t} onPress={() => setType(t)} style={[styles.type, type === t && { backgroundColor: colors.navy, borderColor: colors.navy }]}>
                    <Txt size={13} weight={700} color={type === t ? colors.white : colors.navy}>{t}</Txt>
                  </Tap>
                ))}
              </View>
            </View>
          ) : (
            <Tap onPress={enter} style={{ alignSelf: 'flex-end' }}>
              <Txt size={13} weight={700} color={colors.tealDark}>Forgot password?</Txt>
            </Tap>
          )}

          <PrimaryButton label={login ? 'Log in' : 'Create account'} onPress={enter} />
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={styles.rule} />
            <Txt size={12} weight={600} color={colors.muted}>or</Txt>
            <View style={styles.rule} />
          </View>
          <PrimaryButton label="Log in as demo" icon="play" bg={colors.amber} fg={colors.navy} onPress={enter} />
          <Txt size={12} color={colors.muted} align="center" lineHeight={18}>No account needed. Explore the full app with sample data.</Txt>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({ label, icon, placeholder, secure, keyboard }: { label: string; icon: IconName; placeholder: string; secure?: boolean; keyboard?: 'email-address' }) {
  return (
    <View style={{ gap: 6 }}>
      <Txt size={13} weight={700}>{label}</Txt>
      <View style={styles.input}>
        <Icon name={icon} size={18} color={colors.muted} />
        <TextInput
          accessibilityLabel={label}
          placeholder={placeholder}
          placeholderTextColor={colors.mutedLight}
          secureTextEntry={secure}
          keyboardType={keyboard}
          autoCapitalize="none"
          style={styles.inputText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy, overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
  logo: { width: 36, height: 36, borderRadius: 11, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  sheet: { flex: 1, marginTop: 28, backgroundColor: colors.white, borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  segment: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: colors.surface },
  segBtn: { flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  segOn: { backgroundColor: colors.white, shadowColor: colors.navy, shadowOpacity: 0.1, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  input: { height: 52, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.borderStrong, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16 },
  inputText: { flex: 1, height: '100%', fontFamily: fonts[500], fontSize: 15, color: colors.navy },
  type: { flex: 1, height: 42, borderRadius: 12, borderWidth: 1.5, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
  rule: { flex: 1, height: 1, backgroundColor: colors.borderStrong },
});
