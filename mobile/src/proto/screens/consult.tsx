// Consulting (areas, experts, profile, booking, video call) and the emergency flow.
import { useEffect, useRef } from 'react';
import { Animated, Pressable, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { I } from '../data';
import { useScreen } from '../index';
import { Page } from '../chrome';
import { Btn, C, Card, Check, Chip, Col, Day, Empty, FChip, Field, H1, H2, H3, HScroll, Hr, Ic, Icc, Lrow, Mut, Note, Opt, Pill, Px, Rb, Row, Sec, Slots, Soft, Steps, T, Tap, Tool, has, shadow } from '../ui';

function Mode({ m, compact }: { m: any; compact?: boolean }) {
  const on = has(m.cls, 'on');
  return (
    <Tap onPress={m.go} accessibilityState={{ selected: on }} style={{ flex: 1, minHeight: compact ? 50 : 76, borderRadius: 18, borderWidth: 1.5, borderColor: on ? C.teal : C.border, backgroundColor: on ? C.tealTint : C.white, alignItems: 'center', justifyContent: 'center', gap: compact ? 4 : 5, flexDirection: compact ? 'row' : 'column', paddingHorizontal: 4 }}>
      <Ic d={m.icon} size={compact ? 15 : 20} color={on ? C.tealDark : C.navy} />
      <T s={13} w={500} c={on ? C.tealDark : C.navy}>{m.label}</T>
      {m.fee ? <Mut s={11}>{m.fee}</Mut> : null}
    </Tap>
  );
}

export function ExpertCard({ e, full }: { e: any; full?: boolean }) {
  return (
    <Card onPress={e.go} style={{ padding: full ? 16 : 14, gap: 12 }}>
      <Row gap={12}>
        <Icc bg={e.bg} size={full ? 56 : 52}><T s={16} w={600} c={e.fg}>{e.initials}</T></Icc>
        <View style={{ flex: 1 }}>
          <H3 n={1}>{e.name}</H3>
          <Mut s={12}>{e.role} · {e.exp} · ★ {e.rating} ({e.reviews})</Mut>
          {!full ? <Row gap={4}><Ic d={I.shield} size={13} color={C.tealBtn} /><T s={11} w={500} c={C.tealBtn} n={1}>{e.reg}</T></Row> : null}
        </View>
        {!full ? <View style={{ alignItems: 'flex-end', gap: 6 }}><T w={600}>{e.fee}</T><Btn sm label="Book" onPress={e.book} style={{ height: 34 }} /></View> : null}
      </Row>
      {full ? (<>
        <Soft style={{ padding: 10, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 14 }}><Ic d={I.shield} size={15} /><View style={{ flex: 1 }}><T s={11} w={500} n={1}>{e.body}</T><Mut s={11}>{e.reg} · insured</Mut></View></Soft>
        <Row gap={6} style={{ flexWrap: 'wrap' }}>{e.areas.map((a: any) => <Pill key={a.label} label={a.label} bg={C.surface} fg={C.navySoft} />)}<Pill label={e.langs} icon={I.globe} bg={C.surface} fg={C.navySoft} /></Row>
        <Row gap={10} style={{ paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line }}>
          <View style={{ flex: 1 }}><T w={600}>{e.fee} <Mut s={11}>{e.feeUnit}</Mut></T><T s={11} w={500} c={C.tealBtn}>Next: {e.next}</T></View>
          <Btn sm label="Book" onPress={e.book} />
        </Row>
      </>) : null}
    </Card>
  );
}

export function Consult() {
  const vals = useScreen('consult'); const c = vals.consult;
  return (
    <Page v={vals} tab>
      <Px><H1>Property experts</H1><Mut lh={21} style={{ marginTop: 6 }}>Construction and real estate advice from registered, insured professionals.</Mut></Px>
      <Row gap={8} style={{ paddingHorizontal: 20, marginTop: 18 }}>{c.modes.map((m: any) => <Mode key={m.label} m={m} />)}</Row>
      <Mut s={11} style={{ marginHorizontal: 20, marginTop: 8 }}>{c.modeNote}</Mut>
      <Tap onPress={c.ask} style={{ marginHorizontal: 20, marginTop: 16, padding: 16, borderRadius: 22, backgroundColor: C.navy, gap: 12 }}>
        <Row gap={10}><Icc d={I.agent} bg={C.teal} fg={C.white} size={36} icon={16} /><T w={600} c={C.white}>Not sure who you need?</T></Row>
        <T s={13} c="#B5C4CC" lh={19}>Describe your situation. The assistant matches you with the right professional and explains the cost first.</T>
      </Tap>
      <HScroll style={{ marginTop: 12 }}>{c.sugg.map((s: any) => <Chip key={s.label} label={s.label} icon={s.icon} onPress={s.go} />)}</HScroll>
      <Sec title="Choose an area" action="All experts" onPress={c.all} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, rowGap: 12 }}>
        {c.areas.map((a: any) => (
          <Tap key={a.label} onPress={a.go} style={{ width: '48.3%', minHeight: 118, padding: 14, borderRadius: 20, backgroundColor: a.bg, justifyContent: 'space-between', gap: 14 }}>
            <Icc d={a.icon} bg={C.white} fg={a.fg} size={36} icon={16} />
            <View><T s={13} w={600} lh={17}>{a.label}</T><T s={11} c={a.fg}>{a.count}</T></View>
          </Tap>
        ))}
      </View>
      <Sec title="Top rated" action="See all" onPress={c.all} />
      <Px gap={10}>{c.top.map((e: any) => <ExpertCard key={e.id} e={e} />)}</Px>
      <Sec title="How it works" />
      <Px gap={12}>{c.how.map((h: any) => <Row key={h.n} gap={12} style={{ alignItems: 'flex-start' }}><Icc bg={C.navy} size={36}><T s={13} w={600} c={C.white}>{h.n}</T></Icc><View style={{ flex: 1 }}><T w={600}>{h.t}</T><Mut s={13}>{h.d}</Mut></View></Row>)}</Px>
    </Page>
  );
}

export function Experts() {
  const vals = useScreen('experts'); const x = vals.experts;
  return (
    <Page v={vals}>
      <HScroll>{x.areas.map((a: any) => <Chip key={a.label} label={a.label} cls={a.cls} onPress={a.go} />)}</HScroll>
      <Row gap={8} style={{ paddingHorizontal: 20, marginTop: 12 }}>{x.modes.map((m: any) => <Mode key={m.label} m={m} compact />)}</Row>
      <Row gap={8} style={{ paddingHorizontal: 20, marginTop: 12 }}><Tool icon={I.filter} label={x.fLabel} cls={x.fCls} onPress={x.filters} /><Tool icon={I.sort} label={x.sortLabel} onPress={x.sort} /></Row>
      {x.hasChips ? <HScroll style={{ marginTop: 10 }}>{x.chips.map((c: any) => <FChip key={c.label} label={c.label} onPress={c.go} close={I.close} />)}<Tap onPress={x.clear}><T s={13} w={500} c={C.tealBtn}>Clear all</T></Tap></HScroll> : null}
      {x.has ? <Px gap={12} style={{ marginTop: 14 }}>{x.list.map((e: any) => <ExpertCard key={e.id} e={e} full />)}</Px> : null}
      {x.empty ? <Empty icon={I.briefcase} title="No experts match" body="Change the filters or ask the assistant to find someone."><Btn sm label="Clear filters" onPress={x.clear} /><Btn sm kind="ghost" label="Ask the assistant" onPress={x.ask} /></Empty> : null}
    </Page>
  );
}

export function Expert() {
  const vals = useScreen('expert'); const e = vals.expert;
  return (
    <Page v={vals}>
      <Col gap={12} style={{ marginHorizontal: 20, marginTop: 4, padding: 20, borderRadius: 24, backgroundColor: e.bg, alignItems: 'center' }}>
        <Icc bg={C.white} size={84}><T s={26} w={600} c={e.fg}>{e.initials}</T></Icc>
        <View style={{ alignItems: 'center' }}><H2 center>{e.name}</H2><T s={13} c={e.fg}>{e.role} · {e.exp} experience</T></View>
        <T s={12}><T s={12} c={C.star}>★ </T>{e.rating} ({e.reviews} reviews) · {e.langs}</T>
      </Col>
      <Card style={{ marginHorizontal: 20, marginTop: 14, padding: 16, gap: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}><Row gap={8}><Ic d={I.shield} color={C.tealDark} /><H3 c={C.tealDark}>Verified professional</H3></Row><Tap onPress={e.verify}><T s={13} w={500} c={C.tealBtn}>Register ↗</T></Tap></Row>
        {e.checks.map((c: any) => <Row key={c.t} gap={10} style={{ alignItems: 'flex-start' }}><Icc d={I.check} bg={C.tealLight} fg={C.tealDark} size={24} icon={14} /><View style={{ flex: 1 }}><T s={13} w={500}>{c.t}</T><Mut s={11}>{c.d}</Mut></View></Row>)}
      </Card>
      <Px gap={10} style={{ marginTop: 20 }}><H3>About</H3><T lh={22}>{e.bio}</T><Row gap={6} style={{ flexWrap: 'wrap' }}>{e.areas.map((a: any) => <Pill key={a.label} label={a.label} bg={C.surface} fg={C.navySoft} />)}</Row></Px>
      <Px gap={10} style={{ marginTop: 20 }}>
        <H3>Fees</H3>
        {e.fees.map((f: any) => <Opt key={f.mode} cls={f.cls} onPress={f.go} radio={false}><Icc d={f.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={500}>{f.mode}</T><Mut s={11}>{f.note}</Mut></View><T w={600}>{f.fee}</T></Opt>)}
        <Mut s={11}>Plus VAT. Your card is held at booking and charged after the session.</Mut>
      </Px>
      <Px style={{ marginTop: 20, marginBottom: 10 }}><H3>Next available</H3></Px>
      <HScroll>{e.slots.map((s: any) => <Chip key={s.label} label={s.label} onPress={s.go} />)}</HScroll>
      <Px style={{ marginTop: 20 }}>
        <H3 style={{ marginBottom: 6 }}>Reviews</H3>
        {e.reviewsL.map((r: any) => <Col key={r.who} gap={4} style={{ paddingVertical: 12, borderTopWidth: 1, borderTopColor: C.line }}><T w={600}>{r.who} <T s={12} c={C.star}>★★★★★</T></T><T s={13} lh={20}>{r.text}</T></Col>)}
      </Px>
    </Page>
  );
}

export function CBook() {
  const vals = useScreen('cbook'); const b = vals.cbook;
  return (
    <Page v={vals}>
      <Steps items={b.steps} />
      {b.step1 ? (
        <Px gap={12} style={{ paddingTop: 22 }}>
          <H3>What is it about?</H3>
          {b.reasons.map((r: any) => <Opt key={r.label} cls={r.cls} onPress={r.go}><T style={{ flex: 1 }}>{r.label}</T></Opt>)}
          <H3 style={{ marginTop: 10 }}>How would you like to meet?</H3>
          <Row gap={8}>{b.modes.map((m: any) => <Mode key={m.label} m={m} />)}</Row>
          <H3 style={{ marginTop: 10 }}>Length</H3>
          <Row gap={8}>{b.durs.map((d: any) => <Chip key={d.label} label={d.label} cls={d.cls} onPress={d.go} style={{ flex: 1 }} />)}</Row>
        </Px>
      ) : null}
      {b.step2 ? (
        <Col gap={14} style={{ paddingTop: 22 }}>
          <Px><H3>Pick a day</H3></Px>
          <HScroll>{b.days.map((d: any) => <Day key={d.n} x={d} />)}</HScroll>
          {b.hasDate ? <Px gap={14}><H3>Time</H3><Slots items={b.slots} cols={3} /></Px> : <View style={{ marginHorizontal: 20 }}><Note kind="info" icon={I.calendar}>{`Pick a day to see ${b.name}’s free times.`}</Note></View>}
          <Px><Mut s={11}>{b.tz}</Mut></Px>
        </Col>
      ) : null}
      {b.step3 ? (
        <Px gap={14} style={{ paddingTop: 22 }}>
          <Card style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc bg={b.bg} size={44}><T w={600} c={b.fg}>{b.initials}</T></Icc><View style={{ flex: 1 }}><T w={600}>{b.name}</T><Mut s={11}>{b.sumMode} · {b.sumWhen}</Mut><Mut s={11}>{b.reasonTxt}</Mut></View></Card>
          <Field label="Your question" value={b.question} h={b.onQ} placeholder="Describe the property and what you need to decide. The expert reads this before the session." multiline rows={4} />
          <Col gap={8}>
            <T s={13} w={500}>Documents · optional</T>
            {b.docs.map((d: any, k: number) => <Soft key={k} style={{ padding: 10, paddingHorizontal: 12, flexDirection: 'row', gap: 8, borderRadius: 14 }}><Ic d={I.file} size={15} /><T s={13}>{d.name}</T></Soft>)}
            {b.canDoc ? <Tap onPress={b.addDoc} style={{ height: 40, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ic d={I.plus} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Attach plans, photos or contracts</T></Tap> : null}
          </Col>
          <Check cls={b.consent} onPress={b.tConsent} check={I.check}><T s={13} lh={19}>I agree to share my question and documents with {b.name} for this consultation (GDPR).</T></Check>
          <Card style={{ padding: 16 }}>{b.lines.map((x: any) => <Lrow key={x.l} l={x.l} v={x.v} />)}<Hr /><Lrow l="Total" v={b.total} big /></Card>
          <Opt radio={false} onPress={b.changePay}><Icc d={I.card} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><Mut s={11}>Pay with</Mut><T w={500}>{b.pay}</T></View><T s={13} w={500} c={C.tealBtn}>Change</T></Opt>
          <Mut s={11} lh={16}>Free to cancel or move until 24 h before. If the expert cancels or doesn’t join, you pay nothing.</Mut>
        </Px>
      ) : null}
      {b.hasErr ? <View style={{ marginHorizontal: 20, marginTop: 14 }}><Note kind="bad" icon={I.warning}>{b.err}</Note></View> : null}
    </Page>
  );
}

export function Call() {
  const vals = useScreen('call'); const c = vals.call;
  const insets = useSafeAreaInsets();
  const Cb = ({ cls, d, on, label, red }: { cls: string; d: string; on: () => void; label: string; red?: boolean }) => {
    const off = has(cls, 'off');
    return <Tap onPress={on} label={label} style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: red ? '#E5484D' : off ? C.white : 'rgba(255,255,255,.16)', alignItems: 'center', justifyContent: 'center' }}><Ic d={d} color={off ? C.navy : C.white} /></Tap>;
  };
  return (
    <View style={{ flex: 1, backgroundColor: '#0B1F2D' }}>
      <StatusBar style="light" />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <Icc bg={c.bg} size={132}><T s={40} w={600} c={c.fg}>{c.initials}</T></Icc>
        <H2 c={C.white}>{c.name}</H2>
        {c.connecting ? <T c="#9FB3BF">Connecting securely…</T> : <Row gap={8}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#E5484D' }} /><T c={C.tealBright}>{c.time}</T></Row>}
        <T s={13} c="#9FB3BF">{c.reason}</T>
      </View>
      <View style={{ position: 'absolute', top: insets.top + 10, left: 20 }}><Pill label="End-to-end encrypted" icon={I.lock} bg="rgba(255,255,255,.12)" fg={C.white} /></View>
      <View style={{ position: 'absolute', top: insets.top + 52, right: 20, width: 104, height: 144, borderRadius: 20, backgroundColor: C.navySoft, borderWidth: 2, borderColor: 'rgba(255,255,255,.2)', alignItems: 'center', justifyContent: 'center' }}>
        {c.camOn ? <T c="#9FB3BF">You</T> : <Ic d={I.video} color="#9FB3BF" />}
      </View>
      <Row gap={16} style={{ justifyContent: 'center', paddingBottom: insets.bottom + 40 }}>
        <Cb cls={c.micCls} d={I.mic} on={c.mic} label="Microphone" />
        <Cb cls={c.camCls} d={I.video} on={c.cam} label="Camera" />
        <Cb cls="cbtn" d={I.chat} on={c.chat} label="Chat" />
        <Cb cls="cbtn" d={I.hangup} on={c.end} label="End call" red />
      </Row>
    </View>
  );
}

export function Sos() {
  const vals = useScreen('sos'); const s = vals.sos;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 4 }}>
        <Tap onPress={s.call112} style={{ padding: 14, borderRadius: 18, backgroundColor: C.red, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icc d={I.phone} bg="rgba(255,255,255,.2)" fg={C.white} size={36} icon={16} />
          <View style={{ flex: 1 }}><T w={600} c={C.white}>Anyone hurt or in danger?</T><T s={11} c="#FFD9D7">Fire, gas smell, sparks, collapse: call 112 first</T></View>
          <View style={{ height: 34, paddingHorizontal: 14, borderRadius: 17, backgroundColor: C.white, justifyContent: 'center' }}><T s={13} w={600} c={C.red}>112</T></View>
        </Tap>
        <H3 style={{ marginTop: 4 }}>What happened?</H3>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
          {s.types.map((t: any) => { const on = has(t.cls, 'on'); return (
            <Tap key={t.label} onPress={t.go} accessibilityState={{ selected: on }} style={{ width: '48.5%', borderRadius: 18, borderWidth: 1.5, borderColor: on ? C.red : '#F0DCDB', backgroundColor: on ? C.redLight : C.white, padding: 14, gap: 8 }}>
              <Icc d={t.icon} bg={C.redLight} fg={C.red} size={36} icon={16} />
              <View><T s={13} w={600}>{t.label}</T><Mut s={11}>{t.sub}</Mut></View>
            </Tap>
          ); })}
        </View>
        <Opt radio={false} onPress={s.changeAddr}><Icc d={I.pin} bg={C.redLight} fg={C.red} size={36} icon={16} /><View style={{ flex: 1 }}><Mut s={11}>{s.addrLabel}</Mut><T w={500} n={1}>{s.addr}</T></View><T s={13} w={500} c={C.tealBtn}>Change</T></Opt>
        <Field label="Details · optional" value={s.desc} h={s.onDesc} placeholder="Where is it, is water still flowing, which floor…" multiline rows={2} />
        <Row gap={8}>
          {s.photos.map((p: any) => <View key={p.k} style={{ width: 60, height: 60, borderRadius: 14, backgroundColor: C.redLight, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.camera} color={C.red} /></View>)}
          {s.canPhoto ? <Tap onPress={s.addPhoto} label="Add photo" style={{ width: 60, height: 60, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#E6B3B1', alignItems: 'center', justifyContent: 'center' }}><Ic d={I.camera} color={C.red} /></Tap> : null}
          <Mut s={11} style={{ flex: 1 }}>Photos help the team bring the right equipment</Mut>
        </Row>
        {s.picked ? (<>
          <Card style={{ padding: 16, gap: 8, borderColor: '#F0DCDB' }}>
            <Row style={{ justifyContent: 'space-between' }}><T w={600}>Call-out fee</T><H3>{s.fee} <Mut s={11}>+ VAT</Mut></H3></Row>
            <Mut s={13} lh={19}>Covers arrival and assessment by {s.team}. They send a quote on site and work only starts after you approve it. Free to cancel until a team accepts, and for 2 minutes after.</Mut>
          </Card>
          <Col gap={8}><H3>Meanwhile, if it’s safe</H3>{s.tips.map((x: any) => <Row key={x.t} gap={8} style={{ alignItems: 'flex-start' }}><Ic d={I.check} size={15} /><T s={13} style={{ flex: 1 }}>{x.t}</T></Row>)}</Col>
        </>) : null}
        {s.hasErr ? <Note kind="bad" icon={I.warning}>{s.err}</Note> : null}
        <Pressable onPressIn={s.start} onPressOut={s.end} accessibilityRole="button" accessibilityLabel="Hold to request emergency help" style={{ height: 62, borderRadius: 31, backgroundColor: C.red, overflow: 'hidden', justifyContent: 'center', alignItems: 'center', marginTop: 4 }}>
          <View style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: s.holdW, backgroundColor: '#8E1F1C' }} />
          <Row gap={8}><Ic d={I.warning} color={C.white} /><T s={15} w={600} c={C.white}>{s.holdTxt}</T></Row>
        </Pressable>
        <Mut s={11} center>Hold for about a second so it can’t be sent by accident.</Mut>
      </Px>
    </Page>
  );
}

export function SosMatch() {
  const vals = useScreen('sosmatch'); const m = vals.sosmatch;
  const insets = useSafeAreaInsets();
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => { const a = Animated.loop(Animated.timing(pulse, { toValue: 1, duration: 1800, useNativeDriver: true })); a.start(); return () => a.stop(); }, [pulse]);
  return (
    <View style={{ flex: 1, backgroundColor: C.navy, alignItems: 'center', paddingTop: insets.top + 80, paddingHorizontal: 28, paddingBottom: insets.bottom + 24, gap: 16 }}>
      <StatusBar style="light" />
      <View style={{ width: 180, height: 180, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: '#E5484D', opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.6, 0] }), transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 2.1] }) }] }} />
        <Icc d={I.warning} bg={C.red} fg={C.white} size={90} icon={30} />
      </View>
      <H2 c={C.white} center>Finding the nearest team</H2>
      <T c="#B5C4CC" lh={21} center>{m.title} at {m.addr}. 4 certified teams nearby have your request. Usually under 5 minutes.</T>
      <Col gap={10} style={{ alignSelf: 'stretch', marginTop: 12, padding: 16, borderRadius: 20, backgroundColor: 'rgba(255,255,255,.07)' }}>
        <T w={600} c={C.white}>While you wait</T>
        {m.tips.map((x: any) => <Row key={x.t} gap={8} style={{ alignItems: 'flex-start' }}><Ic d={I.check} size={15} color="#D7E1E6" /><T s={13} c="#D7E1E6" style={{ flex: 1 }}>{x.t}</T></Row>)}
      </Col>
      <View style={{ flex: 1 }} />
      <Tap onPress={m.cancel} style={{ alignSelf: 'stretch', height: 52, borderRadius: 26, borderWidth: 1.5, borderColor: 'rgba(255,255,255,.3)', alignItems: 'center', justifyContent: 'center' }}><T s={15} w={600} c={C.white}>Cancel request · free</T></Tap>
    </View>
  );
}

export { shadow };
