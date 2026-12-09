// Splash, walkthrough, log in / sign up, home and search.
import { useEffect, useRef } from 'react';
import { Animated, Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View, type ScrollViewInstance } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { I } from '../data';
import { onEnter, store, useScreen } from '../index';
import { Page } from '../chrome';
import { Art, Btn, C, Card, Check, Chip, Col, Field, H1, H3, HScroll, Ic, Icc, Mut, Pill, Px, Rb, Row, Sec, Seg, Stars, T, Tap, shadow } from '../ui';

const W = Dimensions.get('window').width;

function Logo({ size = 40 }: { size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.32, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size * 0.6} height={size * 0.6} viewBox="0 0 48 48"><Path d="M12 36V12h11a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /><Circle cx={34} cy={34} r={5} fill={C.amber} /></Svg>
    </View>
  );
}

export function Splash() {
  useScreen('splash');
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(a, { toValue: 1, duration: 700, useNativeDriver: true }).start();
    const t = setTimeout(() => router.replace('/onboarding'), 2000);
    return () => clearTimeout(t);
  }, [a]);
  return (
    <Tap onPress={() => router.replace('/onboarding')} style={{ flex: 1, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center', gap: 18 }}>
      <StatusBar style="light" />
      <Animated.View style={{ opacity: a, transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }], alignItems: 'center', gap: 18 }}>
        <View style={{ width: 88, height: 88, borderRadius: 28, backgroundColor: C.teal, alignItems: 'center', justifyContent: 'center', shadowColor: C.teal, shadowOpacity: 0.45, shadowRadius: 25, shadowOffset: { width: 0, height: 16 } }}>
          <Svg width={52} height={52} viewBox="0 0 48 48"><Path d="M12 36V12h11a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" /><Circle cx={34} cy={34} r={5} fill={C.amber} /></Svg>
        </View>
        <T s={30} w={600} c={C.white} style={{ letterSpacing: 1.2 }}>PG NET</T>
        <T c="#9FB3BF">Services · Materials · Experts</T>
      </Animated.View>
    </Tap>
  );
}

const OB_FLOAT = [
  [['Verified', 'ID and insurance', I.shield], ['', '★ 4.9 · 412 reviews', '']],
  [['BuildPro Milano', '€5.40 / bag · Mon 15', ''], ['200+ bags', 'Bulk price −13%', '']],
  [['', 'Video call · 30 min', I.video], ['Order of Architects', 'Reg. no. 18342', '']],
  [['', 'Deep clean, 420 m², Friday', ''], ['', '3 offers ready', I.check]],
];

export function Onboarding() {
  const v = useScreen('onboarding').onboarding;
  const insets = useSafeAreaInsets();
  const ref = useRef<ScrollViewInstance>(null);
  const idx = Number(v.num) - 1;
  useEffect(() => { ref.current?.scrollTo({ x: idx * W, animated: true }); }, [idx]);
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => { const k = Math.round(e.nativeEvent.contentOffset.x / W); if (k !== idx) store.setState({ ob: k }); };
  return (
    <View style={{ flex: 1, backgroundColor: C.navy }}>
      <StatusBar style="light" />
      <Row style={{ justifyContent: 'space-between', paddingTop: insets.top + 14, paddingHorizontal: 24 }}>
        <T s={12} c="#9FB3BF" style={{ letterSpacing: 1.4 }}>{v.num} / 04</T>
        <Tap onPress={v.skip} style={{ height: 40, justifyContent: 'center' }}><T w={500} c="#9FB3BF">Skip</T></Tap>
      </Row>
      <ScrollView ref={ref} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={onEnd} style={{ flex: 1 }}>
        {v.pages.map((pg: any, k: number) => (
          <View key={k} style={{ width: W, paddingHorizontal: 28, justifyContent: 'center', gap: 34 }}>
            <View style={{ height: 300, alignItems: 'center', justifyContent: 'center' }}>
              <View style={{ position: 'absolute', width: 280, height: 280, borderRadius: 140, backgroundColor: pg.acc, opacity: 0.12 }} />
              <View style={{ position: 'absolute', width: 196, height: 196, borderRadius: 98, backgroundColor: pg.acc, opacity: 0.2 }} />
              <View style={{ width: 116, height: 116, borderRadius: 36, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' }}><Ic d={pg.icon} size={56} sw={1.5} /></View>
              {OB_FLOAT[k].map((f, j) => (
                <Row key={j} gap={8} style={[{ position: 'absolute', backgroundColor: C.white, borderRadius: 16, paddingVertical: 10, paddingHorizontal: 12, ...shadow }, j === 0 ? { left: 0, top: 30 } : { right: 0, bottom: 40 }]}>
                  {f[2] ? <Icc d={f[2]} bg={C.tealLight} fg={C.tealDark} size={30} icon={14} /> : null}
                  <View>{f[0] ? <Mut s={11}>{f[0]}</Mut> : null}<T s={12} w={600}>{f[1]}</T></View>
                </Row>
              ))}
            </View>
            <Col gap={12}>
              <T s={12} w={500} c={pg.acc} style={{ letterSpacing: 1.2, textTransform: 'uppercase' }}>{pg.k}</T>
              <T s={30} w={600} c={C.white} lh={35}>{pg.t}</T>
              <T s={15} c="#B5C4CC" lh={23}>{pg.d}</T>
            </Col>
          </View>
        ))}
      </ScrollView>
      <Row style={{ justifyContent: 'space-between', paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}>
        <Row gap={6}>{v.dots.map((d: any, k: number) => <Tap key={k} onPress={d.go} label={'Page ' + (k + 1)} style={{ width: d.w, height: 8, borderRadius: 4, backgroundColor: d.bg }} />)}</Row>
        <Tap onPress={v.next} label={v.cta} style={{ height: 52, minWidth: 132, borderRadius: 26, backgroundColor: C.teal, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 22 }}>
          <T s={15} w={600} c={C.white}>{v.cta}</T><Ic d={I.arrow} size={16} color={C.white} />
        </Tap>
      </Row>
    </View>
  );
}

export function Auth() {
  const vals = useScreen('auth'); const a = vals.auth;
  return (
    <Page v={vals}>
      <Px gap={22} style={{ paddingTop: 20 }}>
        <Row gap={10}><Logo /><H3 style={{ letterSpacing: 0.6 }}>PG NET</H3></Row>
        <Col gap={6}><H1>{a.title}</H1><Mut>{a.sub}</Mut></Col>
        <Seg items={[{ label: 'Log in', cls: a.segL, go: a.toLogin }, { label: 'Sign up', cls: a.segS, go: a.toSignup }]} />
        <Col gap={14}>
          {a.signup ? (<>
            <Row gap={8}>{a.types.map((t: any) => <Chip key={t.label} label={t.label} cls={t.cls} onPress={t.go} style={{ flex: 1, paddingHorizontal: 4 }} />)}</Row>
            <Field label="Full name" value={a.name} h={a.onName} icon={I.user} placeholder="Marco Rossi" err={a.eName} autoCapitalize="words" />
          </>) : null}
          <Field label="Work email" value={a.email} h={a.onEmail} icon={I.mail} placeholder="name@company.com" err={a.eEmail} keyboardType="email-address" autoCapitalize="none" />
          <Field label="Password" value={a.pass} h={a.onPass} icon={I.lock} placeholder="At least 8 characters" err={a.ePass} secure={a.passType === 'password'} autoCapitalize="none" right={<Tap onPress={a.eye} label="Show password"><Ic d={I.eye} size={16} color={C.muted} /></Tap>} />
          {a.login ? <Tap onPress={a.forgot} style={{ alignSelf: 'flex-end' }}><T s={13} w={500} c={C.tealBtn}>Forgot password?</T></Tap> : null}
          {a.signup ? (<>
            <Check cls={a.termsBox} onPress={a.toggleTerms} check={I.check}><Mut s={13} lh={19}>I accept the Terms and Privacy policy. Marketing emails are optional.</Mut></Check>
            {a.hasETerms ? <T s={12} c={C.red}>{a.eTerms}</T> : null}
          </>) : null}
        </Col>
        <Btn label={a.cta} onPress={a.submit} />
        <Row gap={12}><View style={{ flex: 1, height: 1, backgroundColor: C.border }} /><Mut s={11}>or</Mut><View style={{ flex: 1, height: 1, backgroundColor: C.border }} /></Row>
        <Row gap={10}><Btn kind="ghost" label="Google" onPress={a.google} style={{ flex: 1 }} /><Btn kind="ghost" label="Apple" onPress={a.apple} style={{ flex: 1 }} /></Row>
        <Btn kind="tint" icon={I.play} label="Explore with the demo account" onPress={a.demo} />
        <Mut s={11} center>Demo: any valid email and an 8-character password log you in.</Mut>
      </Px>
    </Page>
  );
}

export function Home() {
  const vals = useScreen('home'); const h = vals.home;
  return (
    <Page v={vals} tab>
      <Row gap={12} style={{ paddingHorizontal: 20 }}>
        <Tap onPress={h.account} label="Account"><Icc bg={C.tealLight} size={46}><T s={15} w={600} c={C.tealDark}>MR</T></Icc></Tap>
        <Tap onPress={h.openAddr} style={{ flex: 1 }}>
          <Mut s={11}>Hello Marco · {h.addrLabel}</Mut>
          <Row gap={4}><Ic d={I.pin} size={15} /><T w={600} n={1} style={{ flexShrink: 1 }}>{h.addrLine}</T><Ic d={I.chevDown} size={15} /></Row>
        </Tap>
        <Rb d={I.bell} onPress={h.notifs} label="Notifications" badge={h.hasUnread ? String(h.unread) : ''} />
        <Tap onPress={h.sos} label="Emergency SOS" style={{ height: 40, paddingHorizontal: 13, borderRadius: 20, backgroundColor: C.red, flexDirection: 'row', alignItems: 'center', gap: 5 }}><Ic d={I.warning} size={15} color={C.white} /><T s={12} w={600} c={C.white} style={{ letterSpacing: 0.7 }}>SOS</T></Tap>
      </Row>
      <Px style={{ marginTop: 22 }}><H1>What do you need{'\n'}done today?</H1></Px>
      <Row gap={10} style={{ paddingHorizontal: 20, marginTop: 18 }}>
        <Tap onPress={h.search} style={{ flex: 1, height: 54, borderRadius: 27, backgroundColor: C.surface, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Ic d={I.search} color={C.muted} /><Mut>Services, products, experts</Mut></Tap>
        <Tap onPress={h.mic} label="Speak to the assistant" style={{ width: 54, height: 54, borderRadius: 27, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.mic} color={C.white} /></Tap>
      </Row>
      <Tap onPress={h.ask} style={{ marginHorizontal: 20, marginTop: 12, padding: 16, borderRadius: 20, backgroundColor: C.navy, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Icc d={I.agent} bg={C.teal} fg={C.white} />
        <View style={{ flex: 1 }}><T w={600} c={C.white}>Describe it to the assistant</T><T s={11} c="#9FB3BF">It compares offers. You confirm before paying.</T></View>
        <Ic d={I.arrow} color={C.white} />
      </Tap>
      {h.hasLive ? (
        <Card onPress={h.live.track} style={{ marginHorizontal: 20, marginTop: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderColor: '#BFE5E2', backgroundColor: C.tealTint }}>
          <Icc d={I.truck} bg={C.teal} fg={C.white} />
          <View style={{ flex: 1 }}><T w={600} n={1}>{h.live.pro} is on the way</T><Mut s={12} n={1}>{h.live.title} · {h.live.eta}</Mut></View>
          <Btn sm label="Track" onPress={h.live.track} style={{ height: 36 }} />
        </Card>
      ) : null}
      {h.hasNext ? (
        <Card onPress={h.next.go} style={{ marginHorizontal: 20, marginTop: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ width: 46, height: 50, borderRadius: 14, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}><T s={11} c="#9FB3BF">{h.next.mon}</T><T s={17} w={600} c={C.white}>{h.next.day}</T></View>
          <View style={{ flex: 1 }}><T w={600} n={1}>{h.next.title}</T><Mut s={12} n={1}>{h.next.pro} · {h.next.when}</Mut></View>
          <Ic d={I.chevRight} size={16} />
        </Card>
      ) : null}
      <Sec title="Services" action="See all" onPress={h.search} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, rowGap: 14 }}>
        {h.cats.map((c: any) => (
          <Tap key={c.label} onPress={c.go} style={{ width: '25%', alignItems: 'center', gap: 8 }}>
            <Icc d={c.icon} bg={c.bg} fg={c.fg} size={56} icon={24} />
            <T s={12} w={500}>{c.label}</T>
          </Tap>
        ))}
      </View>
      <HScroll style={{ marginTop: 18 }}>{h.quick.map((q: any) => <Chip key={q.label} label={q.label} icon={q.icon} onPress={q.go} />)}</HScroll>
      <Tap onPress={h.promo} style={{ marginHorizontal: 20, marginTop: 22, borderRadius: 22, backgroundColor: C.amberLight, padding: 18, gap: 6 }}>
        <Pill label="Promo of the week" bg={C.amber} fg={C.navy} />
        <T s={17} w={600}>Free sanitization up to 50 m²</T>
        <T s={12} c={C.amberText}>With any deep clean · code PGNET10</T>
      </Tap>
      <Sec title="Property experts" action="See all" onPress={h.consult} />
      <HScroll>{h.areas.map((a: any) => (
        <Tap key={a.label} onPress={a.go} style={{ width: 118, padding: 14, borderRadius: 20, backgroundColor: a.bg, gap: 22 }}>
          <Icc d={a.icon} bg={C.white} fg={a.fg} size={36} icon={16} /><T s={13} w={600} c={a.fg}>{a.label}</T>
        </Tap>
      ))}</HScroll>
      <Sec title="Top rated near you" action="More" onPress={h.search} />
      <HScroll gap={12}>{h.pros.map((p: any) => (
        <Card key={p.id} onPress={p.go} style={{ width: 208, overflow: 'hidden' }}>
          <Row style={{ height: 92, backgroundColor: p.bg, justifyContent: 'space-between', alignItems: 'flex-start', padding: 12, borderTopLeftRadius: 19, borderTopRightRadius: 19 }}>
            <Icc bg={C.white} size={44}><T s={15} w={600} c={p.fg}>{p.initials}</T></Icc>
            {p.today ? <Pill label="Today" bg={C.white} fg={C.tealDark} /> : null}
          </Row>
          <Col gap={4} style={{ padding: 14, paddingTop: 12 }}>
            <T w={600} n={1}>{p.name}</T>
            <Stars v={`${p.rating} (${p.reviews}) · ${p.km}`} />
            <T s={12} w={500} c={C.tealBtn}>from {p.from}</T>
          </Col>
        </Card>
      ))}</HScroll>
      {h.rebook.length ? <Sec title="Book again" /> : null}
      <Px gap={10}>{h.rebook.map((b: any) => (
        <Card key={b.id} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icc d={b.icon} bg={b.iBg} fg={b.iFg} />
          <View style={{ flex: 1 }}><T w={600} n={1}>{b.title}</T><Mut s={12} n={1}>{b.pro} · {b.total}</Mut></View>
          <Btn sm kind="tint" icon={I.refresh} label="Rebook" onPress={b.rebook} />
        </Card>
      ))}</Px>
      <Sec title="From the marketplace" action="Shop" onPress={h.shop} />
      <HScroll gap={12}>{h.prods.map((p: any) => (
        <Tap key={p.id} onPress={p.go} style={{ width: 150, gap: 8 }}>
          <View style={{ height: 150, borderRadius: 20, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}>
            <Art x={p} size={104} />
            {p.hasBadge ? <View style={{ position: 'absolute', top: 10, left: 10 }}><Pill label={p.badge} bg={C.navy} fg={C.white} /></View> : null}
          </View>
          <T s={13} w={500} n={2} lh={17}>{p.name}</T><T w={600}>{p.price}</T>
        </Tap>
      ))}</HScroll>
      <Tap onPress={h.account} style={{ marginHorizontal: 20, marginTop: 28, padding: 16, borderRadius: 20, backgroundColor: C.navy, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Icc d={I.gift} bg={C.amber} fg={C.navy} />
        <View style={{ flex: 1 }}><T w={600} c={C.white}>{h.points} loyalty points</T><T s={11} c="#9FB3BF">Earn on every booking and order</T></View>
        <Ic d={I.chevRight} size={16} color={C.white} />
      </Tap>
    </Page>
  );
}

export function Search() {
  const vals = useScreen('search'); const s = vals.search;
  const insets = useSafeAreaInsets();
  const Item = ({ x, sub, art }: { x: any; sub: string; art?: boolean }) => (
    <Tap onPress={x.go} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56 }}>
      {art ? <View style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: x.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={x} size={40} /></View> : x.initials ? <Icc bg={x.bg} size={36}><T s={12} w={600} c={x.fg}>{x.initials}</T></Icc> : <Icc d={x.icon} bg={x.bg} fg={x.fg} size={36} icon={16} />}
      <View style={{ flex: 1 }}><T w={500} n={1}>{x.label || x.name}</T>{sub ? <Mut s={11} n={1}>{sub}</Mut> : null}</View>
      <Ic d={I.chevRight} size={16} />
    </Tap>
  );
  return (
    <View style={{ flex: 1, backgroundColor: C.white, paddingTop: insets.top + 8 }}>
      <StatusBar style="dark" />
      <Row gap={10} style={{ paddingHorizontal: 20 }}>
        <Rb d={I.back} onPress={vals.hdr.back} label="Back" />
        <View style={{ flex: 1 }}>
          <Field value={s.q} h={s.onQ} icon={I.search} placeholder="Try ‘office cleaning’ or ‘cement’" onSubmit={s.onKey} autoCapitalize="none" right={s.hasQ ? <Tap onPress={s.clear} label="Clear"><Ic d={I.close} size={16} color={C.muted} /></Tap> : undefined} />
        </View>
      </Row>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: 40 }}>
        {s.noQ ? (<>
          {s.hasRecent ? (<>
            <Sec title="Recent" action="Clear" onPress={s.clearRecent} />
            <Px>{s.recent.map((r: any) => <Tap key={r.label} onPress={r.go} style={{ height: 46, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Ic d={I.history} size={16} /><T style={{ flex: 1 }}>{r.label}</T><Ic d={I.chevRight} size={16} /></Tap>)}</Px>
          </>) : null}
          <Sec title="Popular right now" />
          <Row gap={8} style={{ flexWrap: 'wrap', paddingHorizontal: 20 }}>{s.popular.map((x: any) => <Chip key={x.label} label={x.label} onPress={x.go} />)}</Row>
        </>) : (<>
          <Tap onPress={s.askAi} style={{ margin: 20, marginBottom: 0, padding: 14, borderRadius: 18, backgroundColor: C.tealTint, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icc d={I.agent} bg={C.navy} fg={C.white} size={36} icon={16} />
            <View style={{ flex: 1 }}><T w={600} n={1}>Ask the assistant about {s.qq}</T><Mut s={11}>It can compare offers and book for you</Mut></View>
            <Ic d={I.arrow} size={16} />
          </Tap>
          {s.hasCats ? (<><Sec title="Services" /><Px>{s.cats.map((x: any) => <Item key={x.label} x={x} sub="" />)}</Px></>) : null}
          {s.hasPros ? (<><Sec title="Companies" /><Px>{s.pros.map((x: any) => <Item key={x.id} x={x} sub={`★ ${x.rating} · ${x.sub} · ${x.km}`} />)}</Px></>) : null}
          {s.hasProds ? (<><Sec title="Products" /><Px>{s.prods.map((x: any) => <Item key={x.id} x={x} art sub={`${x.price} ${x.unit} · ${x.sellers} sellers`} />)}</Px></>) : null}
          {s.hasExps ? (<><Sec title="Experts" /><Px>{s.exps.map((x: any) => <Item key={x.id} x={x} sub={`${x.role} · ★ ${x.rating} · next ${x.next}`} />)}</Px></>) : null}
          {s.empty ? <View style={{ alignItems: 'center', padding: 40, gap: 10 }}><Icc d={I.search} bg={C.surface} fg={C.muted} size={56} icon={24} /><H3>No direct matches</H3><Mut s={13} center lh={19}>Try a simpler word, or let the assistant find the right service for {s.qq}.</Mut></View> : null}
        </>)}
      </ScrollView>
    </View>
  );
}

export { onEnter };
