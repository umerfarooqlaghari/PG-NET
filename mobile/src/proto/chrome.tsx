// Screen frame (header, scroll body, sticky footer) and the app-wide overlays: sheets, toast and dialogs.
import { ReactNode, useEffect, useRef } from 'react';
import { Animated, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { I } from './data';
import { store, useVals } from './index';
import { Art, Btn, C, Check, Chip, Col, Day, Field, H2, H3, HScroll, Hr, Ic, Icc, Lrow, Mut, Note, Opt, Row, Rb, Slots, T, Tap, Toggle, noteKind, has, shadow } from './ui';

export function Header({ h }: { h: any }) {
  const insets = useSafeAreaInsets();
  if (!h.show) return null;
  return (
    <Row gap={10} style={{ paddingTop: insets.top + 6, paddingBottom: 10, paddingHorizontal: 16, backgroundColor: C.white }}>
      <Rb d={I.back} onPress={h.back} label="Back" />
      <View style={{ flex: 1 }}>
        <T s={16} w={600} n={1}>{h.title}</T>
        {h.hasSub ? <Mut s={11} n={1}>{h.sub}</Mut> : null}
      </View>
      {h.a2.show ? <Rb d={h.a2.icon} onPress={h.a2.go} label={h.a2.label} fill={h.a2.fill} color={h.a2.stroke} /> : null}
      {h.a1.show ? <Rb d={h.a1.icon} onPress={h.a1.go} label={h.a1.label} badge={h.a1.badge} fill={h.a1.fill} color={h.a1.stroke} /> : null}
    </Row>
  );
}

export function Footer({ f }: { f: any }) {
  const insets = useSafeAreaInsets();
  if (!f.show) return null;
  return (
    <Row gap={12} style={{ paddingTop: 14, paddingHorizontal: 20, paddingBottom: Math.max(insets.bottom, 14) + 4, backgroundColor: C.white, borderTopWidth: 1, borderTopColor: C.line }}>
      {f.hasAmount ? (
        <View style={{ flex: 1 }}>
          <Mut s={11} n={1}>{f.amountLabel}</Mut>
          <T s={20} w={600}>{f.amount}</T>
        </View>
      ) : null}
      {f.alt ? <Btn kind="ghost" label={f.altLabel} onPress={f.altGo} style={{ paddingHorizontal: 18 }} /> : null}
      <Btn label={f.label} sub={f.hasSub ? f.sub : undefined} onPress={f.go} cls={f.cls} style={{ flex: f.hasAmount ? undefined : 1, minWidth: 150 }} />
    </Row>
  );
}

/** A full screen: header, scrolling body and sticky footer from the view model. */
export function Page({ v, children, scroll = true, tab, light, bg = C.white, scrollRef }: { v: any; children?: ReactNode; scroll?: boolean; tab?: boolean; light?: boolean; bg?: string; scrollRef?: any }) {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style={light ? 'light' : 'dark'} />
      <Header h={v.hdr} />
      {scroll ? (
        <ScrollView ref={scrollRef} style={{ flex: 1 }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: v.hdr.show ? 4 : insets.top + 12, paddingBottom: tab ? 120 + insets.bottom : 32 }}>
          {children}
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{children}</View>
      )}
      <Footer f={v.ft} />
    </KeyboardAvoidingView>
  );
}

/* ---------------- toast ---------------- */
function Toast({ t }: { t: any }) {
  const insets = useSafeAreaInsets();
  if (!t.show) return null;
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 16, right: 16, bottom: insets.bottom + 100 }}>
      <Row gap={10} style={{ minHeight: 50, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 18, backgroundColor: C.navy, ...shadow, shadowOpacity: 0.3 }}>
        <Ic d={I.check} size={16} color={C.tealBright} />
        <T s={13} c={C.white} lh={18} style={{ flex: 1 }}>{t.text}</T>
        {t.undo ? <Tap onPress={t.doUndo}><T s={13} w={600} c={C.tealBright}>Undo</T></Tap> : null}
      </Row>
    </View>
  );
}

/* ---------------- dialog ---------------- */
function Dialog({ d }: { d: any }) {
  if (!d.show) return null;
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,42,61,.5)', alignItems: 'center', justifyContent: 'center', padding: 28 }}>
      <Col gap={10} style={{ width: '100%', backgroundColor: C.white, borderRadius: 24, padding: 24 }}>
        <H2>{d.title}</H2>
        <Mut s={14} lh={21}>{d.body}</Mut>
        <Row gap={10} style={{ marginTop: 10 }}>
          <Btn kind="ghost" label="Cancel" onPress={d.cancel} style={{ flex: 1 }} />
          <Btn label={d.okLabel} cls={d.okCls} onPress={d.ok} style={{ flex: 1 }} />
        </Row>
      </Col>
    </View>
  );
}

/* ---------------- sheets ---------------- */
const SortList = ({ items }: { items: any[] }) => (
  <>
    <H2>Sort by</H2>
    {items.map((x) => (
      <Tap key={x.label} onPress={x.go} style={{ height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <T s={14} w={500}>{x.label}</T>{x.on ? <Ic d={I.check} color={C.tealBtn} /> : null}
      </Tap>
    ))}
  </>
);
const SheetTitle = ({ title, reset }: { title: string; reset?: () => void }) => (
  <Row style={{ justifyContent: 'space-between' }}><H2>{title}</H2>{reset ? <Tap onPress={reset}><T s={13} w={500} c={C.tealBtn}>Reset</T></Tap> : null}</Row>
);
const ChipRow = ({ items, prefix = '', wrap }: { items: any[]; prefix?: string; wrap?: boolean }) => (
  <Row gap={8} style={{ flexWrap: wrap ? 'wrap' : 'nowrap' }}>{items.map((x) => <Chip key={x.label} label={prefix + x.label} cls={x.cls} onPress={x.go} style={wrap ? undefined : { flex: 1, paddingHorizontal: 4 }} />)}</Row>
);

function SheetBody({ v }: { v: any }) {
  const sh = v.sh;
  if (sh.filters) {
    const f = v.filters;
    return (<>
      <SheetTitle title="Filters" reset={f.reset} />
      <H3>Rating</H3><ChipRow items={f.ratings} prefix="★ " />
      <H3>Distance</H3><ChipRow items={f.kms} />
      <Toggle cls={f.today} onPress={f.tToday} title="Available today" sub="Free slots in the next 12 hours" />
      <Toggle cls={f.insured} onPress={f.tInsured} title="Insured only" sub="Liability insurance certificate checked" />
      <Btn label={f.cta} cls={f.ctaCls} onPress={f.apply} />
    </>);
  }
  if (sh.sort) return <SortList items={v.sort.items} />;
  if (sh.ssort) return <SortList items={v.ssort.items} />;
  if (sh.esort) return <SortList items={v.esort.items} />;
  if (sh.sfilters) {
    const f = v.sfilters;
    return (<>
      <SheetTitle title="Filters" reset={f.reset} />
      <Toggle cls={f.stock} onPress={f.tStock} title="In stock only" />
      <Toggle cls={f.free} onPress={f.tFree} title="Free delivery" />
      <H3>Rating</H3><ChipRow items={f.ratings} prefix="★ " />
      <Btn label={f.cta} cls={f.ctaCls} onPress={f.apply} />
    </>);
  }
  if (sh.efilters) {
    const f = v.efilters;
    return (<>
      <SheetTitle title="Filters" reset={f.reset} />
      <H3>Speaks</H3><ChipRow items={f.langs} wrap />
      <H3>Fee for a {f.mode}</H3><ChipRow items={f.fees} wrap />
      <Btn label={f.cta} cls={f.ctaCls} onPress={f.apply} />
    </>);
  }
  if (sh.address) {
    const a = v.addrSheet;
    return (<>
      <H2>Choose an address</H2>
      <Tap onPress={a.locate}><Row gap={8} style={{ height: 40 }}><Ic d={I.target} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Use my current location</T></Row></Tap>
      {a.items.map((x: any) => (
        <Opt key={x.label} cls={x.cls} onPress={x.go}><Icc d={x.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{x.label}</T><Mut s={13} n={1}>{x.line}</Mut></View></Opt>
      ))}
      <Btn kind="ghost" icon={I.plus} label="Add a new address" onPress={a.add} />
    </>);
  }
  if (sh.newaddr) {
    const f = v.nf;
    return (<>
      <H2>New address</H2>
      <Field label="Name" value={f.label} h={f.onLabel} placeholder="e.g. Warehouse, Site B" />
      <Field label="Street address" value={f.line} h={f.onLine} icon={I.pin} placeholder="Start typing, e.g. Via Roma" />
      {f.sugg ? f.suggs.map((x: any) => <Tap key={x.label} onPress={x.go}><Row gap={8} style={{ height: 40 }}><Ic d={I.pin} size={16} color={C.muted} /><T s={13}>{x.label}</T></Row></Tap>) : null}
      <Field label="Access notes · optional" value={f.note} h={f.onNote} placeholder="Floor, gate code, parking" />
      <Toggle cls={f.siteCls} onPress={f.tSite} title="This is a building site" sub="Shows crane and unloading options at checkout" />
      {f.hasErr ? <Note kind="bad" icon={I.warning}>{f.err}</Note> : null}
      <Btn label="Save address" onPress={f.save} />
    </>);
  }
  if (sh.pay) {
    const p = v.paySheet;
    return (<>
      <H2>Pay with</H2>
      {p.items.map((x: any) => <Opt key={x.label} cls={x.cls} onPress={x.go}><Icc d={x.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={500}>{x.label}</T><Mut s={11}>{x.sub}</Mut></View></Opt>)}
      <Btn kind="ghost" icon={I.plus} label="Add a payment method" onPress={p.add} />
    </>);
  }
  if (sh.addpay) {
    return (<>
      <H2>Add a payment method</H2>
      {v.addpay.opts.map((x: any) => <Opt key={x.label} radio={false} onPress={x.go}><Icc d={x.icon} bg={C.blueLight} fg={C.navySoft} size={36} icon={16} /><T w={500} style={{ flex: 1 }}>{x.label}</T><Ic d={I.chevRight} size={16} /></Opt>)}
      <Mut s={11}>Real card entry runs in the payment provider’s secure form.</Mut>
    </>);
  }
  if (sh.rate) {
    const r = v.rate;
    return (<>
      <H2>How was {r.pro}?</H2>
      <Mut s={13}>{r.title}</Mut>
      <Row gap={8} style={{ justifyContent: 'center', paddingVertical: 6 }}>
        {r.stars.map((x: any, k: number) => (
          <Tap key={k} onPress={x.go} label={k + 1 + ' stars'}><Svg width={42} height={42} viewBox="0 0 24 24"><Path d={I.star} fill={x.fill} stroke={x.stroke} strokeWidth={1.5} strokeLinejoin="round" /></Svg></Tap>
        ))}
      </Row>
      <T w={500} center>{r.label}</T>
      {r.hasStars ? (<>
        <Row gap={8} style={{ flexWrap: 'wrap', justifyContent: 'center' }}>{r.tags.map((x: any) => <Chip key={x.label} label={x.label} cls={x.cls} onPress={x.go} />)}</Row>
        <Field value={r.comment} h={r.onComment} placeholder="Tell others what went well · optional" multiline rows={2} />
        {r.canTip ? (<><H3>Add a tip? 100% goes to the team</H3><ChipRow items={r.tips} /></>) : null}
        {r.low ? <Note kind="warn" icon={I.help} onPress={r.help}>Something went wrong? Talk to us. The PG NET Guarantee covers jobs that weren’t done as agreed.</Note> : null}
      </>) : null}
      <Btn label="Submit review" cls={r.cls} onPress={r.submit} />
    </>);
  }
  if (sh.cancel) {
    const c = v.cancel;
    return (<>
      <H2>Cancel this booking?</H2>
      <Mut s={13}>{c.title} · {c.when}</Mut>
      <Note kind={noteKind(c.feeCls)} icon={I.info}>{c.fee}</Note>
      <H3>Why are you cancelling?</H3>
      {c.reasons.map((x: any) => <Opt key={x.label} cls={x.cls} onPress={x.go} style={{ paddingVertical: 12 }}><T style={{ flex: 1 }}>{x.label}</T></Opt>)}
      <Mut s={11} lh={16}>{c.policy}</Mut>
      <Tap onPress={c.resched}><Row gap={8} style={{ height: 40, justifyContent: 'center' }}><Ic d={I.calendar} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Move it to another time instead</T></Row></Tap>
      <Row gap={10}><Btn kind="ghost" label="Keep booking" onPress={c.keep} style={{ flex: 1 }} /><Btn label="Cancel booking" cls={c.cls} onPress={c.ok} style={{ flex: 1 }} /></Row>
    </>);
  }
  if (sh.resched) {
    const r = v.resched;
    return (<>
      <H2>Pick a new time</H2>
      <View style={{ marginHorizontal: -20 }}><HScroll>{r.days.map((x: any) => <Day key={x.n} x={x} />)}</HScroll></View>
      <Slots items={r.slots} />
      <Mut s={11}>{r.note}</Mut>
      <Btn label="Request new time" cls={r.cls} onPress={r.ok} />
    </>);
  }
  if (sh.invoice) {
    const i = v.invoice;
    return (<>
      <Row style={{ justifyContent: 'space-between' }}><H2>Invoice</H2><View style={{ paddingHorizontal: 10, height: 24, borderRadius: 12, backgroundColor: C.tealLight, justifyContent: 'center' }}><T s={11} w={600} c={C.tealDark}>Paid</T></View></Row>
      <View style={{ backgroundColor: C.surface, borderRadius: 16, padding: 16 }}>
        <Lrow l="Number" v={i.no} /><Lrow l="Date" v={i.date} /><Lrow l="From" v={i.seller} /><Lrow l="To" v={i.buyer} />
      </View>
      <View>{i.lines.map((x: any) => <Lrow key={x.l} l={x.l} v={x.v} />)}<Hr /><Lrow l="Total" v={i.total} big /><Mut s={11} style={{ marginTop: 6 }}>Paid with {i.pay} · {i.sdi}</Mut></View>
      <Btn icon={I.invoice} label="Download PDF" onPress={i.dl} />
    </>);
  }
  if (sh.history) {
    const h = v.history;
    return (<>
      <Row style={{ justifyContent: 'space-between' }}><H2>Conversations</H2><Btn sm kind="tint" icon={I.plus} label="New" onPress={h.fresh} /></Row>
      {h.items.map((x: any, k: number) => (
        <Tap key={k} onPress={x.go} style={{ flexDirection: 'row', gap: 12, padding: 12, borderRadius: 16, alignItems: 'center', backgroundColor: has(x.cls, 'on') ? C.tealTint : 'transparent' }}>
          <Icc d={I.chat} bg={C.surface} fg={C.navy} size={36} icon={16} />
          <View style={{ flex: 1 }}><T w={500} n={1}>{x.title}</T><Mut s={11}>{x.ctx} · {x.time}</Mut></View>
          <Ic d={I.chevRight} size={16} />
        </Tap>
      ))}
      {h.empty ? <Mut s={13}>No conversations yet.</Mut> : null}
    </>);
  }
  if (sh.related) {
    const r = v.rel;
    return (<>
      <H2>{r.title}</H2>
      <Mut s={13}>Picked from your conversation. Nothing is added unless you tap.</Mut>
      <View style={{ marginHorizontal: -20 }}><HScroll gap={10}>{r.prods.map((p: any) => <MiniProduct key={p.id} p={p} />)}</HScroll></View>
      {r.hasSvc ? <Opt radio={false} onPress={r.svcGo}><Icc d={I.spray} bg={C.tealLight} fg={C.tealDark} size={36} icon={16} /><T w={500} style={{ flex: 1 }}>{r.svc}</T><Ic d={I.chevRight} size={16} /></Opt> : null}
      <Btn kind="ghost" label="No thanks" onPress={r.done} />
    </>);
  }
  if (sh.currency) {
    return (<>
      <H2>Show prices in</H2>
      {v.currency.items.map((x: any) => (
        <Tap key={x.code} onPress={x.go} style={{ height: 54, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icc bg={C.amberLight} size={36}><T w={600} c={C.amberText}>{x.sym}</T></Icc>
          <T w={500} style={{ flex: 1 }}>{x.label} · {x.code}</T>{x.on ? <Ic d={I.check} color={C.tealBtn} /> : null}
        </Tap>
      ))}
      <Mut s={11}>Converted at today’s rate for display. Payments are made in euro.</Mut>
    </>);
  }
  if (sh.language || sh.legal) {
    const items = sh.language ? v.language.items : v.legal.items;
    return (<>
      <H2>{sh.language ? 'Language' : 'Legal and privacy'}</H2>
      {items.map((x: any) => <Tap key={x.label} onPress={x.go} style={{ height: 50, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><T w={500}>{x.label}</T>{x.on ? <Ic d={I.check} color={C.tealBtn} /> : sh.legal ? <Ic d={I.chevRight} size={16} /> : null}</Tap>)}
    </>);
  }
  return null;
}

export function MiniProduct({ p, w = 150 }: { p: any; w?: number }) {
  return (
    <Tap onPress={p.go} style={{ width: w, padding: 10, gap: 6, backgroundColor: C.white, borderRadius: 18, borderWidth: 1, borderColor: C.line, ...shadow }}>
      <View style={{ height: 96, borderRadius: 14, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={p} size={74} /></View>
      <T s={13} w={500} n={1}>{p.name}</T>
      <Row style={{ justifyContent: 'space-between' }}>
        <T w={600}>{p.price}</T>
        {p.inStock ? <Tap onPress={p.add} label="Add to cart" style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.tealBtn, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.plus} size={14} color={C.white} /></Tap> : null}
      </Row>
    </Tap>
  );
}

function Sheet({ v }: { v: any }) {
  const insets = useSafeAreaInsets();
  const y = useRef(new Animated.Value(400)).current;
  useEffect(() => { Animated.spring(y, { toValue: 0, useNativeDriver: true, bounciness: 2, speed: 16 }).start(); }, [y]);
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <Pressable accessibilityLabel="Close" onPress={v.closeSheet} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,42,61,.45)' }} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: '88%' }}>
        <Animated.View style={{ backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 10, paddingBottom: insets.bottom + 20, transform: [{ translateY: y }] }}>
          <View style={{ width: 40, height: 5, borderRadius: 3, backgroundColor: '#D5DEE2', alignSelf: 'center', marginBottom: 8 }} />
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 6, gap: 14 }}>
            <SheetBody v={v} />
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
}

/** Sheets, dialogs and toasts drawn above every screen. */
export function Overlays() {
  const v = useVals(store.cur.n, store.cur.p);
  return (
    <>
      {v.sheetOn ? <Sheet key={Object.keys(v.sh).find((k) => v.sh[k])} v={v} /> : null}
      <Toast t={v.toast} />
      <Dialog d={v.dlg} />
    </>
  );
}

export { Check };
