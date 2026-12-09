// Services: company list, company profile, booking wizard, success, bookings, booking detail, live tracking.
import { View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { ScrollView } from 'react-native';
import { I } from '../data';
import { useScreen } from '../index';
import { Page } from '../chrome';
import { Btn, C, Card, Check, Chip, Col, Day, Empty, FChip, Field, H1, H2, H3, HScroll, Hr, Ic, Icc, Lrow, Mut, Note, Opt, Pill, Px, Rb, Row, Seg, Slots, Soft, Stars, Steps, T, Tap, Timeline, Tool, has } from '../ui';

const Skel = ({ h }: { h: number }) => <View style={{ height: h, borderRadius: 20, backgroundColor: '#EEF2F4' }} />;

export function ProCard({ p }: { p: any }) {
  return (
    <Card onPress={p.go} style={{ padding: 16, gap: 12 }}>
      <Row gap={12}>
        <Icc bg={p.bg} size={52} radius={16}><T s={16} w={600} c={p.fg}>{p.initials}</T></Icc>
        <View style={{ flex: 1 }}><H3 n={1}>{p.name}</H3><Stars v={`${p.rating} (${p.reviews}) · ${p.km} · ${p.sub}`} /></View>
        <Rb d={I.heart} onPress={p.fav} label="Save" bg={C.white} fill={p.favFill} color={p.favStroke} />
      </Row>
      <Row gap={6} style={{ flexWrap: 'wrap' }}>{p.badges.map((b: any) => <Pill key={b.label} label={b.label} icon={I.check} bg={C.surface} fg={C.navySoft} />)}</Row>
      <Row gap={10} style={{ paddingTop: 10, borderTopWidth: 1, borderTopColor: C.line }}>
        <View style={{ flex: 1 }}><Mut s={11}>From</Mut><T w={600}>{p.from}</T></View>
        {p.today ? <Pill label="Available today" icon={I.clock} bg={C.tealLight} fg={C.tealDark} /> : <Mut s={11}>{p.resp}</Mut>}
        <Btn sm label="Book" onPress={p.book} />
      </Row>
    </Card>
  );
}

export function List() {
  const vals = useScreen('list'); const l = vals.list;
  return (
    <Page v={vals}>
      <HScroll>{l.subs.map((x: any) => <Chip key={x.label} label={x.label} cls={x.cls} onPress={x.go} />)}</HScroll>
      <Row gap={8} style={{ paddingHorizontal: 20, marginTop: 12 }}><Tool icon={I.filter} label={l.fLabel} cls={l.fCls} onPress={l.filters} /><Tool icon={I.sort} label={l.sortLabel} onPress={l.sort} /></Row>
      {l.hasChips ? <HScroll style={{ marginTop: 10 }}>{l.chips.map((c: any) => <FChip key={c.label} label={c.label} onPress={c.go} close={I.close} />)}<Tap onPress={l.clear}><T s={13} w={500} c={C.tealBtn}>Clear all</T></Tap></HScroll> : null}
      {l.promo ? <View style={{ marginHorizontal: 20, marginTop: 14 }}><Note kind="warn" icon={I.gift}>Promo of the week: free sanitization up to 50 m² with any deep clean. Use code PGNET10 at checkout.</Note></View> : null}
      {l.loading ? <Px gap={12} style={{ marginTop: 14 }}><Skel h={150} /><Skel h={150} /><Skel h={150} /></Px> : null}
      {l.ready ? <Px gap={12} style={{ marginTop: 14 }}>{l.pros.map((p: any) => <ProCard key={p.id} p={p} />)}</Px> : null}
      {l.empty ? <Empty icon={I.filter} title="No companies match these filters" body="Remove a filter, or ask the assistant to find someone for you."><Btn sm label="Clear filters" onPress={l.clear} /><Btn sm kind="ghost" label="Ask the assistant" onPress={l.ask} /></Empty> : null}
      <Tap onPress={l.ask} style={{ margin: 20, marginBottom: 0, padding: 14, borderRadius: 18, backgroundColor: C.surface, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Icc d={I.agent} bg={C.navy} fg={C.white} size={36} icon={16} />
        <View style={{ flex: 1 }}><T w={600}>Not sure who to pick?</T><Mut s={11}>The assistant compares totals for your exact job</Mut></View>
        <Ic d={I.chevRight} size={16} />
      </Tap>
    </Page>
  );
}

export function Pro() {
  const vals = useScreen('pro'); const p = vals.pro;
  return (
    <Page v={vals}>
      <Col gap={14} style={{ marginHorizontal: 20, marginTop: 4, padding: 20, borderRadius: 24, backgroundColor: p.bg }}>
        <Row gap={14}><Icc bg={C.white} size={64} radius={20}><T s={22} w={600} c={p.fg}>{p.initials}</T></Icc><View style={{ flex: 1 }}><H2>{p.name}</H2><T s={13} c={p.fg}>{p.cat} · {p.sub}</T></View></Row>
        <Row gap={6} style={{ flexWrap: 'wrap' }}>{p.badges.map((b: any) => <Pill key={b.label} label={b.label} icon={I.shield} bg={C.white} fg={C.navy} />)}</Row>
      </Col>
      <Row gap={8} style={{ marginHorizontal: 20, marginTop: 14 }}>
        {[[`★ ${p.rating}`, `${p.reviews} reviews`], [p.jobs, 'jobs done'], [String(p.since), 'in business']].map((x) => <Soft key={x[1]} style={{ flex: 1, padding: 12, alignItems: 'center' }}><H3>{x[0]}</H3><Mut s={11}>{x[1]}</Mut></Soft>)}
      </Row>
      <Row style={{ marginHorizontal: 20, marginTop: 18 }}>{p.tabs.map((t: any) => { const on = has(t.cls, 'on'); return <Tap key={t.label} onPress={t.go} style={{ flex: 1, height: 44, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: on ? C.teal : C.line }}><T w={500} c={on ? C.navy : '#7D8F9A'}>{t.label}</T></Tap>; })}</Row>
      {p.tAbout ? (
        <Px gap={18} style={{ paddingTop: 18 }}>
          <T lh={22}>{p.about}</T>
          <Card style={{ padding: 16, gap: 12 }}>
            <Row gap={8}><Ic d={I.shield} color={C.tealDark} /><H3 c={C.tealDark}>Verified by PG NET</H3></Row>
            {p.checks.map((c: any) => <Row key={c.t} gap={10} style={{ alignItems: 'flex-start' }}><Icc d={I.check} bg={C.tealLight} fg={C.tealDark} size={24} icon={14} /><View><T s={13} w={500}>{c.t}</T><Mut s={11}>{c.d}</Mut></View></Row>)}
          </Card>
          <Col gap={10}><H3>The team</H3><Row gap={12}>{p.team.map((m: any) => <View key={m.label} style={{ alignItems: 'center', gap: 4 }}><Icc bg={p.bg} size={44}><T w={600} c={p.fg}>{m.init}</T></Icc><T s={11}>{m.label}</T></View>)}</Row></Col>
          <Row gap={10}><Ic d={I.pin} size={16} color={C.muted} /><Mut s={13} style={{ flex: 1 }}>{p.addr} · {p.km} from you · {p.resp}</Mut></Row>
          <Tap onPress={p.ask} style={{ padding: 14, borderRadius: 18, backgroundColor: C.tealTint, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={I.agent} bg={C.navy} fg={C.white} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>Ask the assistant about {p.name}</T><Mut s={11}>Prices, availability, what is included</Mut></View><Ic d={I.chevRight} size={16} /></Tap>
          <Tap onPress={p.report}><Mut s={11} style={{ textDecorationLine: 'underline' }}>Report this profile</Mut></Tap>
        </Px>
      ) : null}
      {p.tPrices ? (
        <Px gap={14} style={{ paddingTop: 18 }}>
          <Card style={{ padding: 16, gap: 8 }}><Mut s={11}>Base price</Mut><H2>{p.priceUnit}</H2><Mut s={13}>Example: {p.example} before VAT and fees</Mut></Card>
          <H3>Extras</H3>
          <View>{p.extras.map((x: any) => <View key={x.label} style={{ borderBottomWidth: 1, borderBottomColor: C.line, paddingVertical: 6 }}><Lrow l={x.label} v={x.price} /></View>)}</View>
          <Note kind="info" icon={I.info}>Free cancellation until 24 h before the start. Your card is held when you book and charged only after the job.</Note>
          <Note kind="ok" icon={I.shield}>PG NET Guarantee: if the job isn’t done as agreed, we send someone to fix it or refund you. Covers jobs booked and paid in the app.</Note>
        </Px>
      ) : null}
      {p.tReviews ? (
        <Px gap={16} style={{ paddingTop: 18 }}>
          <Row gap={18}>
            <View style={{ alignItems: 'center' }}><T s={40} w={600}>{p.rating}</T><T c={C.star}>★★★★★</T><Mut s={11}>{p.reviews} reviews</Mut></View>
            <Col gap={5} style={{ flex: 1 }}>{p.bars.map((b: any) => <Row key={b.k} gap={8}><Mut s={11} style={{ width: 10 }}>{b.k}</Mut><View style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: C.line, overflow: 'hidden' }}><View style={{ width: b.w, height: 6, backgroundColor: C.amber }} /></View><Mut s={11} style={{ width: 30, textAlign: 'right' }}>{b.pc}</Mut></Row>)}</Col>
          </Row>
          <Mut s={11}>Only customers who booked and paid through PG NET can leave a review.</Mut>
          {p.reviewsL.map((r: any) => <Col key={r.who} gap={6} style={{ paddingVertical: 14, borderTopWidth: 1, borderTopColor: C.line }}><Row style={{ justifyContent: 'space-between' }}><T w={600}>{r.who}</T><Mut s={11}>{r.when}</Mut></Row><T s={12} c={C.star}>{r.stars}</T><T s={13} lh={20}>{r.text}</T></Col>)}
        </Px>
      ) : null}
    </Page>
  );
}

export function Wizard() {
  const vals = useScreen('wizard'); const w = vals.wizard;
  return (
    <Page v={vals}>
      <Steps items={w.steps} />
      {w.step1 ? (
        <Px gap={22} style={{ paddingTop: 22 }}>
          <Col gap={12}>
            <H3>{w.sizeLabel}</H3>
            <Card style={{ padding: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Rb d={I.minus} onPress={w.dec} label="Less" />
              <View style={{ alignItems: 'center' }}><T s={28} w={600}>{w.size}</T><Mut s={11}>{w.unit}</Mut></View>
              <Rb d={I.plus} onPress={w.inc} label="More" bg={C.navy} color={C.white} />
            </Card>
            <Row gap={8}>{w.presets.map((x: any) => <Chip key={x.label} label={x.label} cls={x.cls} onPress={x.go} style={{ flex: 1, paddingHorizontal: 2 }} />)}</Row>
            <Mut s={11} lh={16}>Rate {w.rate}. Not sure of the size? The team checks it on arrival and the price only changes if you agree.</Mut>
          </Col>
          <Col gap={12}><H3>Extras</H3>{w.extras.map((x: any) => (
            <View key={x.label} style={{ padding: 12, borderRadius: 16, borderWidth: 1.5, borderColor: C.line }}><Check cls={x.cls} onPress={x.go} check={I.check}><Row style={{ justifyContent: 'space-between' }}><T>{x.label}</T><T w={600}>{x.price}</T></Row></Check></View>
          ))}</Col>
          <Field label="Notes for the team" value={w.notes} h={w.onNotes} placeholder="Access, parking, alarm codes, what matters most…" multiline />
          <Col gap={10}>
            <H3>Photos <Mut s={13}>· optional, helps get the price right</Mut></H3>
            <Row gap={8} style={{ flexWrap: 'wrap' }}>
              {w.photos.map((ph: any) => <Tap key={ph.k} onPress={ph.rm} label="Remove photo" style={{ width: 72, height: 72, borderRadius: 16, backgroundColor: C.blueLight, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.camera} color={C.navySoft} /></Tap>)}
              {w.canPhoto ? <Tap onPress={w.addPhoto} label="Add photo" style={{ width: 72, height: 72, borderRadius: 16, borderWidth: 1.5, borderStyle: 'dashed', borderColor: '#B8C9CF', alignItems: 'center', justifyContent: 'center', gap: 4 }}><Ic d={I.plus} color={C.muted} /><Mut s={11}>Add</Mut></Tap> : null}
            </Row>
          </Col>
        </Px>
      ) : null}
      {w.step2 ? (
        <Px gap={12} style={{ paddingTop: 22 }}>
          <H3>Where should the team go?</H3>
          {w.addrs.map((a: any) => <Opt key={a.label + a.line} cls={a.cls} onPress={a.go}><Icc d={a.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{a.label}</T><Mut s={13}>{a.line}</Mut>{a.hasNote ? <Mut s={11}>{a.note}</Mut> : null}</View></Opt>)}
          <Tap onPress={w.newAddr} style={{ height: 48, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ic d={I.plus} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Add a new address</T></Tap>
        </Px>
      ) : null}
      {w.step3 ? (
        <Col gap={14} style={{ paddingTop: 22 }}>
          <Px><H3>Pick a day</H3></Px>
          <HScroll>{w.days.map((d: any) => <Day key={d.n} x={d} />)}</HScroll>
          {w.hasDate ? <Px gap={14}><H3>Start time</H3><Slots items={w.slots} /></Px> : <View style={{ marginHorizontal: 20 }}><Note kind="info" icon={I.calendar}>Pick a day to see the times this company has free.</Note></View>}
          {w.recurring ? (<><Px><H3>How often?</H3></Px><HScroll>{w.freqs.map((f: any) => <Chip key={f.label} label={f.label} cls={f.cls} onPress={f.go} />)}</HScroll><Px><Mut s={11}>Regular cleans keep the same team. Skip or cancel any visit.</Mut></Px></>) : null}
        </Col>
      ) : null}
      {w.step4 ? (
        <Px gap={14} style={{ paddingTop: 22 }}>
          <Card style={{ paddingHorizontal: 16, paddingVertical: 4 }}>
            {[[I.spray, 'Service', `${w.title} · ${w.sumSize}`, w.editDetails], [I.pin, 'Address', w.sumAddr, w.editAddr], [I.calendar, 'When', w.sumWhen, w.editDate]].map((r: any, k) => (
              <Row key={r[1]} gap={12} style={{ paddingVertical: 12, borderBottomWidth: k < 2 ? 1 : 0, borderBottomColor: C.line }}>
                <Ic d={r[0]} size={16} /><View style={{ flex: 1 }}><Mut s={11}>{r[1]}</Mut><T w={500}>{r[2]}</T></View>
                <Tap onPress={r[3]}><T s={13} w={500} c={C.tealBtn}>Edit</T></Tap>
              </Row>
            ))}
          </Card>
          <View>{w.lines.map((x: any) => <Lrow key={x.l} l={x.l} v={x.v} />)}<Hr /><Lrow l="Total" v={w.total} big /></View>
          {w.promoNo ? (
            <Col gap={6}>
              <Row gap={8}><Field value={w.promo} h={w.onPromo} icon={I.percent} placeholder="Promo code" autoCapitalize="characters" style={{ flex: 1 }} /><Btn sm kind="navy" label="Apply" onPress={w.applyPromo} style={{ height: 52, borderRadius: 26 }} /></Row>
              {w.hasPromoErr ? <T s={12} c={C.red}>{w.promoErr}</T> : null}
            </Col>
          ) : <Note kind="ok" icon={I.check}>PGNET10 applied: 10% off this booking.</Note>}
          <Opt radio={false} onPress={w.changePay}><Icc d={w.payIcon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><Mut s={11}>Pay with</Mut><T w={500}>{w.pay}</T></View><T s={13} w={500} c={C.tealBtn}>Change</T></Opt>
          <Note kind="ok" icon={I.shield}>Your card is only held now. We charge it when the job is marked complete. Covered by the PG NET Guarantee.</Note>
          <Mut s={11} lh={16}>Free cancellation until 24 h before, or within 10 minutes of booking. By confirming you accept the company’s terms and PG NET’s Terms of service.</Mut>
        </Px>
      ) : null}
      {w.hasErr ? <View style={{ marginHorizontal: 20, marginTop: 14 }}><Note kind="bad" icon={I.warning}>{w.err}</Note></View> : null}
    </Page>
  );
}

export function Success() {
  const vals = useScreen('success'); const s = vals.success;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 60, alignItems: 'center' }}>
        <Icc bg={C.teal} size={104}><Ic d={I.check} size={48} color={C.white} sw={2.4} /></Icc>
        <H1 center>{s.title}</H1>
        <Mut lh={21} center style={{ maxWidth: 300 }}>{s.sub}</Mut>
        <Pill label={`Ref. ${s.ref} · ${s.status}`} bg={C.surface} fg={C.navySoft} />
        <Card style={{ alignSelf: 'stretch', paddingHorizontal: 16, paddingVertical: 8, marginTop: 8 }}>
          {s.rows.map((r: any) => <View key={r.l} style={{ borderBottomWidth: 1, borderBottomColor: C.line, paddingVertical: 5 }}><Lrow l={r.l} v={r.v} /></View>)}
          <Row gap={6} style={{ paddingVertical: 12 }}><Ic d={I.gift} size={15} color={C.tealBtn} /><T s={12} w={500} c={C.tealBtn}>{s.points}</T></Row>
        </Card>
        {s.notOrder ? <Tap onPress={s.cal} style={{ height: 44, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ic d={I.calendar} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Add to calendar</T></Tap> : null}
        <Col gap={10} style={{ alignSelf: 'stretch', marginTop: 12 }}><Btn label={s.primary} onPress={s.go} /><Btn kind="ghost" label="Back to home" onPress={s.home} /></Col>
      </Px>
    </Page>
  );
}

function DateBlock({ b }: { b: any }) {
  return <View style={{ width: 48, height: 54, borderRadius: 15, backgroundColor: C.navy, alignItems: 'center', justifyContent: 'center' }}><T s={11} c="#9FB3BF">{b.mon}</T><T s={18} w={600} c={C.white}>{b.day}</T></View>;
}
export function Bookings() {
  const vals = useScreen('bookings'); const b = vals.bookings;
  const Thumb = ({ x }: { x: any }) => <View style={{ width: 56, height: 56, borderRadius: 14, backgroundColor: x.tint, alignItems: 'center', justifyContent: 'center' }}><ArtSmall x={x} /></View>;
  return (
    <Page v={vals} tab>
      <Row style={{ paddingHorizontal: 20, justifyContent: 'space-between' }}><H1>Bookings</H1><Rb d={I.agent} onPress={b.ask} label="Ask the assistant" /></Row>
      <View style={{ marginHorizontal: 20, marginTop: 18 }}><Seg items={b.segs} /></View>
      {b.tUp ? (
        <Px gap={12} style={{ marginTop: 16 }}>
          {b.up.map((x: any) => (
            <Card key={x.id} onPress={x.go} style={{ padding: 14, gap: 12 }}>
              <Row gap={12}><DateBlock b={x} /><View style={{ flex: 1 }}><T w={600} n={1}>{x.title}</T><Mut s={12} n={1}>{x.pro}</Mut><Mut s={12} n={1}>{x.when}</Mut></View><Pill label={x.status} bg={x.sBg} fg={x.sFg} /></Row>
              {x.live ? <Row gap={10} style={{ paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line }}><View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.teal }} /><T s={13} w={500} style={{ flex: 1 }}>{x.eta}</T><Btn sm icon={I.pin} label="Track live" onPress={x.track} /></Row> : null}
            </Card>
          ))}
          {b.noUp ? <Empty icon={I.calendar} title="Nothing booked yet" body="Book a service or a consultation and it shows up here."><Btn sm label="Find a service" onPress={b.book} /></Empty> : null}
        </Px>
      ) : null}
      {b.tPast ? (
        <Px gap={12} style={{ marginTop: 16 }}>
          {b.past.map((x: any) => (
            <Card key={x.id} onPress={x.go} style={{ padding: 14, gap: 12 }}>
              <Row gap={12}><Icc d={x.icon} bg={x.iBg} fg={x.iFg} /><View style={{ flex: 1 }}><T w={600} n={1}>{x.title}</T><Mut s={12} n={1}>{x.pro} · {x.when}</Mut></View><View style={{ alignItems: 'flex-end', gap: 4 }}><T w={600}>{x.total}</T><Pill label={x.status} bg={x.sBg} fg={x.sFg} /></View></Row>
              <Row gap={8} style={{ paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line }}>
                {x.canRate ? <Btn sm kind="tint" label="★ Rate" onPress={x.rate} style={{ flex: 1 }} /> : null}
                {x.rated ? <Mut s={12} style={{ flex: 1 }}>Rated · thank you</Mut> : null}
                <Btn sm kind="ghost" icon={I.refresh} label="Book again" onPress={x.rebook} style={{ flex: 1 }} />
              </Row>
            </Card>
          ))}
          {b.noPast ? <Empty icon={I.calendar} title="No past bookings" /> : null}
        </Px>
      ) : null}
      {b.tOrders ? (
        <Px gap={12} style={{ marginTop: 16 }}>
          {b.hasQuotes ? <H3>Bulk quotes</H3> : null}
          {b.quotes.map((q: any) => <Card key={q.id} onPress={q.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={q} /><View style={{ flex: 1 }}><T w={600} n={1}>{q.name}</T><Mut s={12}>{q.qty} · {q.id}</Mut></View><Pill label={q.status} bg={q.sBg} fg={q.sFg} /></Card>)}
          {b.hasQuotes ? <H3 style={{ marginTop: 8 }}>Orders</H3> : null}
          {b.orders.map((o: any) => <Card key={o.id} onPress={o.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={o} /><View style={{ flex: 1 }}><T w={600} n={1}>{o.title}</T><Mut s={12} n={1}>{o.id} · {o.date} · {o.total}</Mut><Mut s={11} n={1}>{o.eta}</Mut></View><Pill label={o.status} bg={o.sBg} fg={o.sFg} /></Card>)}
          {b.noOrders ? <Empty icon={I.box} title="No orders yet"><Btn sm label="Visit the marketplace" onPress={b.shop} /></Empty> : null}
        </Px>
      ) : null}
    </Page>
  );
}
function ArtSmall({ x }: { x: any }) {
  return <Svg width={44} height={44} viewBox="0 0 100 100">{[0, 1, 2, 3, 4, 5].map((k) => (x['a' + k] ? <Path key={k} d={x['a' + k]} fill={x['f' + k]} /> : null))}</Svg>;
}

export function Booking() {
  const vals = useScreen('booking'); const b = vals.booking;
  const Line = ({ l, v, first }: { l: string; v: string; first?: boolean }) => <View style={{ borderTopWidth: first ? 0 : 1, borderTopColor: C.line, paddingVertical: 6 }}><Lrow l={l} v={v} wrap /></View>;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 4 }}>
        <Row gap={8}><Pill label={b.status} bg={b.sBg} fg={b.sFg} /><Pill label={b.kind} bg={C.surface} fg={C.muted} /></Row>
        <H2>{b.when}</H2>
        {b.canTrack ? <Tap onPress={b.track} style={{ padding: 14, borderRadius: 20, backgroundColor: C.navy, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={I.truck} bg={C.teal} fg={C.white} size={40} icon={16} /><View style={{ flex: 1 }}><T w={600} c={C.white}>{b.eta}</T><T s={11} c="#9FB3BF">Open live tracking</T></View><Ic d={I.chevRight} size={16} color={C.white} /></Tap> : null}
        {b.arrived ? <Card style={{ padding: 16, gap: 10, borderColor: '#BFE5E2', backgroundColor: C.tealTint }}><T w={600}>The team is at the door</T><Mut s={13}>Give them this code so the job starts on the record.</Mut><T s={34} w={600} style={{ letterSpacing: 8 }}>{b.code}</T><Btn sm label="Team checked in · start job" onPress={b.checkin} style={{ alignSelf: 'flex-start' }} /></Card> : null}
        {b.working ? <Note kind="ok" icon={I.clock}>{`Job in progress · ${b.workLeft}. You’ll get before and after photos when it’s done.`}</Note> : null}
        {b.cancelled ? <Note kind="bad" icon={I.info}>{b.refund}</Note> : null}
        <Card onPress={b.proGo} style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icc bg={b.pv.bg} size={44}><T s={13} w={600} c={b.pv.fg}>{b.pv.initials}</T></Icc>
          <View style={{ flex: 1 }}><T w={600} n={1}>{b.pro}</T><Mut s={11} n={1}>{b.proSub}</Mut></View>
          <Rb d={I.chat} onPress={b.chat} label="Message" /><Rb d={I.phone} onPress={b.call} label="Call" />
        </Card>
        {b.canJoin ? <><Btn icon={I.video} label="Join the call" onPress={b.join} /><Mut s={11} center>The room opens 10 minutes before the start. In this demo it is open now.</Mut></> : null}
        <Card style={{ padding: 16 }}><H3 style={{ marginBottom: 14 }}>Progress</H3><Timeline items={b.steps} /></Card>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 6 }}>
          {b.hasSize ? <Line first l="Size" v={b.size} /> : null}
          {b.isConsult ? <Line first l="Session" v={`${b.mode} · ${b.dur}`} /> : null}
          {b.hasReason ? <Line l="Topic" v={b.reason} /> : null}
          <Line first={!b.hasSize && !b.isConsult} l="Where" v={b.addr} />
          {b.hasNotes ? <Line l="Notes" v={b.notes} /> : null}
          {b.hasQuestion ? <Line l="Question" v={b.question} /> : null}
          {b.hasDocs ? <Line l="Documents" v={b.docs} /> : null}
        </Card>
        <Card style={{ padding: 16 }}>
          {b.lines.map((x: any) => <Lrow key={x.l} l={x.l} v={x.v} />)}<Hr /><Lrow l="Total" v={b.total} big />
          <Row gap={6} style={{ marginTop: 6, alignItems: 'flex-start' }}><Ic d={I.card} size={14} color={C.muted} /><Mut s={11} style={{ flex: 1 }}>{b.pay} · {b.payNote}</Mut></Row>
          {b.done ? <Tap onPress={b.invoice} style={{ flexDirection: 'row', gap: 6, alignItems: 'center', marginTop: 10 }}><Ic d={I.invoice} size={15} color={C.tealBtn} /><T s={13} w={500} c={C.tealBtn}>View invoice</T></Tap> : null}
        </Card>
        {b.canChange ? (<>
          <Row gap={10}><Btn kind="ghost" icon={I.calendar} label="Reschedule" onPress={b.resched} style={{ flex: 1 }} /><Btn kind="ghost" label="Cancel" color={C.red} onPress={b.cancel} style={{ flex: 1 }} /></Row>
          <Tap onPress={b.cal} style={{ alignSelf: 'center', height: 40, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ic d={I.calendar} size={15} color={C.tealBtn} /><T s={13} w={500} c={C.tealBtn}>Add to calendar</T></Tap>
        </>) : null}
        {b.canRate ? <Btn label={`★ Rate ${b.pro}`} onPress={b.rate} /> : null}
        {b.rated ? <Note kind="ok" icon={I.star}>{b.ratedTxt}</Note> : null}
        {b.done || b.cancelled ? <Btn kind="ghost" icon={I.refresh} label="Book again" onPress={b.rebook} /> : null}
        <Tap onPress={b.help} style={{ alignSelf: 'center', height: 40, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ic d={I.help} size={15} color={C.muted} /><Mut s={13} w={500}>Get help with this booking</Mut></Tap>
      </Px>
    </Page>
  );
}

export function Track() {
  const vals = useScreen('track'); const t = vals.track;
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: C.white }}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <View style={{ height: 440, backgroundColor: '#E9EFF1', overflow: 'hidden' }}>
          <Svg width="100%" height={440} viewBox="0 0 390 440" preserveAspectRatio="xMidYMid slice">
            {[[-10, 40, 120, 90, '#fff'], [130, 20, 110, 120, '#fff'], [260, 30, 140, 80, '#DDEFE6'], [-10, 150, 90, 120, '#fff'], [100, 230, 120, 70, '#fff'], [240, 190, 160, 110, '#fff'], [-10, 320, 150, 130, '#DDEFE6'], [160, 330, 100, 120, '#fff'], [280, 320, 120, 130, '#fff']].map((r: any, k) => <Rect key={k} x={r[0]} y={r[1]} width={r[2]} height={r[3]} rx={14} fill={r[4]} />)}
            <Path d="M40 330 Q165 200 300 150" fill="none" stroke="#0F2A3D" strokeOpacity={0.12} strokeWidth={12} strokeLinecap="round" />
            <Path d="M40 330 Q165 200 300 150" fill="none" stroke={C.teal} strokeWidth={5} strokeLinecap="round" strokeDasharray="2 10" />
            <Circle cx={300} cy={150} r={26} fill={C.teal} fillOpacity={0.18} /><Circle cx={300} cy={150} r={13} fill={C.navy} /><Circle cx={300} cy={150} r={5} fill="#fff" />
            <Circle cx={40} cy={330} r={6} fill={C.muted} />
            <Circle cx={t.vanX} cy={t.vanY} r={22} fill="#fff" />
            <G transform={`translate(${t.vanX - 12} ${t.vanY - 12})`}><Path d={I.truck} fill="none" stroke={C.tealBtn} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" /></G>
          </Svg>
          <Row gap={10} style={{ position: 'absolute', top: insets.top + 8, left: 16, right: 16 }}>
            <Rb d={I.back} onPress={vals.hdr.back} label="Back" bg={C.white} />
            <Row gap={8} style={{ flex: 1, height: 40, paddingHorizontal: 14, borderRadius: 20, backgroundColor: C.white }}><Ic d={I.pin} size={15} /><T s={13} w={500} n={1} style={{ flex: 1 }}>{t.addr}</T></Row>
            <Rb d={I.share} onPress={t.share} label="Share status" bg={C.white} />
          </Row>
        </View>
        <Card style={{ marginTop: -48, marginHorizontal: 12, padding: 20, gap: 16, borderRadius: 26 }}>
          <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}><View><Mut s={13}>{t.arrival}</Mut><T s={32} w={600}>{t.eta}</T></View><Pill label={t.status} bg={t.sBg} fg={t.sFg} /></Row>
          <View style={{ height: 6, borderRadius: 3, backgroundColor: C.line, overflow: 'hidden' }}><View style={{ width: t.progW, height: 6, backgroundColor: C.teal }} /></View>
          <Row gap={12}><Icc bg={C.tealLight} size={44}><T w={600} c={C.tealDark}>{t.leadI}</T></Icc><View style={{ flex: 1 }}><T w={600} n={1}>{t.lead} · {t.company}</T><Mut s={11} n={1}>{t.vehicle}</Mut></View><Rb d={I.chat} onPress={t.chat} label="Message" /><Rb d={I.phone} onPress={t.call} label="Call" /></Row>
          {t.onway ? <><Soft style={{ padding: 12, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}><View style={{ flex: 1 }}><Mut s={11}>Check-in code</Mut><T s={13}>Give it to the team when they arrive</T></View><T s={22} w={600} style={{ letterSpacing: 4 }}>{t.code}</T></Soft><Mut s={11} center>Demo clock: one second here is one minute on the road.</Mut></> : null}
          {t.arrived ? <Btn label="Team checked in · start job" onPress={t.checkin} /> : null}
          {t.working ? <Note kind="ok" icon={I.clock}>Work in progress. You’ll get photos and the invoice when it’s done.</Note> : null}
          {t.done ? <Row gap={10}><Btn label="★ Rate" onPress={t.rate} style={{ flex: 1 }} /><Btn kind="ghost" label="Details" onPress={t.detail} style={{ flex: 1 }} /></Row> : null}
          {t.isSos ? <Col gap={8}><H3>While you wait</H3>{t.tips.map((x: any) => <Row key={x.t} gap={8} style={{ alignItems: 'flex-start' }}><Ic d={I.check} size={15} /><T s={13} style={{ flex: 1 }}>{x.t}</T></Row>)}{t.onway ? <Tap onPress={t.cancel} style={{ alignSelf: 'center', height: 36, justifyContent: 'center' }}><T s={13} w={500} c={C.red}>Cancel request</T></Tap> : null}</Col> : null}
          {t.notSos ? <Tap onPress={t.detail} style={{ alignSelf: 'center', height: 36, justifyContent: 'center' }}><T s={13} w={500} c={C.tealBtn}>Booking details</T></Tap> : null}
        </Card>
      </ScrollView>
    </View>
  );
}

export { Chip, Field, H1 };
