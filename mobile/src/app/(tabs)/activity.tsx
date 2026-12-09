import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Appear, Card, IconTile, Progress, TabPage, Tap } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors, GUTTER } from '@/theme';

const PAST = [
  { id: 'p1', title: 'Deep clean · office', company: 'Brillo Service', date: '28 Nov', price: '€226.80' },
  { id: 'p2', title: 'Carpet cleaning', company: 'CleanTech Pro', date: '14 Nov', price: '€140' },
];

export default function Activity() {
  const [tab, setTab] = useState<'up' | 'past'>('up');
  const { bookings, rated, rate, openAgent } = useApp();

  return (
    <TabPage gap={16} padded>
      <Txt size={30} weight={800}>Activity</Txt>
      <View style={styles.segment}>
        {(['up', 'past'] as const).map((t) => (
          <Tap key={t} onPress={() => setTab(t)} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} style={[styles.seg, tab === t && { backgroundColor: colors.navy }]}>
            <Txt size={14} weight={800} color={tab === t ? colors.white : colors.muted}>{t === 'up' ? 'Upcoming' : 'Past'}</Txt>
          </Tap>
        ))}
      </View>

      {tab === 'up'
        ? bookings.map((b) => {
            const dateBg = b.sos ? colors.redDark : b.live ? colors.teal : b.consult ? colors.amber : colors.navy;
            const dateFg = b.live || b.consult ? colors.navy : colors.white;
            const chip = b.sos ? [colors.redLight, colors.redDark] : b.live ? [colors.tealLight, colors.tealDark] : [colors.amberLight, colors.amberDeep];
            return (
              <Appear key={b.id}>
                <Card style={{ padding: 14, gap: 12 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={[styles.date, { backgroundColor: dateBg }]}>
                      <Txt size={19} weight={800} color={dateFg} lineHeight={22}>{b.day}</Txt>
                      <Txt size={11} weight={700} color={dateFg} caps>{b.mon}</Txt>
                    </View>
                    <View style={{ flex: 1, gap: 3 }}>
                      <Txt size={15} weight={800}>{b.title}</Txt>
                      <Txt size={12} color={colors.muted}>{b.company} · {b.time}</Txt>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 6 }}>
                      <View style={[styles.chip, { backgroundColor: chip[0] }]}><Txt size={11} weight={800} color={chip[1]}>{b.status}</Txt></View>
                      <Txt size={14} weight={800}>{b.price}</Txt>
                    </View>
                  </View>
                  {b.live ? (
                    <>
                      <Progress step={2} />
                      <Tap onPress={() => openAgent('activity', 'Where is my team?')} style={styles.track}>
                        <Icon name="pin" size={15} color={colors.tealDark} strokeWidth={2.2} />
                        <Txt size={13} weight={800} color={colors.tealDark}>Track the team · ETA {b.eta}</Txt>
                      </Tap>
                    </>
                  ) : null}
                </Card>
              </Appear>
            );
          })
        : PAST.map((p) => (
            <Appear key={p.id}>
              <Card style={{ padding: 14, gap: 12 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <IconTile name="check" bg={colors.tealLight} color={colors.tealDark} size={44} radius={14} />
                  <View style={{ flex: 1, gap: 3 }}>
                    <Txt size={15} weight={800}>{p.title}</Txt>
                    <Txt size={12} color={colors.muted}>{p.company} · {p.date} · {p.price}</Txt>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Tap onPress={() => rate(p.id, p.company)} accessibilityLabel="Rate this service" style={[styles.half, { backgroundColor: colors.amberLight, gap: 3 }]}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Icon key={i} name="star" size={16} color={i < 4 || rated[p.id] ? colors.amberDark : colors.borderStrong} />
                    ))}
                  </Tap>
                  <Tap onPress={() => openAgent('activity', `Rebook my last service: ${p.title.toLowerCase()}`)} style={[styles.half, { backgroundColor: colors.navy }]}>
                    <Txt size={13} weight={800} color={colors.white}>Rebook</Txt>
                  </Tap>
                </View>
              </Card>
            </Appear>
          ))}

      <Tap onPress={() => openAgent('activity')} style={styles.agent}>
        <IconTile name="agent" bg={colors.navy} color={colors.tealBright} size={42} radius={13} iconSize={21} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={15} weight={800}>Change a booking?</Txt>
          <Txt size={12} weight={600} color={colors.tealDark}>The agent can track, reschedule or rebook</Txt>
        </View>
        <Icon name="chevRight" size={20} strokeWidth={2.4} />
      </Tap>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  segment: { flexDirection: 'row', padding: 4, borderRadius: 16, backgroundColor: colors.surface },
  seg: { flex: 1, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  date: { width: 52, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  chip: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: 9 },
  track: { height: 42, borderRadius: 12, backgroundColor: colors.surface, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  half: { flex: 1, height: 40, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  agent: { borderRadius: 22, backgroundColor: colors.tealLight, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
});
