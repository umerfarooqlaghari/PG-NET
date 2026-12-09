import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Avatar, Card, Dots, IconTile, ProductArt, Progress, Rating, SectionHeader, TabPage, Tap } from '@/components/ui';
import { HOME_CONSULT, PRO, SERVICES } from '@/data/catalog';
import { useApp } from '@/state/AppState';
import { colors, GUTTER, shadowStrong, tints } from '@/theme';

const HERO_CHIPS: [string, IconName, string][] = [
  ['Deep clean my office', 'spray', colors.tealBright],
  ['Renovate my flat', 'hammer', colors.amber],
  ['Permit advice', 'file', colors.tealBright],
  ['Water leak, urgent', 'drop', '#FF9C9F'],
];

export default function Home() {
  const { openAgent, bookings, points } = useApp();
  const { width } = useWindowDimensions();
  const tile = (width - GUTTER * 2 - 30) / 4;
  const live = bookings.find((b) => b.live);

  return (
    <TabPage gap={26}>
      {/* Location, SOS, account */}
      <View style={[styles.row, { paddingHorizontal: GUTTER }]}>
        <Tap style={[styles.row, { gap: 10, flexShrink: 1, justifyContent: 'flex-start' }]} accessibilityLabel="Change address">
          <IconTile name="pin" bg={colors.tealLight} color={colors.tealDark} size={42} radius={14} iconSize={19} />
          <View style={{ flexShrink: 1 }}>
            <Txt size={11} weight={700} color={colors.muted} caps>Milan · Italy · EUR</Txt>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Txt size={15} weight={800} numberOfLines={1}>Via Roma 12</Txt>
              <Icon name="chevDown" size={14} strokeWidth={2.6} />
            </View>
          </View>
        </Tap>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Tap onPress={() => router.push('/sos')} accessibilityLabel="SOS emergency" style={styles.sos}>
            <Icon name="warning" size={16} color={colors.white} strokeWidth={2.4} />
            <Txt size={13} weight={800} color={colors.white} style={{ letterSpacing: 0.8 }}>SOS</Txt>
          </Tap>
          <Tap onPress={() => router.push('/account')} accessibilityLabel="Account and notifications" style={styles.me}>
            <Txt size={14} weight={800} color={colors.white}>MR</Txt>
            <View style={styles.meDot} />
          </Tap>
        </View>
      </View>

      <View style={{ paddingHorizontal: GUTTER, gap: 6 }}>
        <Txt size={14} weight={600} color={colors.muted}>Good morning, Marco</Txt>
        <Txt size={34} weight={800} lineHeight={38}>What do you need?</Txt>
        <Txt size={14} color={colors.muted} lineHeight={20}>Services, materials and expert advice, wherever you are.</Txt>
      </View>

      {/* Agent hero */}
      <View style={[styles.hero, shadowStrong]}>
        <View style={[styles.circle, { width: 190, height: 190, right: -70, top: -80, backgroundColor: colors.teal, opacity: 0.3 }]} />
        <View style={[styles.circle, { width: 80, height: 80, right: -26, bottom: -40, backgroundColor: colors.amber }]} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <IconTile name="agent" bg={colors.teal} color={colors.navy} size={42} radius={14} iconSize={22} />
          <View>
            <Txt size={15} weight={800} color={colors.white}>Your PG NET Agent</Txt>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.tealBright }} />
              <Txt size={12} weight={600} color={colors.tealBright}>Finds, negotiates and books for you</Txt>
            </View>
          </View>
        </View>
        <Tap onPress={() => openAgent('home')} accessibilityLabel="Describe what you need" style={styles.ask}>
          <Icon name="search" size={20} color={colors.muted} />
          <Txt size={15} weight={600} color={colors.muted} style={{ flex: 1 }} numberOfLines={1}>Describe it in your words…</Txt>
          <IconTile name="mic" bg={colors.teal} color={colors.navy} size={42} radius={14} iconSize={20} />
        </Tap>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -18 }} contentContainerStyle={{ gap: 8, paddingHorizontal: 18 }}>
          {HERO_CHIPS.map(([label, icon, c]) => (
            <Tap key={label} onPress={() => openAgent('home', label)} style={styles.heroChip}>
              <Icon name={icon} size={14} color={c} strokeWidth={2.2} />
              <Txt size={13} weight={700} color={colors.white}>{label}</Txt>
            </Tap>
          ))}
        </ScrollView>
      </View>

      {/* Live booking */}
      {live ? (
        <Card style={{ marginHorizontal: GUTTER, padding: 14, gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Avatar initials="SC" bg={colors.amber} fg={colors.navy} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt size={15} weight={800}>{live.title}</Txt>
              <Txt size={12} color={colors.muted}>{live.company} · {live.time}</Txt>
            </View>
            <View style={styles.live}><Dots color={colors.teal} size={5} /><Txt size={12} weight={800} color={colors.tealDark}>Live</Txt></View>
          </View>
          <Progress step={2} />
          <View style={styles.row}>
            <Txt size={13} weight={600} color={colors.muted}>Team on the way · <Txt size={13} weight={800}>ETA {live.eta}</Txt></Txt>
            <Tap onPress={() => openAgent('activity', 'Where is my team?')} style={styles.smallDark}><Txt size={13} weight={800} color={colors.white}>Track</Txt></Tap>
          </View>
        </Card>
      ) : null}

      {/* Services */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Services" action="One-off or contracts" />
        <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {SERVICES.map((s) => (
            <Tap
              key={s.label}
              onPress={() => (s.text === 'sos' ? router.push('/sos') : openAgent('home', s.text))}
              style={[styles.service, { width: tile, backgroundColor: tints[s.tint].bg }]}
            >
              <IconTile name={s.icon} color={tints[s.tint].fg} size={42} radius={14} iconSize={21} shadow />
              <Txt size={12} weight={800} numberOfLines={1}>{s.label}</Txt>
            </Tap>
          ))}
        </View>
      </View>

      {/* Consulting */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Expert advice" sub="Real estate and construction consulting" action="See all" onAction={() => router.navigate('/consult')} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: GUTTER }}>
          {HOME_CONSULT.map((k) => (
            <Tap key={k.title} onPress={() => openAgent('consult', `I need advice on ${k.title.toLowerCase()}: ${k.desc.toLowerCase()}`)} style={[styles.consult, { backgroundColor: k.bg }]}>
              <IconTile name={k.icon} bg={k.iconBg} color={k.iconFg} size={42} radius={14} iconSize={21} />
              <View style={{ gap: 3 }}>
                <Txt size={15} weight={800} color={k.fg} lineHeight={19}>{k.title}</Txt>
                <Txt size={12} color={k.sub} lineHeight={16}>{k.desc}</Txt>
              </View>
            </Tap>
          ))}
        </ScrollView>
      </View>

      {/* Materials */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Materials and supplies" action="Sellers compared" />
        <View style={{ paddingHorizontal: GUTTER, flexDirection: 'row', gap: 12 }}>
          <Tap onPress={() => router.navigate({ pathname: '/shop', params: { cat: 'Construction' } })} style={[styles.material, { backgroundColor: colors.amberLight }]}>
            <Txt size={11} weight={800} color={colors.amberText} caps>Construction</Txt>
            <Txt size={15} weight={800} lineHeight={19}>Site materials and hardware</Txt>
            <View style={styles.materialArt}><ProductArt id="cement" size={92} /></View>
          </Tap>
          <Tap onPress={() => router.navigate({ pathname: '/shop', params: { cat: 'Cleaning' } })} style={[styles.material, { backgroundColor: colors.tealLight }]}>
            <Txt size={11} weight={800} color={colors.tealDark} caps>Cleaning</Txt>
            <Txt size={15} weight={800} lineHeight={19}>Products, machines and robots</Txt>
            <View style={styles.materialArt}><ProductArt id="r9" size={92} /></View>
          </Tap>
        </View>
        <Tap onPress={() => openAgent('shop', 'Bulk order for a construction site')} style={styles.bulk}>
          <IconTile name="truck" bg={colors.amber} color={colors.navy} size={42} radius={14} iconSize={21} />
          <View style={{ flex: 1, gap: 2 }}>
            <Txt size={15} weight={800} color={colors.white}>Large order for a site?</Txt>
            <Txt size={12} color={colors.onNavy}>Bulk prices, delivered on site</Txt>
          </View>
          <Icon name="chevRight" size={20} color={colors.amber} strokeWidth={2.4} />
        </Tap>
      </View>

      {/* Weekly promo + points */}
      <Tap onPress={() => openAgent('home', 'Deep clean my 420 m² office')} style={styles.promo}>
        <IconTile name="gift" bg={colors.amber} color={colors.navy} size={44} radius={14} iconSize={22} />
        <View style={{ flex: 1, gap: 3 }}>
          <Txt size={11} weight={800} color={colors.amberText} caps>Promo of the week</Txt>
          <Txt size={14} weight={800} lineHeight={19}>Free sanitization up to 50 m² with any deep clean</Txt>
        </View>
        <View style={styles.points}>
          <Icon name="coins" size={13} color={colors.amber} strokeWidth={2.2} />
          <Txt size={12} weight={800} color={colors.white}>{points.toLocaleString('en-GB')}</Txt>
        </View>
      </Tap>

      {/* Top rated */}
      <View style={{ gap: 12 }}>
        <SectionHeader title="Top rated near you" action="Within 5 km" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: GUTTER, paddingBottom: 14 }}>
          {Object.values(PRO).map((p) => (
            <Card key={p.id} style={{ width: 236, padding: 14, gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Avatar initials={p.initials} bg={p.bg} fg={p.fg} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt size={15} weight={800}>{p.name}</Txt>
                  <Txt size={12} color={colors.muted}>{p.tags}</Txt>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <Rating value={p.rating} />
                <View style={styles.meta}><Txt size={12} weight={700} color={colors.muted}>{p.km}</Txt></View>
                <View style={styles.meta}><Txt size={12} weight={700} color={colors.muted}>from {p.from}</Txt></View>
              </View>
              <Tap onPress={() => openAgent('home', `Get a cleaning quote from ${p.name}`)} style={styles.quote}>
                <Icon name="agent" size={16} color={colors.tealBright} />
                <Txt size={13} weight={800} color={colors.white}>Get a quote</Txt>
              </Tap>
            </Card>
          ))}
        </ScrollView>
      </View>
    </TabPage>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  sos: { height: 44, paddingHorizontal: 14, borderRadius: 14, backgroundColor: colors.red, flexDirection: 'row', alignItems: 'center', gap: 6, shadowColor: colors.red, shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { width: 0, height: 6 }, elevation: 4 },
  me: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' },
  meDot: { position: 'absolute', top: -3, right: -3, width: 12, height: 12, borderRadius: 6, backgroundColor: colors.amber, borderWidth: 2, borderColor: colors.white },
  hero: { marginHorizontal: GUTTER, borderRadius: 26, backgroundColor: colors.navy, padding: 18, gap: 14, overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
  ask: { height: 54, borderRadius: 18, backgroundColor: colors.white, flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 16, paddingRight: 6 },
  heroChip: { height: 36, paddingHorizontal: 13, borderRadius: 12, backgroundColor: colors.navySoft, flexDirection: 'row', alignItems: 'center', gap: 6 },
  live: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: colors.tealLight },
  smallDark: { height: 36, paddingHorizontal: 14, borderRadius: 11, backgroundColor: colors.navy, justifyContent: 'center' },
  service: { height: 90, borderRadius: 20, alignItems: 'center', justifyContent: 'center', gap: 8 },
  consult: { width: 150, height: 152, borderRadius: 22, padding: 14, justifyContent: 'space-between' },
  material: { flex: 1, height: 160, borderRadius: 22, padding: 14, gap: 4, overflow: 'hidden' },
  materialArt: { position: 'absolute', right: -6, bottom: -8 },
  bulk: { marginHorizontal: GUTTER, borderRadius: 20, backgroundColor: colors.navy, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  promo: { marginHorizontal: GUTTER, borderRadius: 22, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#F0A12C', backgroundColor: '#FFFAF0', padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  points: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 9, paddingVertical: 7, borderRadius: 10, backgroundColor: colors.navy },
  meta: { paddingHorizontal: 8, paddingVertical: 5, borderRadius: 9, backgroundColor: colors.surface },
  quote: { height: 40, borderRadius: 12, backgroundColor: colors.navy, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
});
