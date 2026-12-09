// Marketplace: catalogue, product with offers, cart, checkout, bulk quote request, quotes, orders.
import { View } from 'react-native';
import { I } from '../data';
import { useScreen } from '../index';
import { Page } from '../chrome';
import { Art, Btn, C, Card, Chip, Col, Day, Empty, FChip, Field, H2, H3, HScroll, Hr, Ic, Icc, Lrow, Mut, Note, Opt, Pill, Px, Rb, Row, Sec, Soft, Stars, T, Tap, Timeline, Toggle, Tool, has } from '../ui';

const Thumb = ({ x, size = 56, art = 44 }: { x: any; size?: number; art?: number }) => (
  <View style={{ width: size, height: size, borderRadius: 14, backgroundColor: x.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={x} size={art} /></View>
);

function Tile({ p }: { p: any }) {
  return (
    <Tap onPress={p.go} style={{ width: '48%', gap: 8, marginBottom: 14 }}>
      <View style={{ height: 164, borderRadius: 20, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}>
        <Art x={p} size={112} />
        {p.hasBadge ? <View style={{ position: 'absolute', top: 10, left: 10 }}><Pill label={p.badge} bg={C.navy} fg={C.white} /></View> : null}
        <View style={{ position: 'absolute', top: 8, right: 8 }}><Rb d={I.heart} onPress={p.fav} label="Save" bg={C.white} fill={p.favFill} color={p.favStroke} /></View>
        {p.out ? <View style={{ position: 'absolute', bottom: 10, left: 10 }}><Pill label="Out of stock" bg={C.white} fg={C.red} /></View> : null}
      </View>
      <T s={13} w={500} n={2} lh={17}>{p.name}</T>
      <Stars v={`${p.rating} · ${p.sellers} sellers`} />
      <Row style={{ justifyContent: 'space-between' }}>
        <View><T w={600}>{p.price}</T><Mut s={11}>{p.unit}</Mut></View>
        {p.inStock ? <Tap onPress={p.add} label="Add to cart" style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: C.tealBtn, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.plus} size={16} color={C.white} /></Tap> : null}
      </Row>
    </Tap>
  );
}

export function Shop() {
  const vals = useScreen('shop'); const s = vals.shop;
  return (
    <Page v={vals} tab>
      <Row style={{ paddingHorizontal: 20, justifyContent: 'space-between' }}>
        <T s={26} w={600}>Marketplace</T>
        <Row gap={8}><Rb d={I.agent} onPress={s.ask} label="Shopping assistant" /><Rb d={I.cart} onPress={s.cart} label="Cart" badge={s.hasCart ? String(s.cartCount) : ''} /></Row>
      </Row>
      <Tap onPress={s.addr} style={{ marginHorizontal: 20, marginTop: 6, height: 28, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ic d={I.truck} size={15} color={C.muted} /><Mut s={13}>{s.deliver}</Mut><Ic d={I.chevDown} size={14} color={C.muted} /></Tap>
      <Field value={s.q} h={s.onQ} icon={I.search} placeholder="Search products and materials" style={{ marginHorizontal: 20, marginTop: 12 }} right={s.hasQ ? <Tap onPress={s.clearQ} label="Clear"><Ic d={I.close} size={16} color={C.muted} /></Tap> : undefined} />
      <HScroll style={{ marginTop: 14 }}>{s.cats.map((c: any) => <Chip key={c.label} label={c.label} icon={c.icon} cls={c.cls} onPress={c.go} />)}</HScroll>
      <Row gap={8} style={{ paddingHorizontal: 20, marginTop: 12 }}><Tool icon={I.filter} label={s.fLabel} cls={s.fCls} onPress={s.filters} /><Tool icon={I.sort} label={s.sortLabel} onPress={s.sort} /><Mut s={11} style={{ marginLeft: 'auto' }}>{s.count}</Mut></Row>
      {s.hasChips ? <HScroll style={{ marginTop: 10 }}>{s.chips.map((c: any) => <FChip key={c.label} label={c.label} onPress={c.go} close={I.close} />)}<Tap onPress={s.clear}><T s={13} w={500} c={C.tealBtn}>Clear all</T></Tap></HScroll> : null}
      {s.showHero ? (
        <Tap onPress={s.hero.go} style={{ marginHorizontal: 20, marginTop: 16, borderRadius: 24, backgroundColor: C.navy, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Col gap={6} style={{ flex: 1 }}>
            <Pill label="−15% this week" bg={C.amber} fg={C.navy} />
            <T s={17} w={600} c={C.white}>{s.hero.name}</T>
            <T s={12} c="#9FB3BF">{s.hero.price} <T s={12} c="#9FB3BF" strike>{s.hero.was}</T> · delivery {s.hero.delivery}</T>
          </Col>
          <View style={{ width: 110, height: 110, borderRadius: 55, backgroundColor: C.navySoft, alignItems: 'center', justifyContent: 'center' }}><Art x={s.hero} size={92} /></View>
        </Tap>
      ) : null}
      {s.showBulk ? (
        <Tap onPress={s.rfq} style={{ marginHorizontal: 20, marginTop: 12, padding: 14, borderRadius: 20, backgroundColor: C.amberLight, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Icc d={I.helmet} bg={C.amber} fg={C.navy} />
          <View style={{ flex: 1 }}><T w={600}>Buying for a site?</T><T s={11} c={C.amberText}>Get bulk quotes from 3 suppliers within 2 hours</T></View>
          <Ic d={I.chevRight} size={16} />
        </Tap>
      ) : null}
      {s.hasItems ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 16 }}>{s.items.map((p: any) => <Tile key={p.id} p={p} />)}</View> : null}
      {s.empty ? <Empty icon={I.search} title="No products found" body="Try another word or clear the filters."><Btn sm label="Clear search" onPress={s.clear} /><Btn sm kind="ghost" label="Ask the assistant" onPress={s.ask} /></Empty> : null}
    </Page>
  );
}

export function Product() {
  const vals = useScreen('product'); const p = vals.product;
  return (
    <Page v={vals}>
      <View style={{ marginHorizontal: 20, height: 290, borderRadius: 26, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ transform: [{ rotate: p.rot + 'deg' }, { scale: p.scale }] }}><Art x={p} size={200} /></View>
        <Row gap={5} style={{ position: 'absolute', bottom: 14 }}>{p.dots.map((d: any, k: number) => { const on = has(d.cls, 'on'); return <Tap key={k} onPress={d.go} label={'Image ' + (k + 1)} style={{ width: on ? 20 : 7, height: 7, borderRadius: 4, backgroundColor: on ? C.navy : '#C9D6DD' }} />; })}</Row>
        {p.hasBadge ? <View style={{ position: 'absolute', top: 14, left: 14 }}><Pill label={p.badge} bg={C.navy} fg={C.white} /></View> : null}
      </View>
      <Px gap={8} style={{ paddingTop: 18 }}>
        <H2>{p.name}</H2>
        <Row gap={6}><Stars v={`${p.rating} (${p.reviews} reviews)`} /><T s={12} w={500} c={p.stockFg}>· {p.stockTxt}</T></Row>
        <Row gap={8} style={{ alignItems: 'baseline', marginTop: 4 }}><T s={26} w={600}>{p.unitP}</T><Mut s={13}>{p.unit}</Mut>{p.hasWas ? <Mut s={13} strike>{p.was}</Mut> : null}</Row>
      </Px>
      {p.hasTiers ? (
        <Px gap={10} style={{ marginTop: 16 }}>
          <Row gap={6}><Ic d={I.layers} size={15} /><H3>Bulk prices</H3></Row>
          <Row gap={8}>{p.tiers.map((t: any) => { const on = has(t.cls, 'on'); return <Tap key={t.range} onPress={t.go} style={{ flex: 1, borderRadius: 14, borderWidth: 1.5, borderColor: on ? C.amber : C.border, backgroundColor: on ? '#FFF8EC' : C.white, paddingVertical: 10, alignItems: 'center' }}><Mut s={11}>{t.range}</Mut><T w={600}>{t.price}</T></Tap>; })}</Row>
        </Px>
      ) : null}
      <Row style={{ marginHorizontal: 20, marginTop: 20, justifyContent: 'space-between' }}>
        <H3>Quantity</H3>
        <Row gap={12}><Rb d={I.minus} onPress={p.dec} label="Less" /><T w={600} style={{ minWidth: 34, textAlign: 'center' }}>{p.qty}</T><Rb d={I.plus} onPress={p.inc} label="More" /></Row>
      </Row>
      <Px gap={10} style={{ marginTop: 20 }}>
        <H3>Offers from {p.offersN}</H3>
        {p.offers.map((o: any) => (
          <Opt key={o.name} cls={o.cls} onPress={o.go}>
            <View style={{ flex: 1 }}><Row gap={6}><T w={500}>{o.name}</T>{o.best ? <Pill label="Best offer" bg={C.tealLight} fg={C.tealDark} /> : null}</Row><Mut s={11}>Arrives {o.date} · {o.fee} · ★ {o.rating}</Mut></View>
            <T w={600}>{o.price}</T>
          </Opt>
        ))}
        <Mut s={11}>Best offer is picked on total price with delivery, delivery date and seller rating.</Mut>
      </Px>
      {p.bulk ? <Tap onPress={p.rfq} style={{ marginHorizontal: 20, marginTop: 16, padding: 14, borderRadius: 18, backgroundColor: C.amberLight, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={I.doc} bg={C.amber} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>Need a large quantity?</T><T s={11} c={C.amberText}>Request a bulk quote · prices held 7 days</T></View><Ic d={I.chevRight} size={16} /></Tap> : null}
      <Px gap={10} style={{ marginTop: 22 }}>
        <H3>About this product</H3>
        <T lh={22}>{p.desc}</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 }}>{p.specs.map((x: any) => <Soft key={x.t} style={{ width: '48.5%', padding: 12, flexDirection: 'row', gap: 8, borderRadius: 14 }}><Ic d={I.check} size={15} /><T s={13} style={{ flex: 1 }}>{x.t}</T></Soft>)}</View>
      </Px>
      <Tap onPress={p.ask} style={{ marginHorizontal: 20, marginTop: 16, padding: 14, borderRadius: 18, backgroundColor: C.tealTint, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={I.agent} bg={C.navy} fg={C.white} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>Ask about this product</T><Mut s={11}>Compare sellers, alternatives, compatibility</Mut></View><Ic d={I.chevRight} size={16} /></Tap>
      {p.hasRelated ? (<>
        <Sec title="Similar products" />
        <HScroll gap={12}>{p.related.map((r: any) => <Tap key={r.id} onPress={r.go} style={{ width: 136, gap: 6 }}><View style={{ height: 120, borderRadius: 18, backgroundColor: r.tint, alignItems: 'center', justifyContent: 'center' }}><Art x={r} size={84} /></View><T s={13} w={500} n={1}>{r.name}</T><T s={13} w={600}>{r.price}</T></Tap>)}</HScroll>
      </>) : null}
    </Page>
  );
}

export function Cart() {
  const vals = useScreen('cart'); const c = vals.cart;
  return (
    <Page v={vals}>
      {c.has ? (
        <Px gap={14} style={{ paddingTop: 4 }}>
          {c.groups.map((g: any) => (
            <Card key={g.seller} style={{ padding: 14, gap: 12 }}>
              <Row gap={10}><Icc d={I.box} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{g.seller}</T><Mut s={11}>{g.date} · {g.fee}</Mut></View></Row>
              {g.lines.map((l: any) => (
                <Row key={l.id} gap={12} style={{ paddingTop: 12, borderTopWidth: 1, borderTopColor: C.line }}>
                  <Tap onPress={l.go}><Thumb x={l} size={64} art={50} /></Tap>
                  <Col gap={4} style={{ flex: 1 }}>
                    <T s={13} w={500} n={1}>{l.name}</T><Mut s={11}>{l.unitP}</Mut>
                    <Row gap={10}><Tap onPress={l.dec} label="Less" style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.minus} size={14} /></Tap><T w={600}>{l.qty}</T><Tap onPress={l.inc} label="More" style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' }}><Ic d={I.plus} size={14} /></Tap></Row>
                  </Col>
                  <View style={{ alignItems: 'flex-end', gap: 10 }}><T w={600}>{l.line}</T><Tap onPress={l.rm}><Mut s={11} style={{ textDecorationLine: 'underline' }}>Remove</Mut></Tap></View>
                </Row>
              ))}
            </Card>
          ))}
          {c.site ? <Note kind="warn" icon={I.doc} onPress={c.quote}>Large site order? Turn it into a bulk quote and let suppliers compete on price.</Note> : null}
          <Card style={{ padding: 16 }}>
            <Lrow l="Items" v={c.sub} /><Lrow l="Delivery" v={c.delivery} /><Lrow l="incl. VAT 22%" v={c.vat} /><Hr /><Lrow l="Total" v={c.total} big />
            <Mut s={11} style={{ marginTop: 6 }}>{c.sellers} · earn {c.points} points</Mut>
          </Card>
        </Px>
      ) : <Empty icon={I.cart} title="Your cart is empty" body="Supplies, machines and building materials from verified sellers."><Btn sm label="Browse the marketplace" onPress={c.shop} /></Empty>}
    </Page>
  );
}

export function Checkout() {
  const vals = useScreen('checkout'); const c = vals.checkout;
  return (
    <Page v={vals}>
      <Px gap={12} style={{ paddingTop: 4 }}>
        <H3>Deliver to</H3>
        {c.addrs.map((a: any) => <Opt key={a.label + a.line} cls={a.cls} onPress={a.go}><Icc d={a.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{a.label}</T><Mut s={13} n={1}>{a.line}</Mut></View></Opt>)}
        <Tap onPress={c.newAddr} style={{ height: 40, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Ic d={I.plus} size={16} color={C.tealBtn} /><T w={500} c={C.tealBtn}>Add a delivery address</T></Tap>
        <H3 style={{ marginTop: 8 }}>Delivery window</H3>
        <Row gap={8} style={{ flexWrap: 'wrap' }}>{c.windows.map((x: any) => <Chip key={x.label} label={x.label} cls={x.cls} onPress={x.go} />)}</Row>
        {c.site ? (<>
          <H3 style={{ marginTop: 8 }}>Unloading on site</H3>
          {c.unloads.map((u: any) => <Opt key={u.label} cls={u.cls} onPress={u.go}><T w={500} style={{ flex: 1 }}>{u.label}</T><Mut s={13}>{u.fee}</Mut></Opt>)}
          <Field label="Site contact on delivery day" value={c.contact} h={c.onContact} icon={I.phone} placeholder="Name and phone for the driver" />
          <Field label="Access notes" value={c.access} h={c.onAccess} placeholder="Gate code, width limits, where to unload" multiline rows={2} />
          <Note kind="info" icon={I.info}>Crane trucks need firm ground and about 5 m clearance from power lines. Tell us now, because the driver can’t change plans on site.</Note>
        </>) : null}
        <H3 style={{ marginTop: 8 }}>Payment</H3>
        <Opt radio={false} onPress={c.changePay}><Icc d={c.payIcon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={500}>{c.pay}</T><Mut s={11}>Each seller is paid after delivery</Mut></View><T s={13} w={500} c={C.tealBtn}>Change</T></Opt>
        <Toggle cls={c.invCls} onPress={c.tInvoice} title="I need a VAT invoice" sub="Electronic invoice via SDI" />
        {c.invoice ? (<>
          <Field label="VAT number (P.IVA)" value={c.vat} h={c.onVat} placeholder="IT12345678901" autoCapitalize="characters" />
          <Field label="SDI code or PEC" value={c.sdi} h={c.onSdi} placeholder="M5UXCR1 or name@pec.it" autoCapitalize="none" />
        </>) : null}
        {c.hasErr ? <Note kind="bad" icon={I.warning}>{c.err}</Note> : null}
        <Card style={{ padding: 16, marginTop: 6 }}>
          <Lrow l="Items" v={c.sub} /><Lrow l="Delivery" v={c.delivery} />{c.hasUnload ? <Lrow l="incl. unloading" v={c.unloadFee} /> : null}<Lrow l="incl. VAT 22%" v={c.vatAmt} /><Hr /><Lrow l="Total" v={c.total} big />
        </Card>
        <Mut s={11} lh={16}>14-day returns on unopened items. Building materials made to order can’t be returned. Proof of delivery with photo and signature.</Mut>
      </Px>
    </Page>
  );
}

export function Rfq() {
  const vals = useScreen('rfq'); const r = vals.rfq;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 4 }}>
        <Card style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={r} size={60} art={48} /><View style={{ flex: 1 }}><T w={600}>{r.name}</T><Mut s={11}>List price {r.price} {r.unit}</Mut></View></Card>
        <View style={{ marginHorizontal: -20 }}><HScroll>{r.products.map((x: any) => <Chip key={x.label} label={x.label} cls={x.cls} onPress={x.go} />)}</HScroll></View>
        <View><Field label={`Quantity (${r.unit}s)`} value={r.qty} h={r.onQty} icon={I.layers} keyboardType="number-pad" /><Mut s={11} style={{ marginTop: 6 }}>{r.est}</Mut></View>
        <H3>Deliver to</H3>
        {r.addrs.map((a: any) => <Opt key={a.label + a.line} cls={a.cls} onPress={a.go}><Icc d={a.icon} bg={C.surface} fg={C.navy} size={36} icon={16} /><View style={{ flex: 1 }}><T w={600}>{a.label}</T><Mut s={13} n={1}>{a.line}</Mut></View></Opt>)}
        <H3>Needed by</H3>
        <View style={{ marginHorizontal: -20 }}><HScroll>{r.days.map((d: any) => <Day key={d.n} x={d} />)}</HScroll></View>
        <Field label="Target unit price · optional" value={r.target} h={r.onTarget} icon={I.target} placeholder="e.g. 5.20" keyboardType="decimal-pad" />
        <Field label="Notes for suppliers" value={r.notes} h={r.onNotes} placeholder="Pallets, unloading, invoicing, split deliveries…" multiline />
        {r.hasErr ? <Note kind="bad" icon={I.warning}>{r.err}</Note> : null}
        <Note kind="info" icon={I.info}>Sent to verified suppliers near your site. Accepted quotes keep their price for 7 days.</Note>
      </Px>
    </Page>
  );
}

export function Quote() {
  const vals = useScreen('quote'); const q = vals.quote;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 4 }}>
        <Card style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={q} size={60} art={48} /><View style={{ flex: 1 }}><T w={600}>{q.name}</T><Mut s={11}>{q.qty} · {q.date}</Mut><Mut s={11} n={1}>{q.site}</Mut></View></Card>
        {q.waiting ? <View style={{ alignItems: 'center', paddingVertical: 30, gap: 12 }}><Icc d={I.doc} bg={C.amberLight} fg={C.amberText} size={72} icon={30} /><H3>Waiting for suppliers</H3><Mut s={13} lh={19} center>3 verified suppliers near your site have your request. They usually reply within 2 hours. We’ll notify you.</Mut></View> : null}
        {q.ready ? (<>
          <H3>Compare quotes</H3>
          {q.offers.map((o: any) => (
            <Card key={o.seller} style={{ padding: 16, gap: 10 }}>
              <Row gap={8}><T w={600} style={{ flex: 1 }}>{o.seller}</T>{o.best ? <Pill label="Lowest price" bg={C.tealLight} fg={C.tealDark} /> : null}<Mut s={11}>★ {o.rating}</Mut></Row>
              <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <View><T s={22} w={600}>{o.total}</T><Mut s={11}>{o.unit} each · delivered {o.eta}</Mut></View>
                {o.canAccept ? <Btn sm label="Accept" onPress={o.go} /> : null}
                {o.accepted ? <Pill label="Accepted" bg={C.teal} fg={C.white} /> : null}
              </Row>
            </Card>
          ))}
          <Mut s={11}>{q.valid}. Accepting creates an order on 30-day invoice terms.</Mut>
        </>) : null}
      </Px>
    </Page>
  );
}

export function Orders() {
  const vals = useScreen('orders'); const o = vals.orders;
  return (
    <Page v={vals}>
      <Px gap={12} style={{ paddingTop: 4 }}>
        {o.hasQuotes ? <H3>Bulk quotes</H3> : null}
        {o.quotes.map((q: any) => <Card key={q.id} onPress={q.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={q} /><View style={{ flex: 1 }}><T w={600} n={1}>{q.name}</T><Mut s={12}>{q.qty}</Mut></View><Pill label={q.status} bg={q.sBg} fg={q.sFg} /></Card>)}
        {o.hasOrders ? <H3>Orders</H3> : null}
        {o.orders.map((x: any) => <Card key={x.id} onPress={x.go} style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Thumb x={x} /><View style={{ flex: 1 }}><T w={600} n={1}>{x.title}</T><Mut s={12} n={1}>{x.id} · {x.total}</Mut></View><Pill label={x.status} bg={x.sBg} fg={x.sFg} /></Card>)}
        {o.empty ? <Empty icon={I.box} title="No orders yet"><Btn sm label="Visit the marketplace" onPress={o.shop} /></Empty> : null}
      </Px>
    </Page>
  );
}

export function Order() {
  const vals = useScreen('order'); const o = vals.order;
  const Line = ({ l, v, last }: { l: string; v: string; last?: boolean }) => <View style={{ borderBottomWidth: last ? 0 : 1, borderBottomColor: C.line, paddingVertical: 6 }}><Lrow l={l} v={v} wrap /></View>;
  return (
    <Page v={vals}>
      <Px gap={14} style={{ paddingTop: 4 }}>
        <Row gap={8}><Pill label={o.status} bg={o.sBg} fg={o.sFg} /><Mut s={11}>Placed {o.date}</Mut></Row>
        <H2>{o.eta}</H2>
        <Card style={{ padding: 16 }}><Timeline items={o.steps} /></Card>
        {o.notDelivered ? <Btn kind="ghost" icon={I.truck} label="Track the driver" onPress={o.track} /> : null}
        {o.delivered ? <Card style={{ padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 }}><Icc d={I.camera} bg={C.blueLight} fg={C.navySoft} size={64} radius={14} /><View style={{ flex: 1 }}><T w={600}>Proof of delivery</T><Mut s={11}>{o.pod}</Mut></View></Card> : null}
        <Card style={{ paddingHorizontal: 16, paddingVertical: 6 }}>
          {o.items.map((it: any) => <Row key={it.name} gap={12} style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.line }}><Thumb x={it} size={48} art={36} /><View style={{ flex: 1 }}><T s={13} w={500} n={1}>{it.name}</T><Mut s={11}>{it.qty}</Mut></View><T w={600}>{it.line}</T></Row>)}
          <Lrow l="Delivery" v={o.delivery} /><Lrow l="Total" v={o.total} big />
        </Card>
        <Card style={{ paddingHorizontal: 16, paddingVertical: 4 }}>
          <Line l="Address" v={o.addr} /><Line l="Window" v={o.window} /><Line l="Unloading" v={o.unload} /><Line l="Payment" v={o.pay} /><Line l="Invoice" v={o.invoice} last />
        </Card>
        <Row gap={10}><Btn kind="ghost" icon={I.invoice} label="Invoice" onPress={o.inv} style={{ flex: 1 }} /><Btn kind="tint" icon={I.refresh} label="Reorder" onPress={o.reorder} style={{ flex: 1 }} /></Row>
        <Tap onPress={o.problem} style={{ alignSelf: 'center', height: 40, flexDirection: 'row', alignItems: 'center', gap: 6 }}><Ic d={I.help} size={15} color={C.muted} /><Mut s={13} w={500}>Report a problem</Mut></Tap>
      </Px>
    </Page>
  );
}
