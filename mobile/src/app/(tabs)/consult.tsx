import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Avatar, ScreenScroll, Segmented, Tap } from '@/components/ui';
import { colors, GUTTER } from '@/theme';

const MODES = ['Chat', 'Video', 'In person'] as const;
const CTA: Record<(typeof MODES)[number], { label: string; icon: IconName }> = {
  Chat: { label: 'Start chat', icon: 'chat' },
  Video: { label: 'Video call', icon: 'video' },
  'In person': { label: 'Book visit', icon: 'calendar' },
};

const TOPICS: { label: string; icon: IconName }[] = [
  { label: 'Technical & safety', icon: 'helmet' },
  { label: 'Permits & registry', icon: 'doc' },
  { label: 'Energy & grants', icon: 'bolt' },
  { label: 'Legal & contracts', icon: 'scale' },
  { label: 'Property tax', icon: 'percent' },
  { label: 'Valuation & invest', icon: 'chart' },
  { label: 'Sales & rentals', icon: 'key' },
  { label: 'Condo & property', icon: 'building' },
  { label: 'Running costs', icon: 'gauge' },
];

export default function Consult() {
  const [mode, setMode] = useState<(typeof MODES)[number]>('Video');
  const { width } = useWindowDimensions();
  const tile = (width - GUTTER * 2 - 8 * 2) / 3;
  const cta = CTA[mode];

  return (
    <ScreenScroll gap={16}>
      <View style={{ gap: 4 }}>
        <Txt size={30} weight={800}>
          Expert advice
        </Txt>
        <View style={styles.inline}>
          <Icon name="shield" size={16} color={colors.tealDark} strokeWidth={2.2} />
          <Txt size={14} color={colors.muted}>
            Registered, insured professionals only
          </Txt>
        </View>
      </View>

      <Segmented items={MODES} value={mode} onChange={setMode} />

      <Txt size={18} weight={800} style={{ marginTop: 4 }}>
        What's it about?
      </Txt>
      <View style={styles.grid}>
        {TOPICS.map((t) => (
          <Tap key={t.label} style={[styles.topic, { width: tile }]} accessibilityRole="button">
            <Icon name={t.icon} size={22} strokeWidth={1.9} />
            <Txt size={12} weight={700} lineHeight={15}>
              {t.label}
            </Txt>
          </Tap>
        ))}
      </View>

      <Txt size={18} weight={800} style={{ marginTop: 4 }}>
        Available now
      </Txt>
      <View style={styles.expert}>
        <View style={[styles.inline, { gap: 12 }]}>
          <Avatar initials="GF" size={56} round bg={colors.tealLight} color={colors.tealDark} />
          <View style={{ flex: 1, gap: 2 }}>
            <Txt size={15} weight={800}>
              Arch. Giulia Ferri
            </Txt>
            <Txt size={12} weight={500} color={colors.muted}>
              Architect · Permits & energy · ★ 4.9
            </Txt>
            <Txt size={11} weight={700} color={colors.tealDark}>
              Registered · Indemnity insured
            </Txt>
          </View>
        </View>
        <View style={[styles.inline, { gap: 10 }]}>
          <Txt size={14} weight={600} color={colors.navySoft} style={{ flex: 1 }}>
            <Txt size={17} weight={800}>
              €60
            </Txt>{' '}
            / 30 min
          </Txt>
          <Tap style={styles.cta} onPress={() => router.push('/agent')}>
            <Icon name={cta.icon} size={18} color={colors.white} />
            <Txt size={14} weight={800} color={colors.white}>
              {cta.label}
            </Txt>
          </Tap>
        </View>
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  inline: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  topic: {
    height: 88,
    borderRadius: 18,
    backgroundColor: colors.surface,
    padding: 12,
    justifyContent: 'space-between',
  },
  expert: { borderWidth: 1, borderColor: colors.border, borderRadius: 22, padding: 14, gap: 14 },
  cta: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 16,
    backgroundColor: colors.navy,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
