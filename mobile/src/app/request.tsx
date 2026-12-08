import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { AiSparkle, Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import {
  BottomBar,
  ChipRow,
  CircleButton,
  goBack,
  IconTile,
  PrimaryButton,
  ScreenScroll,
  Segmented,
  Tap,
} from '@/components/ui';
import { colors, fonts } from '@/theme';

const SERVICES = ['Cleaning', 'Sanitisation', 'Moving', 'Waste disposal', 'Facility', 'Renovation', 'Construction'] as const;
const MODES = ['One-off job', 'Ongoing contract'] as const;

export default function Request() {
  const [service, setService] = useState<(typeof SERVICES)[number]>('Cleaning');
  const [mode, setMode] = useState<(typeof MODES)[number]>('One-off job');
  const [desc, setDesc] = useState(
    'Deep clean of a 3-floor office, 420 m². Kitchen, 6 bathrooms and windows included. Weekly after that.',
  );

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenScroll gap={18} style={{ flex: 1 }}>
        <View style={styles.topRow}>
          <CircleButton icon="back" label="Back" onPress={() => goBack()} />
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotOn]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
          <Txt size={12} weight={700} color={colors.muted} style={{ width: 44 }} align="right">
            1 of 3
          </Txt>
        </View>

        <View style={{ gap: 6 }}>
          <Txt size={28} weight={800} lineHeight={32}>
            Tell us about the job
          </Txt>
          <Txt size={14} color={colors.muted} lineHeight={20}>
            Photos help our AI price it without a site visit.
          </Txt>
        </View>

        <ChipRow items={SERVICES} value={service} onChange={setService} />
        <Segmented items={MODES} value={mode} onChange={setMode} />

        <View style={{ gap: 8 }}>
          <Txt size={13} weight={700}>
            What needs doing?
          </Txt>
          <TextInput
            value={desc}
            onChangeText={setDesc}
            multiline
            textAlignVertical="top"
            accessibilityLabel="What needs doing?"
            style={styles.textarea}
          />
        </View>

        <View style={{ gap: 8 }}>
          <View style={styles.between}>
            <Txt size={13} weight={700}>
              Photos
            </Txt>
            <Txt size={12} weight={600} color={colors.muted}>
              2 of 10
            </Txt>
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {['Office', 'Kitchen'].map((p) => (
              <View key={p} style={styles.photo}>
                <Txt size={11} weight={700} color={colors.tealDark}>
                  {p}
                </Txt>
              </View>
            ))}
            <Tap style={[styles.photo, styles.addPhoto]} accessibilityLabel="Add photo">
              <Icon name="camera" size={22} color={colors.muted} />
              <Txt size={11} weight={700} color={colors.muted}>
                Add
              </Txt>
            </Tap>
          </View>
        </View>

        <View style={styles.detailCard}>
          <DetailRow icon="pin" label="Where" value="Via Roma 12, Milan" />
          <View style={styles.divider} />
          <DetailRow icon="calendar" label="When" value="Mon 14 Dec · 08:00" />
        </View>
      </ScreenScroll>

      <BottomBar>
        <PrimaryButton onPress={() => router.push('/agent')}>
          <AiSparkle size={18} />
          <Txt size={16} weight={800} color={colors.white}>
            Find the best pros
          </Txt>
        </PrimaryButton>
      </BottomBar>
    </KeyboardAvoidingView>
  );
}

function DetailRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <Tap style={styles.detailRow} accessibilityRole="button">
      <IconTile icon={icon} />
      <View style={{ flex: 1, gap: 2 }}>
        <Txt size={12} weight={600} color={colors.muted}>
          {label}
        </Txt>
        <Txt size={15} weight={700}>
          {value}
        </Txt>
      </View>
      <Icon name="chevronRight" size={18} color={colors.muted} strokeWidth={2.2} />
    </Tap>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  dots: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.dot },
  dotOn: { width: 22, backgroundColor: colors.navy },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  textarea: {
    height: 104,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 14,
    paddingTop: 14,
    fontFamily: fonts[500],
    fontSize: 15,
    lineHeight: 22,
    color: colors.navy,
  },
  photo: {
    width: 84,
    height: 84,
    borderRadius: 16,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPhoto: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.mutedLight,
    gap: 4,
  },
  detailCard: { borderWidth: 1, borderColor: colors.border, borderRadius: 18 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
  divider: { height: 1, backgroundColor: colors.border, marginHorizontal: 16 },
});
