import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { router } from 'expo-router';
import { AgentContext, ConsultMode, DAYS, PMAP, PRO, TIMES, money, round2 } from '@/data/catalog';
import { Chat, Msg, clip, jobInfo, relatedFor, respond, seedChats, uid } from '@/lib/agent';

export type Booking = {
  id: string;
  day: string;
  mon: string;
  title: string;
  company: string;
  time: string;
  status: string;
  price: string;
  live?: boolean;
  eta?: string;
  sos?: boolean;
  consult?: boolean;
};

export type Related = { title: string; ids: string[]; service: string; text: string };

const SEED_BOOKINGS: Booking[] = [
  { id: 'b1', day: '09', mon: 'Dec', title: 'Window cleaning', company: 'Splendor Clean', time: 'Today · 15:30', status: 'On the way', live: true, price: '€96', eta: '22 min' },
  { id: 'b2', day: '11', mon: 'Dec', title: 'Office sanitization', company: 'Brillo Service', time: 'Fri · 07:30', status: 'Confirmed', price: '€180' },
];

type Store = {
  // account
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
  points: number;
  // shop
  cart: Record<string, number>;
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string, n?: number) => void;
  setQty: (id: string, delta: number) => void;
  checkout: () => void;
  favs: Record<string, boolean>;
  toggleFav: (id: string) => void;
  // consulting
  cmode: ConsultMode;
  setCmode: (m: ConsultMode) => void;
  // bookings
  bookings: Booking[];
  rated: Record<string, boolean>;
  rate: (id: string, company: string) => void;
  // agent
  chats: Chat[];
  active?: Chat;
  typing: boolean;
  openAgent: (ctx: AgentContext, text?: string, product?: string) => void;
  newChat: () => void;
  setActive: (id: string) => void;
  send: (text: string) => void;
  pickOffer: (chatId: string, pro: string) => void;
  confirm: (chatId: string, summaryId: string) => void;
  changeSlot: (chatId: string) => void;
  dispatch: (chatId: string, id: string) => void;
  closeAgent: () => void;
  related: Related | null;
  // feedback
  toast: string | null;
  showToast: (t: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function useApp() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useApp must be used inside <AppProvider>');
  return s;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [points, setPoints] = useState(1240);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [favs, setFavs] = useState<Record<string, boolean>>({ verde: true });
  const [cmode, setCmode] = useState<ConsultMode>('Video call');
  const [bookings, setBookings] = useState<Booking[]>(SEED_BOOKINGS);
  const [rated, setRated] = useState<Record<string, boolean>>({});
  const [chats, setChats] = useState<Chat[]>(seedChats);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const [related, setRelated] = useState<Related | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Timers read the latest chats through a ref.
  const chatsRef = useRef(chats);
  chatsRef.current = chats;
  const activeRef = useRef(activeId);
  activeRef.current = activeId;
  const typingRef = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const showToast = useCallback((t: string) => {
    setToast(t);
    later(() => setToast((cur) => (cur === t ? null : cur)), 2400);
  }, [later]);

  const update = useCallback((id: string, fn: (c: Chat) => Chat) => {
    setChats((all) => all.map((c) => (c.id === id ? fn({ ...c, msgs: [...c.msgs] }) : c)));
  }, []);
  const push = useCallback((id: string, msgs: Msg[], patch?: Partial<Chat>) => {
    update(id, (c) => ({ ...c, ...patch, msgs: [...c.msgs, ...msgs] }));
  }, [update]);

  const addBooking = useCallback((b: Omit<Booking, 'id' | 'mon' | 'status'> & Partial<Booking>, front = false) => {
    const full: Booking = { id: uid('b'), mon: 'Dec', status: 'Confirmed', ...b };
    setBookings((all) => (front ? [full, ...all] : [...all, full]));
  }, []);

  const runProgress = useCallback((id: string) => {
    const pid = uid('p');
    push(id, [{ kind: 'progress', id: pid, stage: 0 }], { chips: [] });
    [1, 2, 3].forEach((stage, i) =>
      later(() => update(id, (c) => ({ ...c, msgs: c.msgs.map((m) => (m.kind === 'progress' && m.id === pid ? { ...m, stage } : m)) })), 900 * (i + 1)),
    );
    later(() => push(id, [{ kind: 'bot', text: '3 offers are ready, with estimated response times. The best is 18% below the first prices quoted.' }, { kind: 'offers' }], { chips: ['Book Brillo Service', 'Show reviews', 'Add related supplies'] }), 3300);
  }, [later, push, update]);

  const answer = useCallback((id: string, text: string) => {
    const c = chatsRef.current.find((x) => x.id === id);
    typingRef.current = false;
    setTyping(false);
    if (!c) return;
    const r = respond(c, text);
    const patch: Partial<Chat> = { chips: r.chips ?? [], flow: r.flow ?? null };
    if (r.job !== undefined) patch.job = r.job;
    if (r.area !== undefined) patch.area = r.area;
    if (r.when !== undefined) patch.when = r.when;
    if (r.experts !== undefined) patch.experts = r.experts;
    push(id, r.msgs, patch);
    if (r.booking) {
      addBooking(r.booking);
      showToast('Booked · added to Activity');
    }
    if (r.run) later(() => runProgress(id), 500);
  }, [addBooking, later, push, runProgress, showToast]);

  const send = useCallback((raw: string) => {
    const text = raw.trim();
    const id = activeRef.current;
    if (!text || !id || typingRef.current) return;
    const c = chatsRef.current.find((x) => x.id === id);
    if (!c) return;
    push(id, [{ kind: 'user', text }], { title: c.msgs.length ? c.title : clip(text), chips: [], time: 'Now' });
    typingRef.current = true;
    setTyping(true);
    later(() => answer(id, text), 1000);
  }, [answer, later, push]);

  const startChat = useCallback((ctx: AgentContext, product?: string) => {
    const c: Chat = { id: uid('c'), ctx, product, title: 'New conversation', time: 'Now', msgs: [], chips: [] };
    setChats((all) => [c, ...all.filter((x) => x.msgs.length)]);
    activeRef.current = c.id;
    setActiveId(c.id);
    chatsRef.current = [c, ...chatsRef.current];
    return c.id;
  }, []);

  const openAgent = useCallback((ctx: AgentContext, text?: string, product?: string) => {
    startChat(ctx, product);
    typingRef.current = false;
    setTyping(false);
    router.push('/agent');
    if (text) later(() => send(text), 400);
  }, [later, send, startChat]);

  const newChat = useCallback(() => {
    const cur = chatsRef.current.find((x) => x.id === activeRef.current);
    startChat(cur && cur.ctx !== 'product' ? cur.ctx : 'home');
  }, [startChat]);

  const pickOffer = useCallback((chatId: string, pro: string) => {
    push(chatId, [{ kind: 'summary', id: uid('s'), pro }], { chips: [] });
  }, [push]);

  const confirm = useCallback((chatId: string, summaryId: string) => {
    const c = chatsRef.current.find((x) => x.id === chatId);
    const m = c?.msgs.find((x) => x.kind === 'summary' && x.id === summaryId);
    if (!c || !m || m.kind !== 'summary') return;
    const p = PRO[m.pro];
    const j = jobInfo(c);
    const when = c.when ?? 'Monday, 08:00';
    update(chatId, (x) => ({
      ...x,
      booked: true,
      flow: null,
      chips: [`Chat with ${p.name}`, 'Make it a monthly contract', 'Add related supplies'],
      msgs: [
        ...x.msgs.map((y) => (y.kind === 'summary' && y.id === summaryId ? { ...y, done: true } : y)),
        { kind: 'bot', text: `Booked with ${p.name}. They log the start and end of the job in the app, and you only pay after it is done.` },
      ],
    }));
    addBooking({ day: DAYS[when.split(',')[0]] ?? '14', title: c.job ?? 'Professional cleaning', company: p.name, time: when.replace(', ', ' · '), price: money(round2(p.rate * j.factor * j.area)) });
    setPoints((n) => n + 50);
    showToast('Booking confirmed · +50 loyalty points');
  }, [addBooking, showToast, update]);

  const changeSlot = useCallback((chatId: string) => {
    push(chatId, [{ kind: 'bot', text: 'No problem. Which time works better?' }], { chips: TIMES, flow: 'askTime' });
  }, [push]);

  const dispatch = useCallback((chatId: string, id: string) => {
    const c = chatsRef.current.find((x) => x.id === chatId);
    const m = c?.msgs.find((x) => x.kind === 'dispatch' && x.id === id);
    if (!m || m.kind !== 'dispatch') return;
    update(chatId, (x) => ({
      ...x,
      chips: ['What should I do meanwhile?', 'Share photos with the team', 'Call the team lead'],
      msgs: [
        ...x.msgs.map((y) => (y.kind === 'dispatch' && y.id === id ? { ...y, dispatched: true } : y)),
        { kind: 'bot', text: 'Team dispatched. AquaStop Rapid is on the way, and you can follow them live here or in Activity.' },
      ],
    }));
    addBooking({ day: '09', title: m.title, company: 'AquaStop Rapid', time: 'Now · ETA 14 min', status: 'Dispatched', price: 'from €180', sos: true }, true);
    showToast('Emergency team dispatched');
  }, [addBooking, showToast, update]);

  const closeAgent = useCallback(() => {
    const c = chatsRef.current.find((x) => x.id === activeRef.current);
    const rel = c ? relatedFor(c) : null;
    if (c && rel) update(c.id, (x) => ({ ...x, relatedShown: true }));
    if (router.canGoBack()) router.back();
    else router.replace('/home');
    if (rel) {
      setRelated(rel);
      later(() => router.push('/related'), 350);
    }
  }, [later, update]);

  const addToCart = useCallback((id: string, n = 1) => {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + n }));
    showToast(`${PMAP[id].name.split(' ').slice(0, 2).join(' ')} added to cart`);
  }, [showToast]);

  const setQty = useCallback((id: string, delta: number) => {
    setCart((c) => {
      const q = Math.max(0, (c[id] ?? 0) + delta);
      const next = { ...c, [id]: q };
      if (!q) delete next[id];
      return next;
    });
  }, []);

  const checkout = useCallback(() => {
    setCart({});
    setPoints((n) => n + 30);
    showToast('Order placed · +30 loyalty points');
  }, [showToast]);

  const value = useMemo<Store>(() => {
    const ids = Object.keys(cart);
    return {
      signedIn,
      signIn: () => { setSignedIn(true); showToast('Signed in as Marco · demo account'); },
      signOut: () => setSignedIn(false),
      points,
      cart,
      cartCount: ids.reduce((t, k) => t + cart[k], 0),
      cartTotal: round2(ids.reduce((t, k) => t + PMAP[k].price * cart[k], 0)),
      addToCart,
      setQty,
      checkout,
      favs,
      toggleFav: (id) => setFavs((f) => ({ ...f, [id]: !f[id] })),
      cmode,
      setCmode,
      bookings,
      rated,
      rate: (id, company) => { setRated((r) => ({ ...r, [id]: true })); showToast(`Thanks, 5 stars sent to ${company}`); },
      chats,
      active: chats.find((c) => c.id === activeId),
      typing,
      openAgent,
      newChat,
      setActive: (id) => { activeRef.current = id; setActiveId(id); },
      send,
      pickOffer,
      confirm,
      changeSlot,
      dispatch,
      closeAgent,
      related,
      toast,
      showToast,
    };
  }, [activeId, addToCart, bookings, cart, changeSlot, chats, checkout, closeAgent, cmode, confirm, dispatch, favs, newChat, openAgent, pickOffer, points, rated, related, send, setQty, showToast, signedIn, toast, typing]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
