import { ReactNode, useRef, useState } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent, ScrollView, type ScrollViewInstance, StyleSheet, useWindowDimensions, View } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Float, ProductArt, PulseRing, Spin, Tap, Wave, Dots } from '@/components/ui';
import { colors } from '@/theme';

const ART_W = 390;
const ART_H = 360;

type Page = { kicker: string; kickerColor: string; title: string; body: string; accent: string; art: () => ReactNode };

const PAGES: Page[] = [
  { kicker: 'Services worldwide', kickerColor: colors.tealBright, accent: colors.teal, title: 'Every service your spaces need', body: 'Cleaning, removals, waste, facility, renovation and construction. One-off jobs or ongoing contracts, worldwide.', art: () => <ServicesArt /> },
  { kicker: 'AI agent', kickerColor: colors.amber, accent: colors.amber, title: 'Say it once. Your agent does the rest.', body: 'Describe what you need by text or voice. It finds the company, negotiates the price and waits for your OK.', art: () => <AgentArt /> },
  { kicker: 'Smart matching', kickerColor: colors.tealBright, accent: colors.teal, title: 'The nearest pro, with the best results', body: 'Ranked by distance, verified ratings, live availability and certified reliability.', art: () => <MapArt /> },
  { kicker: '24/7 emergencies', kickerColor: '#FF9C9F', accent: '#E5484D', title: 'Help on site, around the clock', body: 'Floods, fire damage, biohazards and spills. One tap sends the nearest team, with live tracking.', art: () => <SosArt /> },
  { kicker: 'Marketplace', kickerColor: colors.amber, accent: colors.amber, title: 'Materials and supplies, best price', body: 'Cleaning products, building materials, hardware and robots. Sellers compared, delivered on site.', art: () => <ShopArt /> },
  { kicker: 'Consulting', kickerColor: colors.tealBright, accent: colors.teal, title: 'Expert advice on any property', body: 'Permits, energy, legal, tax and valuations. Verified professionals by chat, video or in person.', art: () => <ConsultArt /> },
];

export default function Onboarding() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scroller = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const last = page === PAGES.length - 1;
  const scale = Math.min(1, width / ART_W);

  const go = (i: number) => {
    setPage(i);
    scroller.current?.scrollTo({ x: i * width, animated: true });
  };
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== page) setPage(i);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={[styles.circle, { width: 360, height: 360, right: -170, top: -140, backgroundColor: PAGES[page].accent, opacity: 0.2 }]} />
      <View style={[styles.circle, { width: 220, height: 220, left: -120, bottom: 140, backgroundColor: colors.navySoft }]} />

      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={styles.miniLogo}><Txt size={13} weight={800} color={colors.white}>PG</Txt></View>
          <Txt size={17} weight={800} color={colors.white}>PG NET</Txt>
        </View>
        <Tap onPress={() => router.replace('/login')} accessibilityRole="button" style={{ height: 44, justifyContent: 'center', paddingHorizontal: 6 }}>
          <Txt size={14} weight={700} color={colors.tealBright}>Skip</Txt>
        </Tap>
      </View>

      <ScrollView ref={scroller} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onScroll} style={{ flex: 1 }}>
        {PAGES.map((p) => (
          <View key={p.title} style={{ width, flex: 1 }}>
            <View style={{ height: ART_H * scale, alignItems: 'center' }}>
              <View style={{ width: ART_W, height: ART_H, transform: [{ scale }], transformOrigin: 'top' }}>{p.art()}</View>
            </View>
            <View style={{ paddingHorizontal: 28, gap: 10, marginTop: 4 }}>
              <View style={styles.kicker}><Txt size={12} weight={700} color={p.kickerColor} caps>{p.kicker}</Txt></View>
              <Txt size={30} weight={800} color={colors.white} lineHeight={36}>{p.title}</Txt>
              <Txt size={15} color={colors.onNavy} lineHeight={23}>{p.body}</Txt>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={{ paddingHorizontal: 24, paddingTop: 8, paddingBottom: insets.bottom + 24, gap: 18 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {PAGES.map((p, i) => (
              <Tap key={p.title} onPress={() => go(i)} accessibilityLabel={`Page ${i + 1}`} style={{ paddingVertical: 8 }}>
                <View style={{ width: i === page ? 30 : 10, height: 6, borderRadius: 3, backgroundColor: i <= page ? colors.teal : 'rgba(255,255,255,0.22)' }} />
              </Tap>
            ))}
          </View>
          <Txt size={13} weight={700} color={colors.mutedLight}>{`0${page + 1} / 0${PAGES.length}`}</Txt>
        </View>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {page > 0 ? (
            <Tap onPress={() => go(page - 1)} accessibilityLabel="Previous" style={styles.backBtn}>
              <Icon name="back" size={22} color={colors.white} strokeWidth={2.4} />
            </Tap>
          ) : null}
          <Tap onPress={() => (last ? router.replace({ pathname: '/login', params: { mode: 'signup' } }) : go(page + 1))} accessibilityRole="button" style={styles.next}>
            <Txt size={16} weight={800}>{last ? 'Get started' : 'Next'}</Txt>
            <Icon name="chevRight" size={20} strokeWidth={2.6} />
          </Tap>
        </View>
      </View>
    </View>
  );
}

/* ---------- illustrations (390 × 360 stage) ---------- */

function Abs({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <View style={{ position: 'absolute', left: x, top: y }}>{children}</View>;
}

function Tile({ icon, bg, color }: { icon: IconName; bg: string; color: string }) {
  return (
    <View style={[styles.tile, { backgroundColor: bg }]}>
      <Icon name={icon} size={28} color={color} />
    </View>
  );
}

function Chip({ label, bg, fg }: { label: string; bg: string; fg: string }) {
  return (
    <View style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 12, backgroundColor: bg }}>
      <Txt size={12} weight={800} color={fg}>{label}</Txt>
    </View>
  );
}

function ServicesArt() {
  return (
    <View style={{ flex: 1 }}>
      <Abs x={55} y={40}>
        <Spin><View style={{ width: 280, height: 280, borderRadius: 140, borderWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(127,227,223,0.45)' }} /></Spin>
      </Abs>
      <Abs x={95} y={80}><View style={{ width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.05)' }} /></Abs>
      <Abs x={135} y={120}>
        <View style={styles.orb}><Icon name="spray" size={54} color={colors.white} strokeWidth={1.8} /></View>
      </Abs>
      <Abs x={38} y={60}><Float><Tile icon="building" bg={colors.white} color={colors.navy} /></Float></Abs>
      <Abs x={288} y={86}><Float delay={600}><Tile icon="hammer" bg={colors.amber} color={colors.navy} /></Float></Abs>
      <Abs x={56} y={256}><Float delay={1200}><Tile icon="box" bg={colors.tealLight} color={colors.tealDark} /></Float></Abs>
      <Abs x={272} y={262}><Float delay={1800}><Tile icon="helmet" bg={colors.white} color={colors.navy} /></Float></Abs>
      <Abs x={140} y={18}><Chip label="Cleaning · Removals" bg={colors.navySoft} fg={colors.white} /></Abs>
      <Abs x={124} y={328}><Chip label="Renovation · Construction" bg={colors.navySoft} fg={colors.tealBright} /></Abs>
    </View>
  );
}

function AgentArt() {
  return (
    <View style={{ flex: 1 }}>
      <Abs x={45} y={14}>
        <Float duration={6000}>
          <View style={styles.mockCard}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' }}>
                <Icon name="agent" size={19} color={colors.teal} />
              </View>
              <View>
                <Txt size={13} weight={800}>PG NET Agent</Txt>
                <Txt size={11} weight={600} color={colors.tealDark}>Negotiating for you</Txt>
              </View>
            </View>
            <View style={[styles.bubble, { alignSelf: 'flex-end', backgroundColor: colors.navy, borderBottomRightRadius: 4 }]}>
              <Txt size={12} color={colors.white} lineHeight={17}>Renovate my 90 m² flat, start Monday</Txt>
            </View>
            <View style={[styles.bubble, { alignSelf: 'flex-start', backgroundColor: colors.surface, borderBottomLeftRadius: 4 }]}>
              <Txt size={12} lineHeight={17}>Asked 12 firms for unit prices. Best is 18% lower.</Txt>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 16, borderWidth: 1.5, borderColor: colors.teal }}>
              <View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center' }}><Txt size={12} weight={800}>CT</Txt></View>
              <View style={{ flex: 1 }}>
                <Txt size={12} weight={800}>CleanTech Pro</Txt>
                <Txt size={11} color={colors.muted}>★ 4.7 · replies in 25 min</Txt>
              </View>
              <View style={{ paddingHorizontal: 10, paddingVertical: 7, borderRadius: 10, backgroundColor: colors.tealButton }}><Txt size={11} weight={800} color={colors.white}>Confirm</Txt></View>
            </View>
            <View style={{ alignSelf: 'flex-start', padding: 10, borderRadius: 14, backgroundColor: colors.surface }}><Dots size={6} /></View>
          </View>
        </Float>
      </Abs>
      <Abs x={95} y={304}>
        <View style={{ width: 200, height: 50, borderRadius: 25, backgroundColor: colors.navySoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <Icon name="mic" size={20} color={colors.tealBright} />
          <Wave height={24} colors={[colors.teal, colors.teal, colors.amber, colors.teal, colors.tealBright]} />
          <Txt size={12} weight={700} color={colors.white}>Listening</Txt>
        </View>
      </Abs>
    </View>
  );
}

function MapArt() {
  return (
    <View style={{ flex: 1 }}>
      <Abs x={45} y={10}>
        <View style={{ width: 300, height: 280, borderRadius: 30, overflow: 'hidden' }}>
          <Svg width={300} height={280} viewBox="0 0 300 280">
            <Rect width={300} height={280} fill={colors.mapBg} />
            <Rect x={96} y={104} width={92} height={84} rx={12} fill="#D3EDE6" />
            <Rect x={212} y={16} width={74} height={58} rx={10} fill="#DCE4EB" />
            <Rect x={14} y={16} width={56} height={70} rx={10} fill="#DCE4EB" />
            <Path d="M0 90H300M0 200H300M84 0V280M200 0V280" stroke="#fff" strokeWidth={14} />
            <Path d="M0 30L300 250" stroke="#fff" strokeWidth={7} />
            <Path d="M84 240V200H200V90H240" fill="none" stroke={colors.teal} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="12 6" />
            <Circle cx={84} cy={240} r={9} fill={colors.teal} stroke="#fff" strokeWidth={3} />
            <Path d="M240 92c-9-10-14-16-14-23a14 14 0 0 1 28 0c0 7-5 13-14 23z" fill={colors.navy} />
            <Circle cx={240} cy={69} r={5} fill={colors.amber} />
            <Path d="M40 150c-6-7-10-11-10-16a10 10 0 0 1 20 0c0 5-4 9-10 16z" fill={colors.mutedLight} />
            <Path d="M150 56c-6-7-10-11-10-16a10 10 0 0 1 20 0c0 5-4 9-10 16z" fill={colors.mutedLight} />
            <Path d="M268 168c-6-7-10-11-10-16a10 10 0 0 1 20 0c0 5-4 9-10 16z" fill={colors.mutedLight} />
          </Svg>
          <PulseRing size={32} color={colors.teal} filled style={{ left: 68, top: 224 }} />
        </View>
      </Abs>
      <Abs x={64} y={256}>
        <Float>
          <View style={[styles.floatCard, { width: 262 }]}>
            <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: colors.navy, alignItems: 'center', justifyContent: 'center' }}><Txt size={14} weight={800} color={colors.white}>BS</Txt></View>
            <View style={{ flex: 1 }}>
              <Txt size={14} weight={800}>Brillo Service</Txt>
              <Txt size={12} color={colors.muted}>★ 4.9 · 1.2 km · free today</Txt>
            </View>
            <View style={{ paddingHorizontal: 8, paddingVertical: 6, borderRadius: 9, backgroundColor: colors.tealLight }}><Txt size={11} weight={800} color={colors.tealDark}>Best match</Txt></View>
          </View>
        </Float>
      </Abs>
    </View>
  );
}

function SosArt() {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ position: 'absolute', left: 85, top: 30, width: 220, height: 220, alignItems: 'center', justifyContent: 'center' }}>
        <PulseRing size={220} color="#E5484D" />
        <PulseRing size={220} color="#E5484D" delay={700} />
        <PulseRing size={220} color="#E5484D" delay={1400} />
        <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: colors.redDark, alignItems: 'center', justifyContent: 'center', borderWidth: 10, borderColor: 'rgba(229,72,77,0.3)' }}>
          <Txt size={34} weight={800} color={colors.white}>SOS</Txt>
          <Txt size={13} weight={800} color="#FFE1E1">24/7</Txt>
        </View>
      </View>
      <Abs x={36} y={46}><Tile icon="drop" bg={colors.navySoft} color={colors.tealBright} /></Abs>
      <Abs x={290} y={46}><Tile icon="flame" bg={colors.navySoft} color={colors.amber} /></Abs>
      <Abs x={36} y={190}><Tile icon="shield" bg={colors.navySoft} color={colors.tealBright} /></Abs>
      <Abs x={290} y={190}><Tile icon="beaker" bg={colors.navySoft} color={colors.amber} /></Abs>
      <Abs x={64} y={280}>
        <Float>
          <View style={[styles.floatCard, { width: 262 }]}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.amberLight, alignItems: 'center', justifyContent: 'center' }}><Icon name="truck" size={22} color={colors.amberText} /></View>
            <View style={{ flex: 1 }}>
              <Txt size={14} weight={800}>Team dispatched</Txt>
              <Txt size={12} color={colors.muted}>Live tracking on</Txt>
            </View>
            <Txt size={18} weight={800} color={colors.tealDark}>14 min</Txt>
          </View>
        </Float>
      </Abs>
    </View>
  );
}

function ShopArt() {
  return (
    <View style={{ flex: 1 }}>
      <Abs x={70} y={40}><View style={{ width: 250, height: 250, borderRadius: 125, borderWidth: 1.5, borderStyle: 'dashed', borderColor: 'rgba(255,181,71,0.45)' }} /></Abs>
      <Abs x={95} y={65}><Spin duration={18000}><ProductArt id="r9" size={200} override={['transparent', colors.white, '#E1E9EC', colors.teal, colors.navy, colors.amber]} /></Spin></Abs>
      <Abs x={20} y={24}>
        <Float>
          <View style={[styles.floatCard, { width: 158, padding: 10, gap: 8 }]}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.amberLight }}><ProductArt id="cement" size={40} /></View>
            <View><Txt size={11} weight={800}>Cement ×40</Txt><Txt size={12} weight={800} color={colors.tealDark}>€248</Txt></View>
          </View>
        </Float>
      </Abs>
      <Abs x={214} y={256}>
        <Float delay={1500}>
          <View style={[styles.floatCard, { width: 156, padding: 10, gap: 8 }]}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: colors.tealLight }}><ProductArt id="verde" size={40} /></View>
            <View><Txt size={11} weight={800}>Verde Eco 5 L</Txt><Txt size={12} weight={800} color={colors.tealDark}>€24.90</Txt></View>
          </View>
        </Float>
      </Abs>
      <Abs x={232} y={34}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, backgroundColor: colors.amber }}>
          <Icon name="check" size={14} strokeWidth={2.6} />
          <Txt size={12} weight={800}>Sellers compared</Txt>
        </View>
      </Abs>
    </View>
  );
}

function ConsultArt() {
  return (
    <View style={{ flex: 1 }}>
      <Abs x={55} y={24}>
        <Float duration={6000}>
          <View style={[styles.mockCard, { width: 280, padding: 12 }]}>
            <View style={{ height: 150, borderRadius: 18, backgroundColor: colors.navySoft, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <View style={{ position: 'absolute', width: 150, height: 150, borderRadius: 75, backgroundColor: colors.teal, opacity: 0.25, left: -40, bottom: -60 }} />
              <View style={{ width: 70, height: 70, borderRadius: 35, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center', borderWidth: 6, borderColor: 'rgba(255,181,71,0.35)' }}>
                <Txt size={22} weight={800}>GB</Txt>
              </View>
              <View style={{ position: 'absolute', right: 10, bottom: 10, width: 54, height: 66, borderRadius: 12, backgroundColor: colors.navy, borderWidth: 2, borderColor: colors.tealBright, alignItems: 'center', justifyContent: 'center' }}>
                <Txt size={12} weight={800} color={colors.white}>You</Txt>
              </View>
              <View style={{ position: 'absolute', left: 10, top: 10, flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, backgroundColor: 'rgba(15,42,61,0.6)' }}>
                <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#E5484D' }} />
                <Txt size={11} weight={700} color={colors.white}>12:48</Txt>
              </View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View style={{ flex: 1 }}>
                <Txt size={13} weight={800}>Arch. Giulia Bianchi</Txt>
                <Txt size={11} color={colors.muted}>Building permit · video call</Txt>
              </View>
              <View style={{ width: 34, height: 34, borderRadius: 17, backgroundColor: colors.redDark, alignItems: 'center', justifyContent: 'center' }}><Icon name="close" size={16} color={colors.white} strokeWidth={2.4} /></View>
            </View>
          </View>
        </Float>
      </Abs>
      <Abs x={14} y={214}><Float delay={600}><Chip label="Permits" bg={colors.teal} fg={colors.navy} /></Float></Abs>
      <Abs x={300} y={16}><Float delay={1200}><Chip label="Energy" bg={colors.amber} fg={colors.navy} /></Float></Abs>
      <Abs x={286} y={232}><Float delay={1800}><Chip label="Valuation" bg={colors.white} fg={colors.navy} /></Float></Abs>
      <Abs x={90} y={300}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, backgroundColor: colors.navySoft }}>
          <Icon name="shield" size={16} color={colors.tealBright} strokeWidth={2.2} />
          <Txt size={12} weight={700} color={colors.white}>Registered and insured experts</Txt>
        </View>
      </Abs>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.navy, overflow: 'hidden' },
  circle: { position: 'absolute', borderRadius: 999 },
  header: { paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  miniLogo: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  kicker: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)' },
  backBtn: { width: 56, height: 56, borderRadius: 18, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' },
  next: { flex: 1, height: 56, borderRadius: 18, backgroundColor: colors.teal, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  tile: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 15, shadowOffset: { width: 0, height: 14 }, elevation: 6 },
  orb: { width: 120, height: 120, borderRadius: 60, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center', borderWidth: 14, borderColor: 'rgba(14,165,164,0.3)' },
  mockCard: { width: 300, backgroundColor: colors.white, borderRadius: 26, padding: 16, gap: 10, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 25, shadowOffset: { width: 0, height: 24 }, elevation: 10 },
  bubble: { maxWidth: '86%', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 16 },
  floatCard: { backgroundColor: colors.white, borderRadius: 20, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 18, shadowOffset: { width: 0, height: 18 }, elevation: 8 },
});
