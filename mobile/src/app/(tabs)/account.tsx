import { StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Card, IconButton, IconTile, TabPage, Tap } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors, TintName, tints } from '@/theme';

type Row = { label: string; icon: IconName; value?: string; tint: TintName; action?: 'agent' | 'walkthrough' | 'logout' };

const ROWS: Row[] = [
  { label: 'Addresses', icon: 'pin', value: 'Via Roma 12', tint: 'teal' },
  { label: 'Payment methods', icon: 'card', value: '2 saved', tint: 'teal' },
  { label: 'Language and currency', icon: 'globe', value: 'EN · EUR', tint: 'teal' },
  { label: 'Notifications', icon: 'bell', value: '3 new', tint: 'amber' },
  { label: 'Become a partner', icon: 'briefcase', tint: 'amber' },
  { label: 'Sell on the marketplace', icon: 'bag', tint: 'amber' },
  { label: 'Ask the agent', icon: 'agent', tint: 'blue', action: 'agent' },
  { label: 'Replay the walkthrough', icon: 'play', tint: 'blue', action: 'walkthrough' },
  { label: 'Log out', icon: 'logout', tint: 'red', action: 'logout' },
];

export default function Account() {
  const { points, openAgent, showToast, signOut } = useApp();

  const onRow = (r: Row) => {
    if (r.action === 'agent') openAgent('account');
    else if (r.action === 'walkthrough') router.replace('/onboarding');
    else if (r.action === 'logout') {
      signOut();
      router.replace('/login');
    } else showToast(`${r.label} · available in the full app`);
  };

  return (
    <TabPage gap={16} padded>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton icon="back" label="Back" onPress={() => router.navigate('/home')} />
        <Txt size={30} weight={800}>Account</Txt>
      </View>

      <View style={styles.profile}>
        <View style={[styles.circle, { width: 160, height: 160, right: -50, top: -60, backgroundColor: colors.teal, opacity: 0.22 }]} />
        <View style={styles.avatar}><Txt size={20} weight={800}>MR</Txt></View>
        <View style={{ flex: 1, gap: 3 }}>
          <Txt size={18} weight={800} color={colors.white}>Marco Rossi</Txt>
          <Txt size={13} color={colors.onNavy}>Business account · Milan</Txt>
        </View>
        <View style={styles.demo}><Txt size={11} weight={800} color={colors.tealBright}>Demo</Txt></View>
      </View>

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={[styles.stat, { backgroundColor: colors.amberLight }]}>
          <Txt size={11} weight={800} color={colors.amberText} caps>Loyalty points</Txt>
          <Txt size={22} weight={800}>{points.toLocaleString('en-GB')}</Txt>
          <Txt size={12} color={colors.amberDeep}>€{Math.floor(points / 100)} off your next job</Txt>
        </View>
        <View style={[styles.stat, { backgroundColor: colors.tealLight }]}>
          <Txt size={11} weight={800} color={colors.tealDark} caps>Region</Txt>
          <Txt size={22} weight={800}>Italy · EUR</Txt>
          <Txt size={12} color={colors.tealDark}>Prices converted automatically</Txt>
        </View>
      </View>

      <Card style={{ padding: 6 }}>
        {ROWS.map((r) => (
          <Tap key={r.label} onPress={() => onRow(r)} accessibilityRole="button" style={styles.row}>
            <IconTile name={r.icon} bg={tints[r.tint].bg} color={tints[r.tint].fg} size={38} radius={12} iconSize={18} />
            <Txt size={15} weight={700} color={r.action === 'logout' ? colors.redDark : colors.navy} style={{ flex: 1 }}>{r.label}</Txt>
            {r.value ? <Txt size={13} color={colors.muted}>{r.value}</Txt> : null}
            <Icon name="chevRight" size={16} color={colors.mutedLight} strokeWidth={2.4} />
          </Tap>
        ))}
      </Card>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  profile: { borderRadius: 26, backgroundColor: colors.navy, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14, overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
  avatar: { width: 58, height: 58, borderRadius: 19, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center' },
  demo: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 9, backgroundColor: colors.navySoft },
  stat: { flex: 1, borderRadius: 20, padding: 14, gap: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 10, borderRadius: 16, minHeight: 56 },
});
