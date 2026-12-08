import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Avatar, IconTile, ScreenScroll, Tap } from '@/components/ui';
import { colors } from '@/theme';

const SETTINGS: { icon: IconName; label: string; value: string }[] = [
  { icon: 'globe', label: 'Country & currency', value: 'Italy · EUR' },
  { icon: 'language', label: 'Language', value: 'English' },
  { icon: 'card', label: 'Payment methods', value: 'Visa •• 4417' },
];

export default function Account() {
  return (
    <ScreenScroll gap={16}>
      <View style={[styles.inline, { gap: 14 }]}>
        <Avatar initials="MR" size={56} round bg={colors.amber} color={colors.navy} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={24} weight={800}>
            Marco Rossi
          </Txt>
          <Txt size={13} weight={600} color={colors.muted}>
            Gold member · 23 jobs booked
          </Txt>
        </View>
      </View>

      {/* Points card */}
      <View style={styles.points}>
        <View style={styles.ring} />
        <View style={[styles.inline, { justifyContent: 'space-between', alignItems: 'flex-start' }]}>
          <View style={{ gap: 2, flexShrink: 1 }}>
            <Txt size={12} weight={800} color={colors.amber} caps style={{ letterSpacing: 1.2 }}>
              PG Points
            </Txt>
            <Txt size={40} weight={800} color={colors.white} lineHeight={44}>
              2,450
            </Txt>
            <Txt size={13} weight={600} color={colors.dot}>
              Worth €24.50 off your next job
            </Txt>
          </View>
          <View style={styles.gold}>
            <Txt size={11} weight={800} style={{ letterSpacing: 0.4 }}>
              GOLD
            </Txt>
          </View>
        </View>
        <View style={{ gap: 8 }}>
          <View style={styles.track}>
            <View style={styles.fill} />
          </View>
          <Txt size={12} weight={600} color={colors.dot}>
            550 points to Platinum · 15% off every booking
          </Txt>
        </View>
        <Tap style={styles.redeem} onPress={() => router.navigate('/')}>
          <Txt size={14} weight={800}>
            Redeem points
          </Txt>
        </Tap>
      </View>

      <View style={styles.double}>
        <IconTile icon="tag" bg={colors.amber} size={44} iconSize={22} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={15} weight={800}>
            Double points this week
          </Txt>
          <Txt size={12} weight={600} color={colors.amberText}>
            On every shop order until Sunday
          </Txt>
        </View>
      </View>

      <View>
        <Txt size={18} weight={800} style={{ marginBottom: 6 }}>
          Settings
        </Txt>
        {SETTINGS.map((s) => (
          <Tap key={s.label} style={[styles.setting, styles.settingBorder]} accessibilityRole="button">
            <IconTile icon={s.icon} size={40} />
            <Txt size={15} weight={700} style={{ flex: 1 }}>
              {s.label}
            </Txt>
            <Txt size={13} weight={600} color={colors.muted}>
              {s.value}
            </Txt>
          </Tap>
        ))}
        <Tap style={styles.setting} onPress={() => router.push('/partner')} accessibilityRole="button">
          <IconTile icon="briefcasePlain" size={40} bg={colors.tealLight} color={colors.tealDark} />
          <Txt size={15} weight={700} style={{ flex: 1 }}>
            Switch to Partner app
          </Txt>
          <Icon name="chevronRight" size={18} color={colors.muted} strokeWidth={2.2} />
        </Tap>
      </View>
    </ScreenScroll>
  );
}

const styles = StyleSheet.create({
  inline: { flexDirection: 'row', alignItems: 'center' },
  points: {
    overflow: 'hidden',
    borderRadius: 24,
    backgroundColor: colors.navy,
    padding: 20,
    gap: 16,
  },
  ring: {
    position: 'absolute',
    right: -50,
    bottom: -70,
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 28,
    borderColor: colors.navySoft,
  },
  gold: { backgroundColor: colors.amber, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.navySoft, overflow: 'hidden' },
  fill: { width: '82%', height: '100%', borderRadius: 4, backgroundColor: colors.teal },
  redeem: {
    alignSelf: 'flex-start',
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: colors.white,
    justifyContent: 'center',
  },
  double: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.amberLight,
  },
  setting: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12 },
  settingBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
});
