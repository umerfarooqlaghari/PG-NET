import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AiSparkle, Icon } from '@/components/Icon';
import { PulseDot, Spinner } from '@/components/MapBackground';
import { Txt } from '@/components/Txt';
import { BottomBar, CircleButton, goBack, PrimaryButton, Tap } from '@/components/ui';
import { colors, fonts } from '@/theme';

export default function Agent() {
  const insets = useSafeAreaInsets();
  const [seconds, setSeconds] = useState(48);

  // Live progress timer, as in the design (starts at 00:48).
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const timer = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.surface }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <CircleButton icon="back" label="Back" onPress={() => goBack('/request')} />
        <View style={styles.agentLogo}>
          <AiSparkle size={22} />
        </View>
        <View style={{ gap: 2, paddingTop: 2 }}>
          <Txt size={17} weight={800}>
            PG NET Agent
          </Txt>
          <View style={styles.inline}>
            <PulseDot />
            <Txt size={12} weight={600} color={colors.tealDark}>
              Negotiating for you
            </Txt>
          </View>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={[styles.bubble, styles.mine]}>
          <Txt size={14} color={colors.white} lineHeight={20}>
            Deep clean of a 420 m² office, then weekly. Via Roma 12, Monday 08:00.
          </Txt>
        </View>
        <View style={[styles.bubble, styles.theirs]}>
          <Txt size={14} lineHeight={20}>
            Got it. I'm asking nearby, top-rated companies for unit prices from your photos, so no site visit should
            be needed.
          </Txt>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.between}>
            <Txt size={12} weight={800} color={colors.muted} caps>
              Live progress
            </Txt>
            <Txt size={12} weight={700} color={colors.tealDark}>
              {timer}
            </Txt>
          </View>
          <Step done title="Found 12 verified pros" sub="All within 5 km · licences checked" />
          <Step done title="Asked for unit prices" sub="9 of 12 replied with a price per m²" />
          <View style={styles.step}>
            <Spinner />
            <View style={{ flex: 1, gap: 6 }}>
              <Txt size={14} weight={700}>
                Negotiating the best price
              </Txt>
              <View style={styles.priceRow}>
                <Txt size={12} weight={600}>
                  Brillo Service
                </Txt>
                <View style={styles.inline}>
                  <Txt size={12} color={colors.muted} style={{ textDecorationLine: 'line-through' }}>
                    €0.62/m²
                  </Txt>
                  <Txt size={12} weight={800} color={colors.tealDark}>
                    {' '}€0.54/m²
                  </Txt>
                </View>
              </View>
            </View>
          </View>
          <View style={[styles.step, { opacity: 0.55 }]}>
            <View style={styles.pending} />
            <Txt size={14} weight={700} style={{ paddingTop: 3 }}>
              Best offers ready for you
            </Txt>
          </View>
        </View>

        <View style={[styles.bubble, styles.theirs, { gap: 12, padding: 14, maxWidth: '86%' }]}>
          <Txt size={14} lineHeight={20}>
            3 offers are ready. The best one is <Txt size={14} weight={800}>18% below</Txt> the first prices you were
            quoted.
          </Txt>
          <PrimaryButton height={48} style={{ borderRadius: 14 }} onPress={() => router.push('/quotes')}>
            <Txt size={15} weight={800} color={colors.white}>
              Compare quotes
            </Txt>
            <Icon name="chevronRight" size={16} color={colors.white} strokeWidth={2.6} />
          </PrimaryButton>
        </View>
      </ScrollView>

      <BottomBar>
        <View style={[styles.inline, { gap: 10 }]}>
          <TextInput
            placeholder="Ask anything or add details"
            placeholderTextColor={colors.muted}
            accessibilityLabel="Message the agent"
            style={styles.input}
          />
          <Tap style={styles.mic} accessibilityLabel="Speak">
            <Icon name="mic" size={22} strokeWidth={2.2} />
          </Tap>
        </View>
      </BottomBar>
    </KeyboardAvoidingView>
  );
}

function Step({ title, sub, done }: { title: string; sub: string; done?: boolean }) {
  return (
    <View style={styles.step}>
      <View style={styles.doneDot}>{done && <Icon name="check" size={14} color={colors.navy} strokeWidth={3} />}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Txt size={14} weight={700}>
          {title}
        </Txt>
        <Txt size={12} color={colors.muted}>
          {sub}
        </Txt>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 20,
    paddingBottom: 12,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  agentLogo: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  body: { padding: 16, gap: 10 },
  bubble: { maxWidth: '80%', paddingVertical: 12, paddingHorizontal: 14 },
  mine: {
    alignSelf: 'flex-end',
    backgroundColor: colors.navy,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 6,
  },
  theirs: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 6,
  },
  progressCard: { backgroundColor: colors.white, borderRadius: 22, padding: 16, gap: 12 },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  doneDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pending: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: colors.dot },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 18,
    fontFamily: fonts[500],
    fontSize: 15,
    color: colors.navy,
  },
  mic: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
