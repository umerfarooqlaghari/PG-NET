import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Avatar, Card, IconTile, Pill, Rating, SectionHeader, TabPage, Tap } from '@/components/ui';
import { CONSULT_AREAS, ConsultMode, EXPERTS, MODES } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors, GUTTER, shadowStrong, tints } from '@/theme';

/** Real estate and construction consulting: areas from the brief and verified professionals. */
export default function Consult() {
  const { cmode, setCmode, openAgent } = useApp();
  const { width } = useWindowDimensions();
  const half = (width - GUTTER * 2 - 10) / 2;

  return (
    <TabPage gap={22}>
      <View style={{ paddingHorizontal: GUTTER, gap: 4 }}>
        <Txt size={30} weight={800}>Consulting</Txt>
        <Txt size={14} color={colors.muted} lineHeight={20}>Real estate, construction and property experts</Txt>
      </View>

      <View style={[styles.hero, shadowStrong]}>
        <View style={[styles.circle, { width: 180, height: 180, right: -60, top: -80, backgroundColor: colors.teal, opacity: 0.3 }]} />
        <Txt size={18} weight={800} color={colors.white} lineHeight={24}>Ask your question. We match the right professional.</Txt>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {(Object.keys(MODES) as ConsultMode[]).map((m) => {
            const on = cmode === m;
            return (
              <Tap key={m} onPress={() => setCmode(m)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={[styles.mode, { backgroundColor: on ? colors.teal : colors.navySoft }]}>
                <Icon name={MODES[m].icon} size={15} color={on ? colors.navy : colors.white} />
                <Txt size={12} weight={800} color={on ? colors.navy : colors.white}>{m}</Txt>
              </Tap>
            );
          })}
        </View>
        <Tap onPress={() => openAgent('consult')} accessibilityLabel="Describe your property question" style={styles.ask}>
          <Txt size={15} weight={600} color={colors.muted} style={{ flex: 1 }} numberOfLines={1}>Describe your property question…</Txt>
          <IconTile name="agent" bg={colors.teal} color={colors.navy} size={42} radius={14} iconSize={21} />
        </Tap>
      </View>

      <View style={{ gap: 12 }}>
        <SectionHeader title="Areas of expertise" />
        <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {CONSULT_AREAS.map((a) => (
            <Tap
              key={a.title}
              onPress={() => openAgent('consult', `I need advice on ${a.title.toLowerCase()}: ${a.desc.toLowerCase()}`)}
              style={[styles.area, { width: half, backgroundColor: tints[a.tint].bg }]}
            >
              <IconTile name={a.icon} color={tints[a.tint].fg} size={40} radius={13} iconSize={20} shadow />
              <View style={{ gap: 3 }}>
                <Txt size={14} weight={800} lineHeight={18}>{a.title}</Txt>
                <Txt size={12} color={colors.mutedDark} lineHeight={16}>{a.desc}</Txt>
              </View>
            </Tap>
          ))}
        </View>
      </View>

      <View style={{ gap: 12 }}>
        <SectionHeader title="Verified professionals" action="Near Milan" />
        <View style={{ paddingHorizontal: GUTTER, gap: 10 }}>
          {Object.values(EXPERTS).map((e) => (
            <Card key={e.id} style={{ padding: 14, gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar initials={e.initials} bg={e.bg} fg={e.fg} size={50} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt size={15} weight={800}>{e.name}</Txt>
                  <Txt size={12} color={colors.muted}>{e.role}</Txt>
                </View>
                <Rating value={e.rating} />
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                <Pill label={e.body} icon="shield" bg={colors.tealLight} fg={colors.tealDark} />
                <Pill label="Indemnity insured" bg={colors.tealLight} fg={colors.tealDark} />
                <Pill label="Chat · Video · Visit" bg={colors.surface} fg={colors.mutedDark} />
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Txt size={13} weight={700} color={colors.muted}>
                  from <Txt size={15} weight={800}>{cmode === 'In person' ? e.visit : e.price}</Txt> / 30 min
                </Txt>
                <Tap onPress={() => openAgent('consult', `Book ${MODES[cmode].phrase} with ${e.name}`)} style={styles.book}>
                  <Txt size={13} weight={800} color={colors.white}>Book {MODES[cmode].short}</Txt>
                </Tap>
              </View>
            </Card>
          ))}
        </View>
      </View>

      <View style={styles.trust}>
        <Icon name="shield" size={24} color={colors.tealDark} />
        <Txt size={13} weight={600} lineHeight={18} style={{ flex: 1 }}>Every professional is checked for registration with their professional body and holds indemnity insurance.</Txt>
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  hero: { marginHorizontal: GUTTER, borderRadius: 26, backgroundColor: colors.navy, padding: 18, gap: 14, overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
  mode: { flex: 1, height: 40, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  ask: { height: 54, borderRadius: 18, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 16, paddingRight: 6 },
  area: { borderRadius: 20, padding: 14, gap: 10, minHeight: 128 },
  book: { height: 40, paddingHorizontal: 14, borderRadius: 12, backgroundColor: colors.navy, justifyContent: 'center' },
  trust: { marginHorizontal: GUTTER, padding: 14, borderRadius: 20, backgroundColor: colors.tealLight, flexDirection: 'row', alignItems: 'center', gap: 12 },
});
