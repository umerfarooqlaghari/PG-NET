import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, type ScrollViewInstance, StyleSheet, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Appear, Avatar, Dots, Float, IconButton, IconTile, ProductArt, Progress, PulseRing, Tap, Wave } from '@/components/ui';
import { CONTEXTS, EXPERTS, MODES, PMAP, PRO, money, round2 } from '@/data/catalog';
import { Chat, jobInfo, Msg } from '@/lib/agent';
import { useApp } from '@/state/AppState';
import { card, colors, fonts, TintName, tints } from '@/theme';

const SUGG_TINTS: TintName[] = ['teal', 'amber', 'blue', 'teal'];

export default function Agent() {
  const insets = useSafeAreaInsets();
  const app = useApp();
  const { active: chat, typing, send, closeAgent, newChat } = app;
  const [draft, setDraft] = useState('');
  const [listening, setListening] = useState(false);
  const [history, setHistory] = useState(false);
  const scroller = useRef<ScrollViewInstance>(null);

  // Opened without a chat (deep link, web refresh): go home.
  useEffect(() => {
    if (!chat) router.replace('/home');
  }, [chat]);
  if (!chat) return null;

  const ctx = CONTEXTS[chat.ctx];
  const greet = chat.ctx === 'product' && chat.product ? `Ask me anything about the ${PMAP[chat.product].name}: fit, delivery, alternatives or a matching service.` : ctx.greet;
  const empty = chat.msgs.length === 0;

  const submit = (text = draft) => {
    if (!text.trim()) return;
    send(text);
    setDraft('');
  };
  const mic = () => {
    if (listening || typing) return;
    const used = chat.msgs.flatMap((m) => (m.kind === 'user' ? [m.text] : []));
    const pick = (ctx.sugg.find(([s]) => !used.includes(s)) ?? ctx.sugg[0])[0];
    setListening(true);
    setTimeout(() => {
      setListening(false);
      send(pick);
    }, 1700);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.white }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <IconButton icon="back" label="Back" onPress={closeAgent} />
        <IconTile name="agent" bg={colors.navy} color={colors.teal} size={42} radius={14} iconSize={22} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt size={16} weight={800}>PG NET Agent</Txt>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.teal }} />
            <Txt size={12} weight={700} color={colors.tealDark}>{typing ? 'Thinking…' : listening ? 'Listening…' : 'Online now'}</Txt>
          </View>
        </View>
        <IconButton icon="edit" label="New chat" onPress={newChat} />
        <View>
          <IconButton icon="history" label="Chat history" onPress={() => setHistory(true)} />
          <View style={styles.count}><Txt size={10} weight={800}>{app.chats.filter((c) => c.msgs.length).length}</Txt></View>
        </View>
      </View>

      <ScrollView
        ref={scroller}
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 10, flexGrow: 1, justifyContent: 'flex-end' }}
        onContentSizeChange={() => scroller.current?.scrollToEnd({ animated: true })}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.ctx}>
          <Icon name={ctx.icon} size={13} color={colors.tealDark} strokeWidth={2.2} />
          <Txt size={11} weight={800} color={colors.muted} caps>From {ctx.label}</Txt>
        </View>

        {empty ? (
          <>
            <Appear style={{ alignItems: 'center', gap: 12, paddingTop: 18, paddingBottom: 6 }}>
              <View style={{ width: 76, height: 76, alignItems: 'center', justifyContent: 'center' }}>
                <PulseRing size={76} color={colors.teal} filled />
                <Float>
                  <IconTile name="agent" bg={colors.navy} color={colors.teal} size={76} radius={26} iconSize={38} />
                </Float>
              </View>
              <Txt size={22} weight={800}>Hi Marco, I'm on it.</Txt>
              <Txt size={14} color={colors.muted} align="center" lineHeight={21} style={{ maxWidth: 300 }}>{greet}</Txt>
            </Appear>
            <Txt size={12} weight={800} color={colors.muted} caps style={{ marginTop: 6 }}>Try asking</Txt>
            {ctx.sugg.map(([label, icon], i) => (
              <Appear key={label} delay={i * 70}>
                <Tap onPress={() => send(label)} style={[card, styles.sugg]}>
                  <IconTile name={icon} bg={tints[SUGG_TINTS[i]].bg} color={tints[SUGG_TINTS[i]].fg} size={38} radius={12} iconSize={18} />
                  <Txt size={14} weight={700} style={{ flex: 1 }}>{label}</Txt>
                  <Icon name="chevRight" size={16} color={colors.mutedLight} strokeWidth={2.4} />
                </Tap>
              </Appear>
            ))}
          </>
        ) : null}

        {chat.msgs.map((m, i) => (
          <Message key={i} chat={chat} m={m} />
        ))}

        {typing ? (
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
            <BotAvatar />
            <View style={[styles.botBubble, { paddingVertical: 15 }]}><Dots /></View>
          </View>
        ) : null}
      </ScrollView>

      <View style={[styles.composer, { paddingBottom: insets.bottom + 12 }]}>
        {chat.chips.length && !typing ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8, paddingHorizontal: 14 }}>
            {chat.chips.map((c) => (
              <Tap key={c} onPress={() => send(c)} style={styles.chip}>
                <Txt size={13} weight={800} color={colors.tealDark}>{c}</Txt>
              </Tap>
            ))}
          </ScrollView>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 }}>
          {listening ? (
            <View style={[styles.input, { backgroundColor: colors.navy, borderColor: colors.navy, justifyContent: 'center', gap: 10 }]}>
              <Wave />
              <Txt size={13} weight={700} color={colors.white}>Listening…</Txt>
            </View>
          ) : (
            <View style={styles.input}>
              <TextInput
                value={draft}
                onChangeText={setDraft}
                onSubmitEditing={() => submit()}
                returnKeyType="send"
                placeholder="Ask anything or add details"
                placeholderTextColor={colors.mutedLight}
                accessibilityLabel="Message the agent"
                style={styles.inputText}
              />
            </View>
          )}
          <Tap
            onPress={() => (draft.trim() ? submit() : mic())}
            accessibilityLabel={draft.trim() ? 'Send' : 'Speak'}
            style={[styles.send, { backgroundColor: draft.trim() ? colors.navy : colors.teal }]}
          >
            <Icon name={draft.trim() ? 'send' : 'mic'} size={22} color={draft.trim() ? colors.white : colors.navy} strokeWidth={2.2} />
          </Tap>
        </View>
      </View>

      <HistoryDrawer open={history} onClose={() => setHistory(false)} />
    </KeyboardAvoidingView>
  );
}

function BotAvatar() {
  return <IconTile name="agent" bg={colors.navy} color={colors.teal} size={28} radius={9} iconSize={15} />;
}

/** One chat entry: text bubbles and the agent's rich cards. */
function Message({ chat, m }: { chat: Chat; m: Msg }) {
  const app = useApp();
  const j = jobInfo(chat);
  const area = `${j.area.toLocaleString('en-GB')} ${j.unit}`;
  const total = (rate: number) => money(round2(rate * j.factor * j.area));

  switch (m.kind) {
    case 'user':
      return (
        <Appear style={{ alignSelf: 'flex-end', maxWidth: '82%' }}>
          <View style={styles.userBubble}><Txt size={14} color={colors.white} lineHeight={20}>{m.text}</Txt></View>
        </Appear>
      );
    case 'bot':
      return (
        <Appear style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, maxWidth: '90%' }}>
          <BotAvatar />
          <View style={styles.botBubble}><Txt size={14} lineHeight={20}>{m.text}</Txt></View>
        </Appear>
      );
    case 'progress': {
      const steps: [string, string][] = [
        ['Found 12 verified pros', 'All within 5 km · licences and insurance checked'],
        ['Explained the job, asked unit prices', `9 of 12 replied with a price per ${j.unit}`],
        ['Negotiated the best price', `Brillo Service: ${money(round2(PRO.bs.was * j.factor))} → ${money(round2(PRO.bs.rate * j.factor))} per ${j.unit}`],
      ];
      return (
        <Appear style={[card, styles.agentCard, { gap: 12 }]}>
          <Txt size={11} weight={800} color={colors.muted} caps>Live progress</Txt>
          {steps.map(([label, sub], k) => {
            const done = m.stage > k;
            return (
              <View key={label} style={{ flexDirection: 'row', gap: 12, opacity: m.stage >= k ? 1 : 0.45 }}>
                <View style={[styles.step, done ? { backgroundColor: colors.teal, borderColor: colors.teal } : null]}>
                  {done ? <Icon name="check" size={14} strokeWidth={3} /> : m.stage === k ? <Dots size={3} color={colors.teal} /> : null}
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt size={14} weight={700}>{label}</Txt>
                  <Txt size={12} color={colors.muted}>{sub}</Txt>
                </View>
              </View>
            );
          })}
        </Appear>
      );
    }
    case 'offers':
      return (
        <Appear style={[card, styles.agentCard, { gap: 8, padding: 12 }]}>
          <Txt size={11} weight={800} color={colors.muted} caps style={{ paddingHorizontal: 4 }}>Offers for you · {area}</Txt>
          {['bs', 'sc', 'ct'].map((id, k) => {
            const p = PRO[id];
            return (
              <View key={id} style={[styles.offer, { borderColor: k === 0 ? colors.teal : colors.borderStrong }]}>
                <Avatar initials={p.initials} bg={p.bg} fg={p.fg} size={40} />
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Txt size={14} weight={800}>{p.name}</Txt>
                    {k === 0 ? <View style={styles.best}><Txt size={10} weight={800}>BEST</Txt></View> : null}
                  </View>
                  <Txt size={12} color={colors.muted}>
                    ★ {p.rating} · {p.km} · <Txt size={12} color={colors.muted} style={{ textDecorationLine: 'line-through' }}>{money(round2(p.was * j.factor))}</Txt>{' '}
                    <Txt size={12} weight={800} color={colors.tealDark}>{money(round2(p.rate * j.factor))}/{j.unit}</Txt>
                  </Txt>
                  <Txt size={11} weight={700} color={colors.amberText}>Replies in ~{p.resp} · no site visit</Txt>
                </View>
                <Tap onPress={() => app.pickOffer(chat.id, id)} style={styles.select}>
                  <Txt size={13} weight={800} color={colors.white}>{total(p.rate)}</Txt>
                  <Txt size={10} weight={700} color={colors.tealBright}>Select</Txt>
                </Tap>
              </View>
            );
          })}
        </Appear>
      );
    case 'summary': {
      const p = PRO[m.pro];
      const when = chat.when ?? 'Monday, 08:00';
      if (m.done)
        return (
          <Appear style={[styles.agentCard, styles.confirmed]}>
            <View style={styles.checkCircle}><Icon name="check" size={20} strokeWidth={3} /></View>
            <View style={{ flex: 1, gap: 2 }}>
              <Txt size={14} weight={800}>Booked · {p.name}</Txt>
              <Txt size={12} weight={600} color={colors.tealDark}>{when} · {total(p.rate)} · pay after the job</Txt>
            </View>
          </Appear>
        );
      const cells: [string, string, string?][] = [['Company', p.name], ['When', when], ['Where', `Via Roma 12 · ${area}`], ['Total', total(p.rate), colors.amber]];
      return (
        <Appear style={[styles.agentCard, styles.summary]}>
          <View style={[styles.circle, { width: 130, height: 130, right: -40, top: -50, backgroundColor: colors.teal, opacity: 0.2 }]} />
          <Txt size={11} weight={800} color={colors.tealBright} caps>Ready to book · your OK needed</Txt>
          <Txt size={17} weight={800} color={colors.white}>{chat.job ?? 'Professional cleaning'}</Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {cells.map(([k, v, c]) => (
              <View key={k} style={styles.cell}>
                <Txt size={11} color={colors.mutedLight}>{k}</Txt>
                <Txt size={13} weight={800} color={c ?? colors.white}>{v}</Txt>
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Tap onPress={() => app.changeSlot(chat.id)} style={[styles.sumBtn, { flex: 1, backgroundColor: colors.navySoft }]}>
              <Txt size={14} weight={800} color={colors.white}>Change</Txt>
            </Tap>
            <Tap onPress={() => app.confirm(chat.id, m.id)} style={[styles.sumBtn, { flex: 2, backgroundColor: colors.teal }]}>
              <Icon name="check" size={16} strokeWidth={2.8} />
              <Txt size={14} weight={800}>Confirm and book</Txt>
            </Tap>
          </View>
        </Appear>
      );
    }
    case 'products':
      return (
        <Appear>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -16 }} contentContainerStyle={{ gap: 10, paddingLeft: 52, paddingRight: 16 }}>
            {m.ids.map((id) => <MiniProduct key={id} id={id} />)}
          </ScrollView>
        </Appear>
      );
    case 'experts':
      return (
        <Appear style={[card, styles.agentCard, { gap: 8, padding: 12 }]}>
          <Txt size={11} weight={800} color={colors.muted} caps style={{ paddingHorizontal: 4 }}>Verified professionals · {app.cmode}</Txt>
          {m.ids.map((id) => {
            const e = EXPERTS[id];
            return (
              <View key={id} style={[styles.offer, { borderColor: colors.border }]}>
                <Avatar initials={e.initials} bg={e.bg} fg={e.fg} size={42} />
                <View style={{ flex: 1, gap: 2 }}>
                  <Txt size={14} weight={800}>{e.name}</Txt>
                  <Txt size={12} color={colors.muted}>{e.role}</Txt>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <Icon name="shield" size={12} color={colors.tealDark} strokeWidth={2.4} />
                    <Txt size={11} weight={700} color={colors.tealDark}>★ {e.rating} · {e.body} · insured</Txt>
                  </View>
                </View>
                <Tap onPress={() => app.send(`Book ${MODES[app.cmode].phrase} with ${e.name}`)} style={styles.select}>
                  <Txt size={13} weight={800} color={colors.white}>{app.cmode === 'In person' ? e.visit : e.price}</Txt>
                  <Txt size={10} weight={700} color={colors.tealBright}>Book</Txt>
                </Tap>
              </View>
            );
          })}
        </Appear>
      );
    case 'dispatch':
      return (
        <Appear style={[card, styles.agentCard, { padding: 0, overflow: 'hidden' }]}>
          <View style={styles.sosBand}>
            <Icon name="warning" size={15} color={colors.white} strokeWidth={2.4} />
            <Txt size={12} weight={800} color={colors.white} caps>Emergency · {m.title}</Txt>
          </View>
          <View style={{ height: 112, backgroundColor: colors.mapBg }}>
            <Svg width="100%" height={112} viewBox="0 0 280 112" preserveAspectRatio="xMidYMid slice">
              <Path d="M0 40H280M0 86H280M70 0V112M190 0V112" stroke="#fff" strokeWidth={10} />
              <Path d="M30 86H190V40H250" fill="none" stroke={colors.redDark} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 6" />
              <Path d="M250 33a7 7 0 1 0 0.01 0z" fill={colors.teal} stroke="#fff" strokeWidth={3} />
              {m.dispatched ? <Path d="M24 80h14v12H24z" fill={colors.navy} /> : null}
            </Svg>
          </View>
          <View style={{ padding: 14, gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Avatar initials="AR" bg={colors.navy} fg={colors.white} size={40} />
              <View style={{ flex: 1, gap: 2 }}>
                <Txt size={14} weight={800}>AquaStop Rapid</Txt>
                <Txt size={12} color={colors.muted}>★ 4.9 · 0.8 km · certified · insured</Txt>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Txt size={20} weight={800} color={colors.tealDark}>14 min</Txt>
                <Txt size={11} color={colors.muted}>arrival</Txt>
              </View>
            </View>
            {m.dispatched ? (
              <View style={[styles.sumBtn, { backgroundColor: colors.tealLight }]}>
                <Dots size={6} color={colors.teal} />
                <Txt size={14} weight={800} color={colors.tealDark}>Team on the way · tracking live</Txt>
              </View>
            ) : (
              <Tap onPress={() => app.dispatch(chat.id, m.id)} style={[styles.sumBtn, { backgroundColor: colors.redDark }]}>
                <Txt size={15} weight={800} color={colors.white}>Dispatch now · from €180</Txt>
              </Tap>
            )}
          </View>
        </Appear>
      );
    case 'status':
      return (
        <Appear style={[card, styles.agentCard, { gap: 10 }]}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Avatar initials="SC" bg={colors.amber} fg={colors.navy} size={40} />
            <View style={{ flex: 1, gap: 2 }}>
              <Txt size={14} weight={800}>Window cleaning</Txt>
              <Txt size={12} color={colors.muted}>Splendor Clean · 2.1 km away</Txt>
            </View>
            <Txt size={18} weight={800} color={colors.tealDark}>22 min</Txt>
          </View>
          <Progress step={2} />
        </Appear>
      );
  }
}

function MiniProduct({ id }: { id: string }) {
  const { cart, addToCart } = useApp();
  const p = PMAP[id];
  const inCart = !!cart[id];
  return (
    <View style={[card, { width: 156, borderRadius: 20, padding: 8, gap: 8 }]}>
      <Tap onPress={() => router.push(`/product/${id}`)} accessibilityLabel={p.name} style={{ height: 96, borderRadius: 14, backgroundColor: p.tint, alignItems: 'center', justifyContent: 'center' }}>
        <ProductArt id={id} size={84} />
      </Tap>
      <Txt size={13} weight={800} lineHeight={17} numberOfLines={2} style={{ paddingHorizontal: 4, minHeight: 34 }}>{p.name}</Txt>
      <View style={{ paddingHorizontal: 4, paddingBottom: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Txt size={14} weight={800}>{money(p.price)}</Txt>
        <Tap onPress={() => addToCart(id)} style={{ height: 32, paddingHorizontal: 10, borderRadius: 10, justifyContent: 'center', backgroundColor: inCart ? colors.tealLight : colors.navy }}>
          <Txt size={12} weight={800} color={inCart ? colors.tealDark : colors.white}>{inCart ? 'Added' : 'Add'}</Txt>
        </Tap>
      </View>
    </View>
  );
}

function HistoryDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { chats, active, setActive, newChat } = useApp();
  const insets = useSafeAreaInsets();
  const list = chats.filter((c) => c.msgs.length);
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable onPress={onClose} accessibilityLabel="Close history" style={StyleSheet.absoluteFill}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15,42,61,0.45)' }} />
      </Pressable>
      <View style={[styles.drawer, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Txt size={22} weight={800}>Your chats</Txt>
          <IconButton icon="close" label="Close" onPress={onClose} size={40} />
        </View>
        <Tap onPress={() => { newChat(); onClose(); }} style={[styles.sumBtn, { backgroundColor: colors.navy }]}>
          <Icon name="plus" size={16} color={colors.tealBright} strokeWidth={2.6} />
          <Txt size={14} weight={800} color={colors.white}>New chat</Txt>
        </Tap>
        <ScrollView contentContainerStyle={{ gap: 6 }} showsVerticalScrollIndicator={false}>
          {list.map((c) => {
            const last = [...c.msgs].reverse().find((m): m is Extract<Msg, { text: string }> => 'text' in m);
            const cx = CONTEXTS[c.ctx];
            return (
              <Tap key={c.id} onPress={() => { setActive(c.id); onClose(); }} style={[styles.histItem, c.id === active?.id && { backgroundColor: colors.tealLight }]}>
                <IconTile name={cx.icon} bg={colors.tealLight} color={colors.tealDark} size={36} radius={11} iconSize={17} />
                <View style={{ flex: 1, gap: 3 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 6 }}>
                    <Txt size={14} weight={800} numberOfLines={1} style={{ flexShrink: 1 }}>{c.title}</Txt>
                    <Txt size={11} weight={700} color={colors.muted}>{c.time}</Txt>
                  </View>
                  <Txt size={12} color={colors.muted} lineHeight={17} numberOfLines={2}>{last?.text ?? 'Offers and picks'}</Txt>
                  <View style={styles.histTag}><Txt size={10} weight={800} color={colors.muted} caps>{cx.label}</Txt></View>
                </View>
              </Tap>
            );
          })}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingBottom: 12, backgroundColor: colors.white, borderBottomWidth: 1, borderBottomColor: colors.border },
  count: { position: 'absolute', top: -3, right: -3, minWidth: 18, height: 18, paddingHorizontal: 4, borderRadius: 9, backgroundColor: colors.amber, alignItems: 'center', justifyContent: 'center' },
  ctx: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999, backgroundColor: colors.surface },
  sugg: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 18 },
  userBubble: { backgroundColor: colors.navy, paddingHorizontal: 15, paddingVertical: 11, borderRadius: 20, borderBottomRightRadius: 6 },
  botBubble: { flexShrink: 1, backgroundColor: colors.surface, paddingHorizontal: 15, paddingVertical: 11, borderRadius: 20, borderBottomLeftRadius: 6 },
  agentCard: { marginLeft: 36, borderRadius: 22, padding: 14 },
  step: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: colors.dot, alignItems: 'center', justifyContent: 'center' },
  offer: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 16, borderWidth: 1.5 },
  best: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, backgroundColor: colors.amber },
  select: { alignItems: 'center', paddingHorizontal: 10, paddingVertical: 7, borderRadius: 12, backgroundColor: colors.navy },
  confirmed: { backgroundColor: colors.tealLight, flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.teal, alignItems: 'center', justifyContent: 'center' },
  summary: { backgroundColor: colors.navy, gap: 12, overflow: 'hidden', padding: 16 },
  circle: { position: 'absolute', borderRadius: 999 },
  cell: { width: '48%', flexGrow: 1, padding: 10, borderRadius: 12, backgroundColor: colors.navySoft, gap: 2 },
  sumBtn: { height: 46, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  sosBand: { backgroundColor: colors.redDark, paddingHorizontal: 14, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 8 },
  composer: { backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10, gap: 10 },
  chip: { height: 36, paddingHorizontal: 13, borderRadius: 12, backgroundColor: colors.tealLight, justifyContent: 'center' },
  input: { flex: 1, height: 52, borderRadius: 26, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.borderStrong, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18 },
  inputText: { flex: 1, height: '100%', fontFamily: fonts[500], fontSize: 15, color: colors.navy },
  send: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  drawer: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '84%', maxWidth: 340, backgroundColor: colors.white, paddingHorizontal: 16, gap: 14 },
  histItem: { flexDirection: 'row', gap: 12, padding: 12, borderRadius: 16, alignItems: 'flex-start' },
  histTag: { alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 7, backgroundColor: colors.surface },
});
