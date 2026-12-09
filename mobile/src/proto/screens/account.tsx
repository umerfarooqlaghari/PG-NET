// The AI assistant, provider chat, account and its settings screens.
import { useRef } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, TextInput, View, type ScrollViewInstance } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { I } from '../data';
import { onEnter, onText, useScreen } from '../index';
import { Header, Page } from '../chrome';
import { Art, Btn, C, Card, Chip, Col, Empty, F, Field, H1, H2, H3, HScroll, Hr, Ic, Icc, Mut, Note, Pill, Px, Rb, Row, T, Tap, has, shadow } from '../ui';
import { ExpertCard } from './consult';

function Composer({ value, h, onKey, send, sendCls, placeholder, mic, listening }: { value: string; h: (e: any) => void; onKey: (e: any) => void; send: () => void; sendCls: string; placeholder: string; mic?: () => void; listening?: boolean }) {
  const on = has(sendCls, 'on');
  return (
    <Row gap={8} style={{ paddingHorizontal: 20 }}>
      {listening ? (
        <Row gap={10} style={{ flex: 1, height: 52, borderRadius: 26, backgroundColor: C.navy, paddingHorizontal: 18 }}><Ic d={I.mic} color={C.tealBright} /><T c={C.white}>Listening…</T></Row>
      ) : (
        <Row gap={10} style={{ flex: 1, minHeight: 52, borderRadius: 26, backgroundColor: C.surface, paddingHorizontal: 18 }}>
          <TextInput value={value} onChangeText={onText(h)} onSubmitEditing={onEnter(onKey)} placeholder={placeholder} placeholderTextColor={C.faint} returnKeyType="send" accessibilityLabel={placeholder} style={{ flex: 1, fontFamily: F[400], fontSize: 15, color: C.navy, minHeight: 50 }} />
          {mic ? <Tap onPress={mic} label="Speak"><Ic d={I.mic} /></Tap> : null}
        </Row>
      )}
      <Tap onPress={send} label="Send" style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: on ? C.tealBtn : C.border, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.send} color={C.white} /></Tap>
    </Row>
  );
}

export function Agent() {
  const vals = useScreen('agent'); const a = vals.agent;
  const insets = useSafeAreaInsets();
  const ref = useRef<ScrollViewInstance>(null);
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.white }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <Row gap={10} style={{ paddingTop: insets.top + 6, paddingBottom: 12, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: C.line }}>
        <Rb d={I.back} onPress={a.close} label="Close assistant" />
        <View style={{ flex: 1 }}><T w={600}>PG NET Assistant</T><Row gap={5}><View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: C.teal }} /><Mut s={11}>AI · confirms before booking</Mut></Row></View>
        <Rb d={I.user} onPress={a.human} label="Talk to a person" />
        <Rb d={I.history} onPress={a.history} label="History" />
        <Rb d={I.edit} onPress={a.fresh} label="New chat" />
      </Row>
      <ScrollView ref={ref} style={{ flex: 1 }} keyboardShouldPersistTaps="handled" onContentSizeChange={() => ref.current?.scrollToEnd({ animated: true })} contentContainerStyle={{ paddingVertical: 16, gap: 14 }}>
        {a.hasProduct ? <Card style={{ marginHorizontal: 20, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 10 }}><View style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: a.product.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={a.product} size={34} /></View><View style={{ flex: 1 }}><Mut s={11}>Asking about</Mut><T s={13} w={500} n={1}>{a.productName}</T></View></Card> : null}
        {a.empty ? (
          <Px gap={16} style={{ paddingTop: 12 }}>
            <Icc d={I.agent} bg={C.navy} fg={C.tealBright} size={64} icon={28} radius={22} />
            <H1>{a.title}</H1>
            <Mut lh={21}>{a.intro}</Mut>
            <Col gap={8}>{a.sugg.map((s: any) => <Card key={s.label} onPress={s.go} style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={s.icon} bg={C.tealLight} fg={C.tealDark} size={36} icon={16} /><T style={{ flex: 1 }}>{s.label}</T><Ic d={I.arrow} size={16} /></Card>)}</Col>
            <Note kind="info" icon={I.info}>The assistant is an AI and can make mistakes. It never books or pays without your confirmation. Talk to a person any time.</Note>
          </Px>
        ) : null}
        {a.msgs.map((m: any, k: number) => <Msg key={k} m={m} />)}
        {a.typing ? <Row gap={8} style={{ paddingHorizontal: 20 }}><Icc d={I.agent} bg={C.navy} fg={C.tealBright} size={28} icon={14} /><Row gap={8} style={{ paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18, backgroundColor: C.surface }}><Ic d={I.refresh} size={14} color={C.teal} /><Mut s={13}>{a.typingLabel}</Mut></Row></Row> : null}
      </ScrollView>
      <Col gap={10} style={{ paddingTop: 10, paddingBottom: insets.bottom + 12 }}>
        {a.hasChips ? <HScroll>{a.chips.map((c: any) => <Tap key={c.label} onPress={c.go} style={{ height: 36, paddingHorizontal: 15, borderRadius: 18, borderWidth: 1.5, borderColor: '#BFE5E2', justifyContent: 'center' }}><T s={13} w={500} c={C.tealDark}>{c.label}</T></Tap>)}</HScroll> : null}
        <Composer value={a.msg} h={a.onMsg} onKey={a.onKey} send={a.send} sendCls={a.sendCls} placeholder="Describe what you need" mic={a.mic} listening={a.listening} />
      </Col>
    </KeyboardAvoidingView>
  );
}

function Msg({ m }: { m: any }) {
  const indent = { marginLeft: 56, marginRight: 20 };
  if (m.isUser) return <View style={{ alignSelf: 'flex-end', maxWidth: '80%', marginRight: 20, paddingVertical: 11, paddingHorizontal: 15, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: C.navy }}><T c={C.white} lh={20}>{m.text}</T></View>;
  if (m.isBot) return (
    <Row gap={8} style={{ alignItems: 'flex-end', paddingHorizontal: 20 }}>
      <Icc d={I.agent} bg={C.navy} fg={C.tealBright} size={28} icon={14} />
      <Col gap={4} style={{ maxWidth: '82%' }}>
        <View style={{ paddingVertical: 11, paddingHorizontal: 15, borderRadius: 20, borderBottomLeftRadius: 6, backgroundColor: C.surface }}><T lh={21}>{m.text}</T></View>
        <Row gap={2}>
          {[[m.upCls, I.thumbUp, m.up, 'Helpful'], [m.downCls, I.thumbDown, m.down, 'Not helpful'], ['fb', I.copy, m.copy, 'Copy']].map((b: any) => { const on = has(b[0], 'on'); return <Tap key={b[3]} onPress={b[2]} label={b[3]} style={{ width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.tealLight : 'transparent' }}><Ic d={b[1]} size={14} color={on ? C.tealDark : C.faint} /></Tap>; })}
        </Row>
      </Col>
    </Row>
  );
  if (m.isProgress) return (
    <Card style={{ ...indent, padding: 14, gap: 10 }}>
      {m.stages.map((s: any) => <Row key={s.t} gap={10}>{s.done ? <Icc d={I.check} bg={C.teal} fg={C.white} size={20} icon={12} /> : <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: s.on ? C.teal : C.border }} />}<T s={13} c={s.wait ? C.faint : C.navy}>{s.t}</T></Row>)}
    </Card>
  );
  if (m.isOffers) return (
    <Col gap={10} style={indent}>
      {m.offers.map((o: any) => (
        <Card key={o.id} style={{ padding: 14, gap: 10 }}>
          <Row gap={10}><Icc bg={o.bg} size={36}><T s={12} w={600} c={o.fg}>{o.initials}</T></Icc><View style={{ flex: 1 }}><T w={600} n={1}>{o.name}</T><Mut s={11}>★ {o.rating} ({o.reviews}) · {o.km}</Mut></View><Pill label={o.tag} bg={C.tealLight} fg={C.tealDark} /></Row>
          <Mut s={11}>{o.why}</Mut>
          <Row style={{ justifyContent: 'space-between' }}><View><H3>{o.total}</H3><Mut s={11}>incl. VAT · {o.when}</Mut></View><Btn sm label="Review and book" onPress={o.go} /></Row>
        </Card>
      ))}
    </Col>
  );
  if (m.isExperts) return <Col gap={8} style={indent}>{m.experts.map((e: any) => <ExpertCard key={e.id} e={e} />)}</Col>;
  if (m.isPros) return (
    <Col gap={8} style={indent}>{m.pros.map((p: any) => <Card key={p.id} onPress={p.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Icc bg={p.bg} size={36}><T s={12} w={600} c={p.fg}>{p.initials}</T></Icc><View style={{ flex: 1 }}><T s={13} w={600} n={1}>{p.name}</T><Mut s={11}>★ {p.rating} ({p.reviews}) · from {p.from}</Mut></View><Btn sm label="Book" onPress={p.book} style={{ height: 34, paddingHorizontal: 12 }} /></Card>)}</Col>
  );
  if (m.isProducts) return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 56, paddingRight: 20, gap: 10 }}>
      {m.products.map((p: any) => (
        <Card key={p.id} onPress={p.go} style={{ width: 150, padding: 10, gap: 6 }}>
          <View style={{ height: 96, borderRadius: 14, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={p} size={74} /></View>
          <T s={13} w={500} n={1}>{p.name}</T><Mut s={11} n={1}>{p.seller} · {p.delivery}</Mut>
          <Row style={{ justifyContent: 'space-between' }}><T w={600}>{p.price}</T>{p.inStock ? <Tap onPress={p.add} label="Add to cart" style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.tealBtn, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.plus} size={14} color={C.white} /></Tap> : null}</Row>
        </Card>
      ))}
    </ScrollView>
  );
  if (m.isSos) return <Tap onPress={m.sosGo} style={{ ...indent, padding: 14, borderRadius: 18, backgroundColor: C.red, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Icc d={I.warning} bg="rgba(255,255,255,.2)" fg={C.white} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600} c={C.white}>{m.sosLabel}</T><T s={11} c="#FFD9D7">Open the emergency request</T></View><Ic d={I.arrow} size={16} color={C.white} /></Tap>;
  if (m.isBooking) return <Card onPress={m.bk.go} style={{ ...indent, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10 }}><Icc d={m.bk.icon} bg={m.bk.iBg} fg={m.bk.iFg} size={36} icon={16} /><View style={{ flex: 1 }}><T s={13} w={600} n={1}>{m.bk.title}</T><Mut s={11} n={1}>{m.bk.pro} · {m.bk.when}</Mut></View><Pill label={m.bk.status} bg={m.bk.sBg} fg={m.bk.sFg} /></Card>;
  if (m.isLink) return <Btn sm kind="tint" label={m.linkLabel} onPress={m.linkGo} style={{ marginLeft: 56, alignSelf: 'flex-start' }} />;
  return null;
}

export function ProChat() {
  const vals = useScreen('chat'); const c = vals.pchat;
  const insets = useSafeAreaInsets();
  const ref = useRef<ScrollViewInstance>(null);
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.white }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <Header h={vals.hdr} />
      <ScrollView ref={ref} style={{ flex: 1 }} onContentSizeChange={() => ref.current?.scrollToEnd({ animated: true })} contentContainerStyle={{ padding: 20, gap: 10 }}>
        <Note kind="info" icon={I.shield}>{c.safe}</Note>
        {c.msgs.map((m: any, k: number) => { const me = has(m.cls, 'me'); return (
          <View key={k} style={{ maxWidth: '78%', alignSelf: me ? 'flex-end' : 'flex-start', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 18, borderBottomRightRadius: me ? 6 : 18, borderBottomLeftRadius: me ? 18 : 6, backgroundColor: me ? C.navy : C.surface, gap: 4 }}>
            <T c={me ? C.white : C.navy} lh={20}>{m.text}</T><T s={10} c={me ? '#9FB3BF' : C.muted} style={{ alignSelf: 'flex-end' }}>{m.time}</T>
          </View>
        ); })}
      </ScrollView>
      <Col gap={10} style={{ paddingTop: 10, paddingBottom: insets.bottom + 12, borderTopWidth: 1, borderTopColor: C.line }}>
        <HScroll>{c.quick.map((q: any) => <Chip key={q.label} label={q.label} onPress={q.go} />)}</HScroll>
        <Composer value={c.msg} h={c.onMsg} onKey={c.onKey} send={c.send} sendCls={c.sendCls} placeholder={'Message ' + c.name} />
      </Col>
    </KeyboardAvoidingView>
  );
}

function Rows({ items }: { items: any[] }) {
  return (
    <View style={{ marginHorizontal: 20 }}>
      {items.map((r) => (
        <Tap key={r.label} onPress={r.go} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 58 }}>
          <Icc d={r.icon} bg={r.bg} fg={r.fg} size={36} icon={16} />
          <View style={{ flex: 1 }}><T w={500}>{r.label}</T>{r.hasSub ? <Mut s={11}>{r.sub}</Mut> : null}</View>
          <Ic d={I.chevRight} size={16} />
        </Tap>
      ))}
    </View>
  );
}

export function Account() {
  const vals = useScreen('account'); const a = vals.account;
  return (
    <Page v={vals}>
      <Row gap={14} style={{ paddingHorizontal: 20, paddingTop: 4 }}>
        <Icc bg={C.tealLight} size={64}><T s={20} w={600} c={C.tealDark}>MR</T></Icc>
        <View style={{ flex: 1 }}><H2>{a.name}</H2><Mut s={13} n={1}>{a.email}</Mut><T s={11} w={500} c={C.tealBtn}>{a.company}</T></View>
      </Row>
      <Tap onPress={a.rewards} style={{ marginHorizontal: 20, marginTop: 18, padding: 18, borderRadius: 22, backgroundColor: C.navy, gap: 12 }}>
        <Row style={{ justifyContent: 'space-between' }}><Pill label={a.tier + ' member'} bg={C.amber} fg={C.navy} /><Ic d={I.gift} color={C.white} /></Row>
        <View><T s={28} w={600} c={C.white}>{a.points}</T><T s={11} c="#9FB3BF">loyalty points · 100 points = €1 off</T></View>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,.15)', overflow: 'hidden' }}><View style={{ width: a.barW, height: 6, backgroundColor: C.amber }} /></View>
        <T s={11} c="#9FB3BF">{a.toNext}</T>
      </Tap>
      <View style={{ marginTop: 18 }}><Rows items={a.g1} /></View>
      <View style={{ marginHorizontal: 20 }}><Hr /></View>
      <Rows items={a.g2} />
      <View style={{ marginHorizontal: 20 }}><Hr /></View>
      <Rows items={a.g3} />
      <Btn kind="ghost" icon={I.logout} label="Log out" color={C.red} onPress={a.logout} style={{ marginHorizontal: 20, marginTop: 20 }} />
      <Mut s={11} center style={{ marginTop: 14 }}>PG NET 1.0 · prototype build</Mut>
    </Page>
  );
}

export function Addresses() {
  const vals = useScreen('addresses'); const a = vals.addresses;
  return (
    <Page v={vals}>
      <Px gap={12} style={{ paddingTop: 4 }}>
        {a.items.map((x: any) => (
          <Card key={x.label + x.line} style={{ padding: 14, gap: 10 }}>
            <Row gap={12}><Icc d={x.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><Row gap={8}><T w={600}>{x.label}</T>{x.def ? <Pill label="Default" bg={C.tealLight} fg={C.tealDark} /> : null}</Row><Mut s={13}>{x.line}</Mut>{x.hasNote ? <Mut s={11}>{x.note}</Mut> : null}</View></Row>
            <Row gap={16} style={{ paddingTop: 10, borderTopWidth: 1, borderTopColor: C.line }}>
              {x.notDef ? <Tap onPress={x.setDef}><T s={13} w={500} c={C.tealBtn}>Set as default</T></Tap> : null}
              <Tap onPress={x.rm} style={{ marginLeft: 'auto' }}><T s={13} w={500} c={C.red}>Delete</T></Tap>
            </Row>
          </Card>
        ))}
        <Btn kind="ghost" icon={I.plus} label="Add an address" onPress={a.add} />
      </Px>
    </Page>
  );
}

export function Payments() {
  const vals = useScreen('payments'); const p = vals.payments;
  return (
    <Page v={vals}>
      <Px gap={12} style={{ paddingTop: 4 }}>
        {p.items.map((x: any) => (
          <Card key={x.label} style={{ padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icc d={x.icon} bg={C.blueLight} fg={C.navySoft} size={36} icon={16} />
            <View style={{ flex: 1 }}><Row gap={8}><T w={600}>{x.label}</T>{x.def ? <Pill label="Default" bg={C.tealLight} fg={C.tealDark} /> : null}</Row><Mut s={11}>{x.sub}</Mut>{x.notDef ? <Tap onPress={x.setDef} style={{ marginTop: 4 }}><T s={11} w={500} c={C.tealBtn}>Set as default</T></Tap> : null}</View>
            <Rb d={I.trash} onPress={x.rm} label="Remove" />
          </Card>
        ))}
        <Btn kind="ghost" icon={I.plus} label="Add a payment method" onPress={p.add} />
        <Note kind="info" icon={I.lock}>Card details are stored by our payment provider, never on PG NET servers. Payments use Strong Customer Authentication (PSD2).</Note>
      </Px>
    </Page>
  );
}

export function Favorites() {
  const vals = useScreen('favorites'); const f = vals.favorites;
  return (
    <Page v={vals}>
      {f.hasPros ? (<><Px><H3>Companies</H3></Px><Px gap={10} style={{ marginTop: 10 }}>{f.pros.map((p: any) => <Card key={p.id} onPress={p.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc bg={p.bg} size={44}><T w={600} c={p.fg}>{p.initials}</T></Icc><View style={{ flex: 1 }}><T w={600} n={1}>{p.name}</T><Mut s={11}>★ {p.rating} · from {p.from}</Mut></View><Rb d={I.heart} onPress={p.fav} label="Remove" fill={p.favFill} color={p.favStroke} /></Card>)}</Px></>) : null}
      {f.hasProds ? (<><Px style={{ marginTop: 22 }}><H3>Products</H3></Px><View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 10 }}>{f.prods.map((p: any) => (
        <Tap key={p.id} onPress={p.go} style={{ width: '48%', gap: 6, marginBottom: 14 }}>
          <View style={{ height: 140, borderRadius: 18, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={p} size={96} /><View style={{ position: 'absolute', top: 8, right: 8 }}><Rb d={I.heart} onPress={p.fav} label="Remove" bg={C.white} fill={p.favFill} color={p.favStroke} /></View></View>
          <T s={13} w={500} n={1}>{p.name}</T><T w={600}>{p.price}</T>
        </Tap>
      ))}</View></>) : null}
      {f.empty ? <Empty icon={I.heart} title="Nothing saved yet" body="Tap the heart on a company or product to keep it here." bg={C.redLight} fg={C.red}><Btn sm label="Explore" onPress={f.explore} /></Empty> : null}
    </Page>
  );
}

export function Notifs() {
  const vals = useScreen('notifs'); const n = vals.notifs;
  return (
    <Page v={vals}>
      {n.items.map((x: any, k: number) => (
        <Tap key={k} onPress={x.go} style={{ flexDirection: 'row', gap: 12, paddingVertical: 14, paddingHorizontal: 20, alignItems: 'flex-start', backgroundColor: x.unread ? C.tealTint : C.white }}>
          <Icc d={x.icon} bg={C.tealLight} fg={C.tealDark} size={36} icon={16} />
          <View style={{ flex: 1, gap: 3 }}><Row style={{ justifyContent: 'space-between' }} gap={8}><T w={600} style={{ flex: 1 }}>{x.title}</T><Mut s={11}>{x.time}</Mut></Row><Mut s={13} lh={19}>{x.body}</Mut></View>
          {x.unread ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.teal, marginTop: 6 }} /> : null}
        </Tap>
      ))}
    </Page>
  );
}

export function Partner() {
  const vals = useScreen('partner'); const p = vals.partner;
  return (
    <Page v={vals}>
      {p.form ? (
        <Px gap={14} style={{ paddingTop: 4 }}>
          <H2>Grow your business with PG NET</H2>
          {p.perks.map((k: any) => <Row key={k.t} gap={12} style={{ alignItems: 'flex-start' }}><Icc d={I.check} bg={C.tealLight} fg={C.tealDark} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{k.t}</T><Mut s={13}>{k.d}</Mut></View></Row>)}
          <Field label="Company or practice name" value={p.name} h={p.onName} icon={I.building} placeholder="e.g. Brillo Service Srl" />
          <Field label="VAT number" value={p.vat} h={p.onVat} icon={I.doc} placeholder="IT12345678901" autoCapitalize="characters" />
          <T s={13} w={500}>What do you offer?</T>
          <Row gap={8} style={{ flexWrap: 'wrap' }}>{p.cats.map((c: any) => <Chip key={c.label} label={c.label} cls={c.cls} onPress={c.go} />)}</Row>
          <Card style={{ padding: 16, gap: 10 }}><T w={600}>Documents we check</T>{p.docs.map((d: any) => <Row key={d.t} gap={8}><Ic d={I.file} size={15} /><T s={13} style={{ flex: 1 }}>{d.t}</T></Row>)}</Card>
          {p.hasErr ? <Note kind="bad" icon={I.warning}>{p.err}</Note> : null}
        </Px>
      ) : (
        <Px gap={12} style={{ alignItems: 'center', paddingTop: 60 }}>
          <Icc d={I.check} bg={C.tealLight} fg={C.tealDark} size={88} icon={36} />
          <H2 center>Application received</H2>
          <Mut lh={21} center>We’ll email you a link to upload your documents. Verification usually takes 48 hours.</Mut>
          <Btn label="Back to home" onPress={p.home} style={{ marginTop: 12 }} />
        </Px>
      )}
    </Page>
  );
}

export { shadow };
