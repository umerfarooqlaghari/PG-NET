/* eslint-disable */
// State, business rules and view models for the PG NET prototype. Screens read view models from renderVals().
import { I, CUR, TINT, CATS, CMAP, PROS, PMAP_PRO, REVIEWS, AREAS, AMAP, EXPERTS, EMAP, ART, PRODUCTS, PMAP, SHOP_CATS, SOS_TYPES, SOS_TIPS, DAYS, SLOTS, FULL, AG_CTX, STATUS, OB } from './data';


/* =====================  SEED STATE  ===================== */
function seedBookings() {
  return [
    { id: 'BK-24817', kind: 'service', title: 'Window cleaning', pro: 'lf', proName: 'Lucido Facility', day: '09', mon: 'Dec', when: 'Today', time: '15:30', addr: 'a1', status: 'onway', eta: 22, size: 60, unit: 'm²', price: { sub: 126, extras: 0, fee: 6.3, disc: 0, vat: 29.11, total: 161.41 }, pay: 'Visa ending 4417', created: 'Mon 7 Dec' },
    { id: 'BK-24790', kind: 'service', title: 'Office sanitization', pro: 'vp', proName: 'Verde Pulizie', day: '12', mon: 'Dec', when: 'Fri 12 Dec', time: '07:30', addr: 'a1', status: 'confirmed', size: 150, unit: 'm²', price: { sub: 105, extras: 0, fee: 5.25, disc: 0, vat: 24.26, total: 134.51 }, pay: 'Visa ending 4417', created: 'Sun 6 Dec' },
    { id: 'CN-10422', kind: 'consult', title: 'Video call · Architect', pro: 'gb', proName: 'Arch. Giulia Bianchi', day: '13', mon: 'Dec', when: 'Sat 13 Dec', time: '10:00', status: 'confirmed', mode: 'Video call', dur: 30, reason: 'Building permit for a mezzanine', price: { sub: 60, extras: 0, fee: 0, disc: 0, vat: 13.2, total: 73.2 }, pay: 'Visa ending 4417', created: 'Tue 8 Dec' },
    { id: 'BK-24511', kind: 'service', title: 'Deep clean · office', pro: 'bs', proName: 'Brillo Service', day: '28', mon: 'Nov', when: 'Fri 28 Nov', time: '08:00', addr: 'a1', status: 'completed', rated: 5, size: 420, unit: 'm²', price: { sub: 226.8, extras: 0, fee: 11.34, disc: 0, vat: 52.39, total: 290.53 }, pay: 'Visa ending 4417', created: 'Mon 24 Nov' },
    { id: 'BK-24302', kind: 'service', title: 'Carpet cleaning', pro: 'ct', proName: 'CleanTech Pro', day: '14', mon: 'Nov', when: 'Fri 14 Nov', time: '09:30', addr: 'a1', status: 'completed', size: 180, unit: 'm²', price: { sub: 109.8, extras: 15, fee: 6.24, disc: 0, vat: 28.83, total: 159.87 }, pay: 'Satispay', created: 'Tue 11 Nov' },
    { id: 'BK-24120', kind: 'service', title: 'Home move · estimate', pro: 'tr', proName: 'Trasloco Rapido', day: '02', mon: 'Nov', when: 'Sun 2 Nov', time: '09:00', addr: 'a2', status: 'cancelled', size: 30, unit: 'm³', price: { sub: 1140, extras: 0, fee: 57, disc: 0, vat: 263.34, total: 1460.34 }, pay: 'Visa ending 4417', created: 'Thu 30 Oct', refund: 'Refunded in full' },
  ];
}
function seedOrders() {
  return [{ id: 'OR-77314', date: 'Tue 2 Dec', seller: 'GreenLine Pro', items: [['verde', 2, 24.9], ['cloth', 1, 39]], delivery: 0, total: 88.8, status: 'delivered', eta: 'Delivered Thu 4 Dec', addr: 'a1' }];
}
function seedNotifs() {
  return [
    { id: 'n1', icon: 'truck', title: 'Lucido Facility is on the way', body: 'Arriving at Via Roma 12 in about 22 minutes.', time: 'Now', unread: true, go: ['booking', 'BK-24817'] },
    { id: 'n2', icon: 'calendar', title: 'Consultation confirmed', body: 'Arch. Giulia Bianchi, Sat 13 Dec at 10:00 by video call.', time: '1 h', unread: true, go: ['booking', 'CN-10422'] },
    { id: 'n3', icon: 'gift', title: 'Promo of the week', body: 'Free sanitization up to 50 m² with any deep clean.', time: 'Mon', unread: false, go: ['category', 'cleaning'] },
    { id: 'n4', icon: 'star', title: 'How was CleanTech Pro?', body: 'Rate your carpet cleaning from 14 Nov.', time: 'Nov 15', unread: false, go: ['booking', 'BK-24302'] },
  ];
}
function seedChats() {
  return [
    { id: 'h1', ctx: 'home', title: 'Window cleaning, Via Roma 12', time: 'Yesterday', chips: [], msgs: [{ role: 'user', text: 'Windows cleaned this week, 3rd floor office' }, { role: 'bot', text: 'Booked Lucido Facility for today at 15:30 after your OK. They bring a platform for the outside panes.' }] },
    { id: 'h2', ctx: 'consult', title: 'Energy certificate', time: 'Tue', chips: [], experts: ['lf'], msgs: [{ role: 'user', text: 'Energy certificate before renting out my flat' }, { role: 'bot', text: 'Eng. Luca Ferri can issue it after a 40-minute visit, and you may qualify for an efficiency grant.' }, { type: 'experts', ids: ['lf', 'ag'] }] },
  ];
}
function initState() {
  return {
    sheet: null, sp: {}, toast: null, dialog: null,
    ob: 0, auth: { mode: 'login', email: '', pass: '', name: '', err: {}, type: 'Business', terms: false, show: false },
    cur: 'EUR', lang: 'English',
    addresses: [
      { id: 'a1', label: 'Office', line: 'Via Roma 12, 20121 Milan', note: '3rd floor, ask at reception', icon: 'building' },
      { id: 'a2', label: 'Home', line: 'Viale Abruzzi 48, 20131 Milan', note: '', icon: 'house' },
      { id: 'a3', label: 'Site · Bovisa', line: 'Via Bovisasca 102, 20157 Milan', note: 'Gate B, crane access from the north side', icon: 'helmet' },
    ],
    addrId: 'a1',
    payments: [
      { id: 'p1', label: 'Visa ending 4417', sub: 'Expires 08/28', icon: 'card' },
      { id: 'p2', label: 'Satispay', sub: 'Pay from your phone', icon: 'phone' },
      { id: 'p3', label: 'Company invoice · 30 days', sub: 'Rossi Studio Srl · approved', icon: 'invoice' },
    ],
    cart: {}, cartSeller: {}, favs: { verde: true }, favPros: { bs: true }, points: 1240,
    bookings: seedBookings(), orders: seedOrders(), notifs: seedNotifs(), quotes: [],
    recent: ['Office deep clean', 'Cement', 'Architect'], q: '',
    list: { cat: 'cleaning', sub: 'All', f: { rating: 0, insured: false, today: false, km: 0 }, sort: 'match' }, draftF: null, loading: false,
    proTab: 'about',
    wz: null,
    shop: { cat: 'All', q: '', sort: 'popular', f: { stock: false, rating: 0, free: false } }, draftSF: null,
    pd: { seller: 0, qty: 1, img: 0 },
    co: null, rfq: null,
    cmode: 'Video call', ex: { area: 'All', f: { online: false, lang: 'Any', maxFee: 0 }, sort: 'rating' }, draftEF: null,
    cb: null, sos: null, hold: 0, call: null,
    chats: seedChats(), active: null, msg: '', typing: false, listening: false, fb: {},
    pchat: { bs: [{ me: false, text: 'Hi Marco, we are confirmed for Friday. Anything we should know about access?', time: '09:12' }] }, pmsg: '',
    rateS: null, cancelS: null, resched: null, partner: { name: '', vat: '', cat: 'Cleaning', sent: false },
    tick: 0,
  };
}

/* =====================  COMPONENT  ===================== */

export class Store {
  state = initState();
  cur = { n: 'splash', p: {} };
  nav = { push: () => {}, replace: () => {}, back: () => {}, reset: () => {} };
  listeners = new Set();
  timers = [];
  iv = null;
  holdIv = null;
  dx = null;
  version = 0;

  subscribe = (fn) => { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; };
  getVersion = () => this.version;
  setState(u, cb) {
    const patch = { ...(typeof u === 'function' ? u(this.state) : u) };
    if (patch.stack) { const st = patch.stack; delete patch.stack; this.nav.reset(st); }
    this.state = { ...this.state, ...patch };
    this.version++;
    this.listeners.forEach((f) => f());
    if (cb) cb();
  }
  setRoute(n, p) { if (this.cur.n !== n || JSON.stringify(this.cur.p) !== JSON.stringify(p)) { this.cur = { n, p }; this.version++; this.listeners.forEach((f) => f()); } }
  start() { if (!this.iv) this.iv = setInterval(() => this.onTick(), 1000); }

  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }

  /* ---------- navigation ---------- */
  top() { return this.cur; }
  go(n, p) { this.setState({ sheet: null }); this.nav.push(n, p || {}); }
  replace(n, p) { this.setState({ sheet: null }); this.nav.replace(n, p || {}); }
  back() { this.setState({ sheet: null }); this.nav.back(); }
  tab(n) { this.setState({ sheet: null }); this.nav.reset(n === 'home' ? [{ n: 'home', p: {} }] : [{ n: 'home', p: {} }, { n, p: {} }]); }
  sheet(name, sp) { this.setState({ sheet: name, sp: sp || {} }); }
  closeSheet() { this.setState({ sheet: null }); }
  toast(text, undo) {
    const id = Date.now();
    this.setState({ toast: { id, text, undo } });
    this.later(() => { if (this.state.toast && this.state.toast.id === id) this.setState({ toast: null }); }, 3200);
  }
  dialog(d) { this.setState({ dialog: d }); }
  notify(icon, title, body, go) { this.setState((s) => ({ notifs: [{ id: 'n' + Date.now(), icon, title, body, time: 'Now', unread: true, go }, ...s.notifs] })); }

  fm(n) {
    const c = CUR[this.state.cur];
    const v = Math.round(n * c.rate * 100) / 100;
    return c.sym + v.toLocaleString('en-GB', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }
  addr(id) { return this.state.addresses.find((a) => a.id === id) || this.state.addresses[0]; }
  booking(id) { return this.state.bookings.find((b) => b.id === id); }
  updBooking(id, patch) { this.setState((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...(typeof patch === 'function' ? patch(b) : patch) } : b)) })); }

  /* ---------- live clock: tracking, SOS matching, calls ---------- */
  onTick() {
    const s = this.state; const t = this.top();
    const watching = t.n === 'track' || t.n === 'booking' || t.n === 'call' || t.n === 'sosmatch';
    if (!watching) return;
    const patch = { tick: s.tick + 1 };
    const b = (t.n === 'track' || t.n === 'booking') && s.bookings.find((x) => x.id === t.p.id);
    if (b) {
      // demo clock: one second = one minute of travel
      if (b.status === 'onway') {
        const eta = Math.max(0, (b.eta || 0) - 1);
        patch.bookings = s.bookings.map((x) => (x.id === b.id ? { ...x, eta, status: eta === 0 ? 'arrived' : 'onway' } : x));
        if (eta === 0) this.later(() => { this.notify('pin', b.proName + ' has arrived', 'Share check-in code ' + this.code(b) + ' with the team to start the job.', ['booking', b.id]); this.toast(b.proName + ' has arrived'); }, 50);
      }
      if (b.status === 'inprogress') {
        const left = Math.max(0, (b.work || 0) - 1);
        patch.bookings = s.bookings.map((x) => (x.id === b.id ? { ...x, work: left, status: left === 0 ? 'completed' : 'inprogress' } : x));
        if (left === 0) this.later(() => this.finishJob(b.id), 50);
      }
    }
    if (s.call && t.n === 'call') patch.call = { ...s.call, secs: s.call.secs + 1 };
    this.setState(patch);
  }
  code(b) { return String(1000 + (b.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) * 7) % 9000); }
  startJob(id) { this.updBooking(id, { status: 'inprogress', work: 12, started: 'Started ' + new Date().toTimeString().slice(0, 5) }); this.toast('Check-in confirmed · job started'); }
  finishJob(id) {
    const b = this.booking(id);
    this.updBooking(id, { status: 'completed', when: 'Today' });
    this.setState((s) => ({ points: s.points + Math.round(b.price.total / 10) }));
    this.notify('check', b.title + ' completed', 'Charged ' + this.fm(b.price.total) + ' to ' + b.pay + '. Before and after photos are in the booking.', ['booking', id]);
    this.toast('Job completed · payment released');
    this.later(() => this.openRate(id), 900);
  }

  /* ---------- auth ---------- */
  submitAuth(demo) {
    const a = this.state.auth;
    if (!demo) {
      const err = {};
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a.email)) err.email = 'Enter a valid email, like name@company.com';
      if (a.pass.length < 8) err.pass = 'Use at least 8 characters';
      if (a.mode === 'signup' && a.name.trim().length < 2) err.name = 'Enter your full name';
      if (a.mode === 'signup' && !a.terms) err.terms = 'Accept the terms to continue';
      if (Object.keys(err).length) { this.setState({ auth: { ...a, err } }); return; }
    }
    this.setState({ stack: [{ n: 'home', p: {} }], auth: { ...a, err: {} } });
    this.toast(demo ? 'Signed in to the demo account' : a.mode === 'signup' ? 'Account created · welcome to PG NET' : 'Welcome back, Marco');
  }

  /* ---------- search ---------- */
  searchResults(q) {
    const t = q.trim().toLowerCase();
    if (!t) return null;
    const m = (x) => x.toLowerCase().includes(t);
    return {
      cats: CATS.filter((c) => m(c.label) || c.subs.some(m)).slice(0, 3),
      pros: PROS.filter((p) => m(p.name) || m(p.sub) || m(CMAP[p.cat].label)).slice(0, 4),
      prods: PRODUCTS.filter((p) => m(p.name) || m(p.cat)).slice(0, 3),
      exps: EXPERTS.filter((e) => m(e.name) || m(e.role) || e.areas.some((a) => m(AMAP[a].label))).slice(0, 3),
    };
  }
  remember(q) { const t = q.trim(); if (!t) return; this.setState((s) => ({ recent: [t, ...s.recent.filter((x) => x !== t)].slice(0, 6) })); }

  /* ---------- services ---------- */
  openCategory(cat, sub) {
    if (cat === 'emergency') { this.openSos(); return; }
    this.setState({ list: { cat, sub: sub || 'All', f: { rating: 0, insured: false, today: false, km: 0 }, sort: 'match' }, loading: true });
    this.go('list');
    this.later(() => this.setState({ loading: false }), 650);
  }
  listPros() {
    const L = this.state.list;
    let xs = PROS.filter((p) => p.cat === L.cat && (L.sub === 'All' || p.sub === L.sub));
    if (L.f.rating) xs = xs.filter((p) => p.rating >= L.f.rating);
    if (L.f.insured) xs = xs.filter((p) => p.badges.some((b) => b.indexOf('Insured') === 0));
    if (L.f.today) xs = xs.filter((p) => p.today);
    if (L.f.km) xs = xs.filter((p) => p.km <= L.f.km);
    const by = { match: (a, b) => (b.rating * 10 - b.km) - (a.rating * 10 - a.km), rating: (a, b) => b.rating - a.rating, price: (a, b) => a.price - b.price, distance: (a, b) => a.km - b.km, reply: (a, b) => a.resp - b.resp };
    return xs.sort(by[L.sort]);
  }
  openPro(id) { this.setState({ proTab: 'about' }); this.go('pro', { id }); }

  /* ---------- booking wizard ---------- */
  startBooking(proId, pre) {
    const p = PMAP_PRO[proId]; const c = CMAP[p.cat];
    const size = p.unit === 'hour' ? 4 : (pre && pre.size) || c.size;
    this.setState({ wz: { pro: proId, step: (pre && pre.step) || 1, size, extras: {}, notes: '', photos: 0, addrId: this.state.addrId, date: (pre && pre.date) || null, slot: (pre && pre.slot) || null, freq: 'Once', promo: '', promoOk: false, promoErr: '', payId: 'p1', err: '', title: (pre && pre.title) || (p.sub + ' ' + c.label.toLowerCase()).replace('All ', ''), fromAgent: !!(pre && pre.fromAgent) } });
    this.go('wizard');
  }
  wzPrice(w) {
    const p = PMAP_PRO[w.pro]; const c = CMAP[p.cat];
    const sub = Math.round(p.price * w.size * 100) / 100;
    const extras = c.extras.filter((e) => w.extras[e[0]]).reduce((t, e) => t + e[1], 0);
    const fee = Math.round((sub + extras) * 0.05 * 100) / 100;
    const disc = w.promoOk ? Math.round((sub + extras) * 0.1 * 100) / 100 : 0;
    const vat = Math.round((sub + extras + fee - disc) * 0.22 * 100) / 100;
    return { sub, extras, fee, disc, vat, total: Math.round((sub + extras + fee - disc + vat) * 100) / 100 };
  }
  wzSet(patch) { this.setState((s) => ({ wz: { ...s.wz, ...patch, err: '' } })); }
  wzNext() {
    const w = this.state.wz;
    if (w.step === 1 && !(w.size > 0)) return this.wzSet({ err: 'Add the size of the job' });
    if (w.step === 3 && (!w.date || !w.slot)) return this.setState({ wz: { ...w, err: 'Pick a date and a time to continue' } });
    if (w.step < 4) return this.wzSet({ step: w.step + 1 });
    this.confirmBooking();
  }
  wzBack() { const w = this.state.wz; if (w.step > 1 && !w.fromAgent) this.wzSet({ step: w.step - 1 }); else this.back(); }
  applyPromo() {
    const w = this.state.wz; const ok = w.promo.trim().toUpperCase() === 'PGNET10';
    this.setState({ wz: { ...w, promoOk: ok, promoErr: ok ? '' : 'This code is not valid. Try PGNET10.' } });
    if (ok) this.toast('PGNET10 applied · 10% off');
  }
  confirmBooking() {
    const w = this.state.wz; const p = PMAP_PRO[w.pro]; const price = this.wzPrice(w);
    const id = 'BK-' + (24900 + this.state.bookings.length);
    const day = DAYS.find((d) => d[1] === w.date) || DAYS[1];
    const pay = this.state.payments.find((x) => x.id === w.payId);
    const b = { id, kind: 'service', title: w.title, pro: p.id, proName: p.name, day: day[1], mon: 'Dec', when: day[0] + ' ' + day[1] + ' Dec', time: w.slot, addr: w.addrId, status: 'requested', size: w.size, unit: p.unit, price, pay: pay.label, created: 'Today', freq: w.freq, notes: w.notes, photos: w.photos };
    this.setState((s) => ({ bookings: [b, ...s.bookings] }));
    this.replace('success', { kind: 'booking', id });
    this.later(() => {
      this.updBooking(id, { status: 'confirmed' });
      this.notify('check', p.name + ' confirmed your booking', b.when + ' at ' + b.time + '. You will be charged after the job.', ['booking', id]);
      this.toast(p.name + ' confirmed your booking');
    }, 3500);
  }

  /* ---------- booking management ---------- */
  openRate(id) { this.setState({ rateS: { id, stars: 0, tags: {}, comment: '', tip: 0 }, sheet: 'rate' }); }
  submitRate() {
    const r = this.state.rateS;
    if (!r.stars) return;
    this.updBooking(r.id, { rated: r.stars, tip: r.tip });
    this.setState((s) => ({ sheet: null, points: s.points + 20 }));
    this.toast('Thanks for rating · +20 points' + (r.tip ? ' · tip sent' : ''));
  }
  openCancel(id) { this.setState({ cancelS: { id, reason: '' }, sheet: 'cancel' }); }
  cancelFee(b) { return b.status === 'requested' || (b.when !== 'Today' && b.status !== 'onway') ? 0 : 25; }
  confirmCancel() {
    const c = this.state.cancelS; const b = this.booking(c.id);
    if (!c.reason) return;
    const fee = this.cancelFee(b);
    this.updBooking(c.id, { status: 'cancelled', refund: fee ? 'Refunded ' + this.fm(b.price.total - fee) + ' · ' + this.fm(fee) + ' late fee' : 'Refunded in full' });
    this.setState({ sheet: null });
    this.toast(fee ? 'Booking cancelled · ' + this.fm(fee) + ' late fee' : 'Booking cancelled · full refund');
  }
  openResched(id) { const b = this.booking(id); this.setState({ resched: { id, date: b.day, slot: b.time }, sheet: 'resched' }); }
  confirmResched() {
    const r = this.state.resched; const d = DAYS.find((x) => x[1] === r.date);
    if (!d || !r.slot) return;
    this.updBooking(r.id, { day: d[1], when: d[0] + ' ' + d[1] + ' Dec', time: r.slot, status: 'requested' });
    this.setState({ sheet: null });
    this.toast('Reschedule sent · waiting for confirmation');
    this.later(() => { this.updBooking(r.id, { status: 'confirmed' }); this.toast('New time confirmed'); }, 3000);
  }

  /* ---------- shop ---------- */
  shopItems() {
    const S = this.state.shop; const q = S.q.trim().toLowerCase();
    let xs = PRODUCTS.filter((p) => (S.cat === 'All' || p.cat === S.cat) && (!q || (p.name + ' ' + p.cat).toLowerCase().includes(q)));
    if (S.f.stock) xs = xs.filter((p) => p.stock > 0);
    if (S.f.rating) xs = xs.filter((p) => p.rating >= S.f.rating);
    if (S.f.free) xs = xs.filter((p) => p.sellers[0][2] === 0);
    const by = { popular: (a, b) => b.reviews - a.reviews, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating };
    return xs.sort(by[S.sort]);
  }
  unitPrice(p, seller, qty) {
    let price = p.sellers[seller][3];
    if (p.tiers && seller === 0) p.tiers.forEach((t) => { if (qty >= t[0]) price = t[1]; });
    return price;
  }
  addToCart(id, qty, seller) {
    const p = PMAP[id];
    if (p.stock === 0) { this.toast('Out of stock · we will notify you'); return; }
    this.setState((s) => ({ cart: { ...s.cart, [id]: (s.cart[id] || 0) + (qty || 1) }, cartSeller: { ...s.cartSeller, [id]: seller || 0 } }));
    this.toast((qty || 1) + ' × ' + p.name.split(' ').slice(0, 3).join(' ') + ' added');
  }
  setQty(id, d) {
    const prev = this.state.cart[id] || 0; const q = Math.max(0, prev + d);
    this.setState((s) => { const cart = { ...s.cart, [id]: q }; if (!q) delete cart[id]; return { cart }; });
    if (!q) this.toast('Removed from cart', () => this.setState((s) => ({ cart: { ...s.cart, [id]: prev } })));
  }
  cartLines() {
    const s = this.state;
    return Object.keys(s.cart).map((id) => { const p = PMAP[id]; const si = s.cartSeller[id] || 0; const qty = s.cart[id]; const price = this.unitPrice(p, si, qty); return { p, id, qty, seller: p.sellers[si], price, line: Math.round(price * qty * 100) / 100 }; });
  }
  cartTotals(extra) {
    const lines = this.cartLines();
    const sub = lines.reduce((t, l) => t + l.line, 0);
    const sellers = {}; lines.forEach((l) => { sellers[l.seller[0]] = Math.max(sellers[l.seller[0]] || 0, l.seller[2]); });
    const delivery = Object.values(sellers).reduce((t, x) => t + x, 0) + (extra || 0);
    const total = Math.round((sub + delivery) * 100) / 100;
    return { sub: Math.round(sub * 100) / 100, delivery, vat: Math.round(total / 1.22 * 0.22 * 100) / 100, total, count: lines.reduce((t, l) => t + l.qty, 0), sellers: Object.keys(sellers).length, site: lines.some((l) => l.p.cat === 'Construction') };
  }
  startCheckout() {
    const t = this.cartTotals();
    this.setState({ co: { addrId: t.site ? 'a3' : this.state.addrId, window: t.site ? '07:00–09:00' : 'Standard', unload: t.site ? 'crane' : 'none', contact: 'Marco Rossi · site phone', access: '', payId: 'p1', invoice: false, vat: '', sdi: '', err: '' } });
    this.go('checkout');
  }
  placeOrder() {
    const co = this.state.co;
    if (co.invoice && !/^IT?\d{11}$/i.test(co.vat.replace(/\s/g, ''))) { this.setState({ co: { ...co, err: 'Enter an 11-digit VAT number, e.g. IT12345678901' } }); return; }
    const lines = this.cartLines(); const unload = co.unload === 'crane' ? 35 : co.unload === 'tail' ? 15 : 0;
    const t = this.cartTotals(unload);
    const id = 'OR-' + (77400 + this.state.orders.length);
    const o = { id, date: 'Today', seller: lines.map((l) => l.seller[0]).filter((v, i, a) => a.indexOf(v) === i).join(', '), items: lines.map((l) => [l.id, l.qty, l.price]), delivery: t.delivery, total: t.total, status: 'confirmed', eta: lines[0].seller[1], addr: co.addrId, window: co.window, unload: co.unload, pay: this.state.payments.find((x) => x.id === co.payId).label, invoice: co.invoice };
    this.setState((s) => ({ orders: [o, ...s.orders], cart: {}, cartSeller: {}, points: s.points + Math.round(t.total / 10) }));
    this.replace('success', { kind: 'order', id });
    this.later(() => { this.setState((s) => ({ orders: s.orders.map((x) => (x.id === id ? { ...x, status: 'dispatched' } : x)) })); this.notify('truck', 'Order ' + id + ' dispatched', 'Delivery ' + o.eta + '.', ['order', id]); }, 6000);
  }
  startRfq(pid) {
    const p = PMAP[pid || 'cement'];
    this.setState({ rfq: { pid: p.id, qty: p.cat === 'Construction' ? 400 : 50, addrId: 'a3', date: '15', target: '', notes: '', err: '' } });
    this.go('rfq');
  }
  submitRfq() {
    const r = this.state.rfq; const p = PMAP[r.pid];
    if (!(r.qty > 0)) { this.setState({ rfq: { ...r, err: 'Enter a quantity' } }); return; }
    const id = 'RQ-' + (5100 + this.state.quotes.length);
    const base = p.tiers ? p.tiers[p.tiers.length - 1][1] : p.price * 0.9;
    const q = { id, pid: p.id, qty: r.qty, addrId: r.addrId, date: r.date, status: 'waiting', offers: [], valid: 'Prices held for 7 days' };
    this.setState((s) => ({ quotes: [q, ...s.quotes] }));
    this.replace('quote', { id });
    this.later(() => {
      const offers = [['BuildPro Milano', base * 0.96, 'Mon 15 Dec · crane included', 4.8], ['EdilMarket', base * 0.99, 'Tue 16 Dec', 4.6], ['Cantiere Facile', base * 1.03, 'Thu 18 Dec', 4.4]].map((o) => ({ seller: o[0], unit: Math.round(o[1] * 100) / 100, eta: o[2], rating: o[3] }));
      this.setState((s) => ({ quotes: s.quotes.map((x) => (x.id === id ? { ...x, status: 'ready', offers } : x)) }));
      this.notify('doc', '3 quotes ready for ' + p.name, 'Best ' + this.fm(offers[0].unit) + ' ' + p.unitNote + ', delivered on site.', ['quote', id]);
      this.toast('3 quotes received');
    }, 4500);
  }
  acceptQuote(id, k) {
    const q = this.state.quotes.find((x) => x.id === id); const o = q.offers[k]; const p = PMAP[q.pid];
    const total = Math.round(o.unit * q.qty * 100) / 100;
    const oid = 'OR-' + (77400 + this.state.orders.length);
    this.setState((s) => ({ quotes: s.quotes.map((x) => (x.id === id ? { ...x, status: 'accepted', acceptedK: k } : x)), orders: [{ id: oid, date: 'Today', seller: o.seller, items: [[p.id, q.qty, o.unit]], delivery: 0, total, status: 'confirmed', eta: o.eta, addr: q.addrId, window: '07:00–09:00', unload: 'crane', pay: 'Company invoice · 30 days', invoice: true }, ...s.orders] }));
    this.replace('success', { kind: 'order', id: oid });
  }

  /* ---------- consulting ---------- */
  expertsList() {
    const X = this.state.ex; const mode = this.state.cmode;
    let xs = EXPERTS.filter((e) => X.area === 'All' || e.areas.includes(X.area));
    if (X.f.lang !== 'Any') xs = xs.filter((e) => e.langs.includes(X.f.lang));
    if (X.f.maxFee) xs = xs.filter((e) => e.fees[mode] <= X.f.maxFee);
    const by = { rating: (a, b) => b.rating - a.rating, price: (a, b) => a.fees[mode] - b.fees[mode], exp: (a, b) => b.exp - a.exp };
    return xs.sort(by[X.sort]);
  }
  openArea(area) { this.setState((s) => ({ ex: { ...s.ex, area } })); this.go('experts'); }
  startConsult(eid, pre) {
    const e = EMAP[eid];
    this.setState({ cb: { eid, step: 1, mode: this.state.cmode, dur: 30, reason: (pre && pre.reason) || AMAP[e.areas[0]].label, date: null, slot: null, question: '', docs: 0, consent: false, payId: 'p1', err: '' } });
    this.go('cbook');
  }
  cbFee(cb) { const e = EMAP[cb.eid]; const f = e.fees[cb.mode] * (cb.dur / 30); return { sub: f, vat: Math.round(f * 0.22 * 100) / 100, total: Math.round(f * 1.22 * 100) / 100 }; }
  cbSet(patch) { this.setState((s) => ({ cb: { ...s.cb, ...patch, err: '' } })); }
  cbNext() {
    const cb = this.state.cb;
    if (cb.step === 2 && (!cb.date || !cb.slot)) return this.setState({ cb: { ...cb, err: 'Pick a date and a time' } });
    if (cb.step === 3 && !cb.consent) return this.setState({ cb: { ...cb, err: 'Please accept the privacy consent to share your documents' } });
    if (cb.step < 3) return this.cbSet({ step: cb.step + 1 });
    const e = EMAP[cb.eid]; const d = DAYS.find((x) => x[1] === cb.date); const fee = this.cbFee(cb);
    const id = 'CN-' + (10500 + this.state.bookings.length);
    const b = { id, kind: 'consult', title: cb.mode + ' · ' + e.role, pro: e.id, proName: e.name, day: d[1], mon: 'Dec', when: d[0] + ' ' + d[1] + ' Dec', time: cb.slot, status: 'confirmed', mode: cb.mode, dur: cb.dur, reason: cb.reason, question: cb.question, docs: cb.docs, price: { sub: fee.sub, extras: 0, fee: 0, disc: 0, vat: fee.vat, total: fee.total }, pay: this.state.payments.find((x) => x.id === cb.payId).label, created: 'Today' };
    this.setState((s) => ({ bookings: [b, ...s.bookings] }));
    this.replace('success', { kind: 'consult', id });
    this.notify('calendar', 'Consultation booked', e.name + ', ' + b.when + ' at ' + b.time + '.', ['booking', id]);
  }
  joinCall(id) { this.setState({ call: { id, secs: 0, mic: true, cam: true } }); this.go('call', { id }); }
  endCall() {
    const c = this.state.call; const b = this.booking(c.id);
    this.updBooking(c.id, { status: 'completed', when: 'Today', notes: 'Summary and next steps shared by ' + b.proName + '.' });
    this.setState({ call: null });
    this.replace('booking', { id: c.id });
    this.toast('Session ended · ' + this.fm(b.price.total) + ' charged');
    this.later(() => this.openRate(c.id), 700);
  }

  /* ---------- SOS ---------- */
  openSos(type) { this.setState({ sos: { type: type || null, desc: '', photos: 0, injured: false, addrId: this.state.addrId, err: '' }, hold: 0 }); this.go('sos'); }
  holdStart() {
    const s = this.state.sos;
    if (!s.type) { this.setState({ sos: { ...s, err: 'Choose what happened first' } }); return; }
    clearInterval(this.holdIv);
    this.holdIv = setInterval(() => {
      const h = this.state.hold + 10;
      if (h >= 100) { clearInterval(this.holdIv); this.setState({ hold: 0 }); this.dispatchSos(); } else this.setState({ hold: h });
    }, 120);
  }
  holdEnd() { clearInterval(this.holdIv); if (this.state.hold < 100) this.setState({ hold: 0 }); }
  dispatchSos() {
    const s = this.state.sos; const t = SOS_TYPES.find((x) => x.id === s.type);
    const id = 'SOS-' + (3300 + this.state.bookings.length);
    const b = { id, kind: 'sos', sosType: t.id, title: t.label, pro: null, proName: t.team, day: '09', mon: 'Dec', when: 'Today', time: 'Now', addr: s.addrId, status: 'matching', eta: 14, unit: 'job', size: 1, price: { sub: t.fee, extras: 0, fee: 0, disc: 0, vat: Math.round(t.fee * 0.22 * 100) / 100, total: Math.round(t.fee * 1.22 * 100) / 100 }, pay: 'Visa ending 4417', created: 'Today', vehicle: 'Fiat Ducato · FX 482 KD', lead: 'Davide' };
    this.setState((st) => ({ bookings: [b, ...st.bookings] }));
    this.replace('sosmatch', { id });
    this.later(() => { this.updBooking(id, { status: 'onway', accepted: true }); this.replace('track', { id }); this.toast(t.team + ' accepted · on the way'); this.notify('truck', t.team + ' is on the way', 'ETA 14 minutes to ' + this.addr(s.addrId).line + '.', ['track', id]); }, 4200);
  }

  /* ---------- agent ---------- */
  openAgent(ctx, text, extra) {
    const c = { id: 'c' + Date.now(), ctx, title: 'New conversation', time: 'Now', chips: [], msgs: [], product: extra && extra.product };
    this.setState((s) => ({ chats: [c, ...s.chats.filter((x) => x.msgs.length)], active: c.id, msg: '', typing: false }));
    if (this.top().n !== 'agent') this.go('agent');
    if (text) this.later(() => this.send(text), 350);
  }
  chat() { return this.state.chats.find((c) => c.id === this.state.active); }
  updChat(id, fn) { this.setState((s) => ({ chats: s.chats.map((c) => (c.id === id ? fn({ ...c, msgs: [...c.msgs] }) : c)) })); }
  send(raw) {
    const text = (raw || '').trim(); const c = this.chat();
    if (!text || !c || this.state.typing) return;
    this.updChat(c.id, (x) => ({ ...x, title: x.msgs.length ? x.title : (text.length > 34 ? text.slice(0, 32) + '…' : text), chips: [], msgs: [...x.msgs, { role: 'user', text }] }));
    this.setState({ msg: '', typing: true, typingLabel: this.thinkingLabel(text) });
    this.later(() => this.answer(c.id, text), 1100);
  }
  thinkingLabel(t) {
    t = t.toLowerCase();
    if (/flood|leak|fire|smoke|spill|urgent|emergency/.test(t)) return 'Finding the nearest certified team…';
    if (/permit|energy|lawyer|lease|tax|valuation|architect|advice|consult/.test(t)) return 'Matching verified professionals…';
    if (/robot|cement|tile|material|product|buy|drill|bulk/.test(t)) return 'Comparing sellers…';
    return 'Thinking…';
  }
  answer(id, text) {
    const c = this.state.chats.find((x) => x.id === id); if (!c) return;
    const r = this.respond(c, text);
    this.updChat(id, (x) => ({ ...x, msgs: [...x.msgs, ...r.msgs.map((m) => ({ ...m, mid: 'm' + Math.random().toString(36).slice(2, 8) }))], chips: r.chips || [], flow: r.flow || null, job: r.job ?? x.job, size: r.size ?? x.size, when: r.when ?? x.when, experts: r.experts ?? x.experts, cat: r.cat ?? x.cat }));
    this.setState({ typing: false });
    if (r.run) this.later(() => this.runOffers(id), 400);
  }
  runOffers(id) {
    const pid = 'p' + Date.now();
    this.updChat(id, (x) => ({ ...x, msgs: [...x.msgs, { type: 'progress', pid, stage: 0 }] }));
    [1, 2, 3].forEach((st, i) => this.later(() => this.updChat(id, (x) => ({ ...x, msgs: x.msgs.map((m) => (m.pid === pid ? { ...m, stage: st } : m)) })), 850 * (i + 1)));
    this.later(() => this.updChat(id, (x) => ({ ...x, msgs: [...x.msgs, { role: 'bot', text: 'Three offers are ready. Nothing is booked until you confirm and pay on the next screen.', mid: 'mo' + pid }, { type: 'offers' }], chips: ['Show reviews', 'Cheaper options', 'Talk to a person'] })), 3200);
  }
  respond(c, raw) {
    const t = raw.toLowerCase(); const has = (re) => re.test(t); const bot = (text) => ({ role: 'bot', text });
    if (has(/person|human|operator|support/)) return { msgs: [bot('I have passed this chat to our support team. Giorgia from PG NET usually replies within 5 minutes, right here.')], chips: [] };
    if (has(/flood|leak|water damage|fire|smoke|spill|chemical|biohazard|urgent|emergency|sos/)) {
      const type = has(/fire|smoke/) ? 'fire' : has(/spill|chemical/) ? 'spill' : has(/bio/) ? 'bio' : 'flood';
      return { msgs: [bot('This sounds urgent. Open the emergency screen to confirm the address and dispatch the nearest certified team. If anyone is hurt, call 112 first.'), { type: 'sos', sos: type }], chips: ['What should I do meanwhile?'] };
    }
    if (has(/meanwhile|what should i do/)) return { msgs: [bot('If it is safe: switch off electricity in that area, close the water mains, move valuables up and keep people away.')], chips: [] };
    if (has(/review/)) return { msgs: [bot('Brillo Service has 4.9 from 412 verified reviews. People mention punctual teams and careful work around office equipment.'), { type: 'pros', ids: ['bs'] }], chips: ['Cheaper options'] };
    if (has(/cheap/)) return { msgs: [bot('Sorted by price per m², all verified and insured.'), { type: 'pros', ids: ['bs', 'vp', 'ct'] }], chips: [] };
    if ((c.flow === 'askTime' || c.flow === 'resched') && has(/tomorrow|monday|weekend|saturday|soon|asap|today|friday|\d{1,2}:\d{2}/)) {
      const when = has(/tomorrow/) ? ['Thu', '11', '08:00'] : has(/weekend|saturday/) ? ['Sat', '13', '09:30'] : has(/soon|asap|today/) ? ['Wed', '10', '16:30'] : has(/friday/) ? ['Fri', '12', '08:00'] : ['Mon', '15', '08:00'];
      return { msgs: [bot(when[0] + ' ' + when[1] + ' Dec at ' + when[2] + ', noted. I am contacting nearby verified companies for unit prices, so no site visit should be needed.')], when, run: true };
    }
    if (has(/permit|planning|zoning|energy|valuation|apprais|legal|lawyer|lease|dispute|tax|inheritance|survey|architect|engineer|condominium|consult|advice|rental|invest|expert|certificate/) && !has(/robot|vacuum|product/)) {
      const area = has(/lease|legal|lawyer|dispute|contract/) ? 'legal' : has(/tax|inheritance/) ? 'tax' : has(/energy|certificate/) ? 'energy' : has(/valuation|apprais|invest|sell/) ? 'valuation' : has(/condominium/) ? 'condo' : 'permits';
      const ids = EXPERTS.filter((e) => e.areas.includes(area)).map((e) => e.id).slice(0, 3);
      return { msgs: [bot('This is one for a professional. These are verified for ' + AMAP[area].label.toLowerCase() + ', registered with their professional body and insured.'), { type: 'experts', ids }], chips: ['What does it cost?', 'Talk to a person'], experts: ids };
    }
    if (has(/what does it cost|how much/)) return { msgs: [bot('Chat consultations start at €30, video calls at €40 and visits at €80, plus VAT. You see the exact fee before you book, and your card is only charged after the session.')], chips: [] };
    if (has(/supplies|material|bulk|cement|tile|pallet|drill|hardware|robot|vacuum|product|buy|eco|cloth|scrubber|machine|trolley/)) {
      let ids = ['r9', 'verde', 'cloth']; let txt = 'Best value from verified sellers in Italy, delivery dates included.';
      if (has(/bulk|cement|tile|pallet|construction|site|material|renovat/)) { ids = ['cement', 'tiles', 'drill']; txt = 'For sites I compare sellers on unit price and delivery date. Larger quantities unlock bulk prices, and you can ask for a formal quote.'; }
      else if (has(/robot|vacuum/)) { ids = ['r9', 'w2']; txt = 'My robot picks, best price first.'; }
      else if (has(/scrubber|machine|warehouse/)) { ids = ['s50', 'atlas']; txt = 'For large floors these give the best value.'; }
      return { msgs: [bot(txt), { type: 'products', ids }], chips: has(/bulk|cement|pallet/) ? ['Request a bulk quote', 'Talk to a person'] : ['Talk to a person'] };
    }
    if (has(/bulk quote|request a bulk/)) return { msgs: [bot('Opening a quote request for cement. Suppliers usually reply within 2 hours.'), { type: 'link', label: 'Open quote request', go: 'rfq' }], chips: [] };
    if (has(/where|track|status|eta|my team/)) { const live = this.state.bookings.find((b) => b.status === 'onway'); return live ? { msgs: [bot(live.proName + ' is on the way, about ' + live.eta + ' minutes out.'), { type: 'booking', id: live.id }], chips: [] } : { msgs: [bot('No team is on the way right now. Your next booking is in Bookings.')], chips: [] }; }
    if (has(/reschedul|change|move my/)) { const nb = this.state.bookings.find((b) => b.status === 'confirmed' && b.kind === 'service'); return nb ? { msgs: [bot('Here is your next booking. Tap Reschedule to pick a new time; the company confirms it in minutes.'), { type: 'booking', id: nb.id }], chips: [] } : { msgs: [bot('You have no upcoming bookings to move.')], chips: [] }; }
    if (has(/clean|sanit|quote|book|service|remov|moving|relocat|transport|waste|clearance|facility|renovat|construct|extension|build|window/)) {
      const cat = has(/remov|moving|relocat/) ? 'removals' : has(/transport/) ? 'transport' : has(/waste|clearance/) ? 'waste' : has(/facility/) ? 'facility' : has(/renovat|bathroom|kitchen/) ? 'renovation' : has(/construct|extension|build/) ? 'construction' : 'cleaning';
      const C = CMAP[cat]; const mm = t.match(/(\d[\d,.]*)\s?m/); const size = mm ? parseInt(mm[1].replace(/[,.]/g, ''), 10) : C.size;
      const job = cat === 'cleaning' ? (has(/window/) ? 'Window cleaning' : has(/home|flat|apartment/) ? 'Home cleaning' : 'Deep clean · office') : C.label;
      return { msgs: [bot('Got it: ' + job.toLowerCase() + ', about ' + size.toLocaleString('en-GB') + ' ' + C.unit + ' at ' + this.addr(this.state.addrId).line + '. When should the team come?')], chips: ['Tomorrow 08:00', 'Friday 08:00', 'This weekend', 'As soon as possible'], flow: 'askTime', job, size, cat };
    }
    if (has(/^(hi|hello|hey|ciao)/)) return { msgs: [bot('Hi Marco! What can I take care of today?')], chips: AG_CTX[c.ctx].sugg.map((x) => x[0]).slice(0, 3) };
    if (has(/thank/)) return { msgs: [bot('Anytime. Anything else?')], chips: [] };
    return { msgs: [bot('I can book any service, find materials, match you with a property expert or handle an emergency. Try one of these, or describe it in your words.')], chips: AG_CTX[c.ctx].sugg.map((x) => x[0]).slice(0, 3) };
  }
  agentBook(chatId, proId) {
    const c = this.state.chats.find((x) => x.id === chatId); const p = PMAP_PRO[proId];
    const when = c.when || ['Thu', '11', '08:00'];
    this.startBooking(proId, { step: 4, size: p.unit === 'hour' ? 4 : c.size, date: when[1], slot: when[2], title: c.job || p.sub + ' cleaning', fromAgent: true });
  }
  mic() {
    if (this.state.listening || this.state.typing) return;
    const c = this.chat(); const ctx = AG_CTX[c ? c.ctx : 'home'];
    const used = c ? c.msgs.filter((m) => m.role === 'user').map((m) => m.text) : [];
    const pick = (ctx.sugg.find((x) => used.indexOf(x[0]) < 0) || ctx.sugg[0])[0];
    this.setState({ listening: true });
    this.later(() => { this.setState({ listening: false }); this.send(pick); }, 1600);
  }

  /* ---------- provider chat ---------- */
  sendP(pro) {
    const t = this.state.pmsg.trim(); if (!t) return;
    const now = new Date().toTimeString().slice(0, 5);
    this.setState((s) => ({ pmsg: '', pchat: { ...s.pchat, [pro]: [...(s.pchat[pro] || []), { me: true, text: t, time: now }] } }));
    this.later(() => this.setState((s) => ({ pchat: { ...s.pchat, [pro]: [...(s.pchat[pro] || []), { me: false, text: 'Thanks Marco, noted. We will take care of it.', time: now }] } })), 1600);
  }

  /* ---------- misc actions ---------- */
  toggleFav(id) { const on = !this.state.favs[id]; this.setState((s) => ({ favs: { ...s.favs, [id]: on } })); this.toast(on ? 'Saved to your list' : 'Removed from saved'); }
  toggleFavPro(id) { const on = !this.state.favPros[id]; this.setState((s) => ({ favPros: { ...s.favPros, [id]: on } })); this.toast(on ? 'Company saved' : 'Removed from saved'); }
  openNotif(nf) {
    this.setState((s) => ({ notifs: s.notifs.map((x) => (x.id === nf.id ? { ...x, unread: false } : x)) }));
    const g = nf.go || [];
    if (g[0] === 'category') return this.openCategory(g[1]);
    if (g[0]) this.go(g[0], { id: g[1] });
  }
  rebook(b) {
    if (b.kind === 'consult') return this.startConsult(b.pro, { reason: b.reason });
    if (b.kind === 'sos' || !PMAP_PRO[b.pro]) return this.openCategory('cleaning');
    this.startBooking(b.pro, { size: b.size, title: b.title });
  }
  closeAgent() {
    const c = this.chat(); let rel = null;
    if (c && c.msgs.some((m) => m.role === 'user')) {
      const cat = c.cat || (c.ctx === 'consult' || c.experts ? 'consult' : c.ctx === 'shop' || c.ctx === 'product' ? 'shop' : null);
      if (cat === 'cleaning') rel = { title: 'For your cleaning', prods: ['verde', 'cloth', 'r9'], svc: ['Add window cleaning', 'lf'] };
      else if (cat === 'renovation' || cat === 'construction' || cat === 'consult') rel = { title: 'For your works', prods: ['tiles', 'cement', 'drill'], svc: ['Post-construction clean', 'ct'] };
      else if (cat === 'shop') rel = { title: 'Often bought together', prods: ['atlas', 'cloth', 'verde'], svc: ['Professional office cleaning', 'bs'] };
      else if (cat === 'removals' || cat === 'waste' || cat === 'transport') rel = { title: 'Moving soon?', prods: ['cloth', 'verde', 'atlas'], svc: ['End-of-tenancy clean', 'sc'] };
    }
    this.back(); this.setState({ sheet: rel ? 'related' : null, sp: rel || {} });
  }
  addAddress() {
    const f = this.state.sp;
    if (!f.label || f.label.trim().length < 2 || !f.line || f.line.trim().length < 6) { this.setState({ sp: { ...f, err: 'Add a name and the full street address' } }); return; }
    const id = 'a' + Date.now();
    this.setState((s) => ({ addresses: [...s.addresses, { id, label: f.label.trim(), line: f.line.trim(), note: (f.note || '').trim(), icon: f.site ? 'helmet' : 'pin' }], sheet: null }));
    if (this.state.wz) this.wzSet({ addrId: id });
    if (this.state.co) this.setState((s) => ({ co: { ...s.co, addrId: id } }));
    this.toast('Address saved');
  }
  addPayment(kind) {
    const map = { paypal: ['PayPal', 'marco.rossi@example.com', 'mail'], apple: ['Apple Pay', 'Device wallet', 'phone'], card: ['Mastercard ending 0000', 'Test card · expires 12/29', 'card'] };
    const m = map[kind]; const id = 'p' + Date.now();
    this.setState((s) => ({ payments: [...s.payments, { id, label: m[0], sub: m[1], icon: m[2] }], sheet: null }));
    this.toast(m[0] + ' added');
  }
  logout() { this.setState({ stack: [{ n: 'auth', p: {} }], dialog: null, auth: { ...this.state.auth, mode: 'login', pass: '', err: {} } }); this.toast('Signed out'); }

  /* =====================  VIEW MODEL  ===================== */
  pv(id) {
    const p = PMAP[id]; const s = this.state; const a = ART[id];
    const o = { id, name: p.name, cat: p.cat, price: this.fm(p.price), unit: p.unitNote, was: p.was ? this.fm(p.was) : '', hasWas: !!p.was, rating: p.rating, reviews: p.reviews.toLocaleString('en-GB'), badge: p.badge || '', hasBadge: !!p.badge, tint: p.tint, out: p.stock === 0, inStock: p.stock > 0, stockTxt: p.stock === 0 ? 'Out of stock' : p.stock < 10 ? 'Only ' + p.stock + ' left' : 'In stock', stockFg: p.stock === 0 ? '#C9302C' : p.stock < 10 ? '#8A5A00' : '#08706F', delivery: p.sellers[0][1], seller: p.sellers[0][0], sellers: p.sellers.length, freeDel: p.sellers[0][2] === 0, favFill: s.favs[id] ? '#C9302C' : 'none', favStroke: s.favs[id] ? '#C9302C' : '#0F2A3D', inCart: s.cart[id] || 0, hasInCart: !!s.cart[id] };
    for (let k = 0; k < 6; k++) { o['a' + k] = a[k] ? a[k][0] : ''; o['f' + k] = a[k] ? a[k][1] : 'none'; }
    o.go = () => { this.setState({ pd: { seller: 0, qty: 1, img: 0 } }); this.go('product', { id }); };
    o.fav = (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.toggleFav(id); };
    o.add = (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.addToCart(id, 1, 0); };
    return o;
  }
  prov(id, cat) {
    const p = PMAP_PRO[id]; const s = this.state; const t = TINT[p.tint];
    return { id, name: p.name, sub: p.sub, initials: p.name.split(' ').map((w) => w[0]).join('').slice(0, 2), bg: t[0], fg: t[1], rating: p.rating, reviews: p.reviews, km: p.km.toFixed(1) + ' km', resp: 'Replies in ' + p.resp + ' min', today: p.today, notToday: !p.today, price: this.fm(p.price), unit: p.unit, from: this.fm(p.price) + ' / ' + p.unit, badges: p.badges.map((b) => ({ label: b })), firstBadge: p.badges[1] || p.badges[0], since: p.since, jobs: p.jobs, favFill: s.favPros[id] ? '#C9302C' : 'none', favStroke: s.favPros[id] ? '#C9302C' : '#5B6F7C', go: () => this.openPro(id), fav: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.toggleFavPro(id); }, book: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.startBooking(id); } };
  }
  ev(id) {
    const e = EMAP[id]; const t = TINT[e.tint]; const fee = e.fees[this.state.cmode];
    return { id, name: e.name, role: e.role, initials: e.name.replace(/^(Arch|Eng|Avv|Dott|Geom)\.\s/, '').split(' ').map((w) => w[0]).join(''), bg: t[0], fg: t[1], body: e.body, reg: e.reg, ins: e.ins, rating: e.rating, reviews: e.reviews, langs: e.langs, exp: e.exp + ' yrs', next: e.next, bio: e.bio, fee: fee === 0 ? 'Free' : this.fm(fee), feeUnit: fee === 0 ? 'first chat' : '/ 30 min', areas: e.areas.map((a) => ({ label: AMAP[a].short })), go: () => this.go('expert', { id }), book: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.startConsult(id); } };
  }
  bv(b) {
    const st = STATUS[b.status] || ['', 'teal']; const t = TINT[st[1]];
    const live = b.status === 'onway' || b.status === 'arrived' || b.status === 'inprogress' || b.status === 'matching';
    const icon = b.kind === 'consult' ? (b.mode === 'Chat' ? 'chat' : b.mode === 'In person' ? 'user' : 'video') : b.kind === 'sos' ? 'warning' : (PMAP_PRO[b.pro] ? CMAP[PMAP_PRO[b.pro].cat].icon : 'spray');
    const tt = b.kind === 'sos' ? TINT.red : b.kind === 'consult' ? TINT.amber : TINT.teal;
    return { id: b.id, title: b.title, pro: b.proName, when: b.when + (b.time && b.time !== 'Now' ? ' · ' + b.time : ''), day: b.day, mon: b.mon, status: st[0], sBg: t[0], sFg: t[1], live, eta: b.status === 'onway' ? b.eta + ' min away' : st[0], total: this.fm(b.price.total), icon: I[icon], iBg: tt[0], iFg: tt[1], rated: !!b.rated, canRate: b.status === 'completed' && !b.rated, go: () => this.go('booking', { id: b.id }), track: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.go('track', { id: b.id }); }, rebook: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.rebook(b); }, rate: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.openRate(b.id); } };
  }

  renderVals(route) {
    const s = this.state; const t = route || this.top(); const n = t.n; const p = t.p || {};
    const ROUTES = ['splash', 'onboarding', 'auth', 'home', 'search', 'list', 'pro', 'wizard', 'success', 'bookings', 'booking', 'track', 'shop', 'product', 'cart', 'checkout', 'rfq', 'quote', 'consult', 'experts', 'expert', 'cbook', 'call', 'sos', 'sosmatch', 'agent', 'account', 'addresses', 'payments', 'orders', 'order', 'favorites', 'notifs', 'chat', 'partner'];
    const r = {}; ROUTES.forEach((x) => { r[x] = x === n; });
    const fm = (v) => this.fm(v);
    const ic = (name) => I[name];
    const btn = (on) => (on ? 'btn' : 'btn off');
    const chip = (on) => (on ? 'chip on' : 'chip');
    const cartCount = Object.values(s.cart).reduce((a, b) => a + b, 0);
    const unread = s.notifs.filter((x) => x.unread).length;
    const A = (icon, go, badge) => ({ show: true, icon: I[icon], go, badge: badge || '', hasBadge: !!badge, label: { cart: 'Cart', heart: 'Save', share: 'Share', agent: 'Ask the assistant', help: 'Help', plus: 'Add', check: 'Mark all as read', phone: 'Call' }[icon] || icon });
    const NOA = { show: false, icon: '', go: () => {}, badge: '', hasBadge: false, label: '' };
    const back = () => this.back();
    let hdr = { show: false, title: '', sub: '', hasSub: false, back, a1: NOA, a2: NOA };
    const H = (title, sub, a1, a2) => { hdr = { show: true, title, sub: sub || '', hasSub: !!sub, back, a1: a1 || NOA, a2: a2 || NOA }; };
    let ft = { show: false, label: '', sub: '', hasSub: false, go: () => {}, cls: 'btn', alt: false, altLabel: '', altGo: () => {}, amount: '', hasAmount: false, amountLabel: '' };
    const F = (o) => { ft = { ...ft, show: true, ...o, hasSub: !!o.sub, hasAmount: !!o.amount, alt: !!o.altLabel }; };

    /* ---------- auth & onboarding ---------- */
    const a = s.auth; const ob = OB[s.ob];
    const auth = {
      login: a.mode === 'login', signup: a.mode === 'signup', segL: a.mode === 'login' ? 'seg on' : 'seg', segS: a.mode === 'signup' ? 'seg on' : 'seg',
      toLogin: () => this.setState({ auth: { ...a, mode: 'login', err: {} } }), toSignup: () => this.setState({ auth: { ...a, mode: 'signup', err: {} } }),
      title: a.mode === 'login' ? 'Welcome back' : 'Create your account', sub: a.mode === 'login' ? 'Log in to book, buy and get expert advice.' : 'One account for services, materials and experts.',
      cta: a.mode === 'login' ? 'Log in' : 'Create account', email: a.email, pass: a.pass, name: a.name, passType: a.show ? 'text' : 'password', eye: () => this.setState({ auth: { ...a, show: !a.show } }),
      onEmail: (e) => this.setState({ auth: { ...a, email: e.target.value, err: { ...a.err, email: '' } } }), onPass: (e) => this.setState({ auth: { ...a, pass: e.target.value, err: { ...a.err, pass: '' } } }), onName: (e) => this.setState({ auth: { ...a, name: e.target.value, err: { ...a.err, name: '' } } }),
      eEmail: a.err.email || '', hasEEmail: !!a.err.email, ePass: a.err.pass || '', hasEPass: !!a.err.pass, eName: a.err.name || '', hasEName: !!a.err.name, eTerms: a.err.terms || '', hasETerms: !!a.err.terms,
      emailBd: a.err.email ? 'field err' : 'field', passBd: a.err.pass ? 'field err' : 'field', nameBd: a.err.name ? 'field err' : 'field',
      types: ['Business', 'Individual', 'Public body'].map((x) => ({ label: x, cls: chip(a.type === x), go: () => this.setState({ auth: { ...a, type: x } }) })),
      terms: a.terms, termsBox: a.terms ? 'box on' : 'box', toggleTerms: () => this.setState({ auth: { ...a, terms: !a.terms, err: { ...a.err, terms: '' } } }),
      submit: () => this.submitAuth(false), demo: () => this.submitAuth(true), forgot: () => this.toast(a.email ? 'Reset link sent to ' + a.email : 'Enter your email first, then tap Forgot'),
      google: () => this.toast('Google sign-in is connected in production · using demo account'), apple: () => this.toast('Apple sign-in is connected in production · using demo account'),
    };
    const onboarding = {
      k: ob.k, t: ob.t, d: ob.d, icon: I[ob.icon], acc: ob.acc, num: '0' + (s.ob + 1), x: -390 * s.ob, last: s.ob === OB.length - 1, cta: s.ob === OB.length - 1 ? 'Get started' : 'Next',
      pages: OB.map((o, k) => ({ k: o.k, t: o.t, d: o.d, icon: I[o.icon], acc: o.acc, i0: k === 0, i1: k === 1, i2: k === 2, i3: k === 3 })),
      dots: OB.map((o, k) => ({ w: k === s.ob ? 28 : 8, bg: k === s.ob ? '#0EA5A4' : 'rgba(255,255,255,.3)', go: () => this.setState({ ob: k }) })),
      next: () => (s.ob === OB.length - 1 ? this.setState({ stack: [{ n: 'auth', p: {} }], auth: { ...a, mode: 'signup' } }) : this.setState({ ob: s.ob + 1 })),
      skip: () => this.setState({ stack: [{ n: 'auth', p: {} }] }),
      down: (e) => { this.dx = e.clientX; }, up: (e) => { const d = e.clientX - (this.dx ?? e.clientX); this.dx = null; if (d < -40 && s.ob < OB.length - 1) this.setState({ ob: s.ob + 1 }); else if (d > 40 && s.ob > 0) this.setState({ ob: s.ob - 1 }); },
    };

    /* ---------- home ---------- */
    const addr = this.addr(s.addrId);
    const liveB = s.bookings.find((b) => b.status === 'onway' || b.status === 'arrived' || b.status === 'inprogress');
    const nextB = s.bookings.find((b) => b.status === 'confirmed' || b.status === 'requested');
    const home = {
      addrLabel: addr.label, addrLine: addr.line.split(',')[0], openAddr: () => this.sheet('address', { mode: 'pick' }),
      unread, hasUnread: unread > 0, notifs: () => this.go('notifs'), account: () => this.go('account'), search: () => this.go('search'), sos: () => this.openSos(),
      ask: () => this.openAgent('home'), mic: () => { this.openAgent('home'); this.later(() => this.mic(), 400); },
      hasLive: !!liveB, live: liveB ? this.bv(liveB) : this.bv(s.bookings[0]),
      hasNext: !liveB && !!nextB, next: nextB ? this.bv(nextB) : this.bv(s.bookings[0]),
      cats: CATS.map((c) => ({ label: c.label, icon: I[c.icon], bg: TINT[c.tint][0], fg: TINT[c.tint][1], go: () => this.openCategory(c.id) })),
      promo: () => { this.openCategory('cleaning', 'Sanitization'); this.toast('Promo applies at checkout with code PGNET10'); },
      areas: AREAS.slice(0, 6).map((x) => ({ label: x.short, icon: I[x.icon], bg: TINT[x.tint][0], fg: TINT[x.tint][1], go: () => this.openArea(x.id) })),
      consult: () => this.tab('consult'), shop: () => this.tab('shop'),
      rebook: s.bookings.filter((b) => b.status === 'completed' && b.kind === 'service').slice(0, 3).map((b) => this.bv(b)),
      prods: ['r9', 'cement', 'verde', 'drill'].map((id) => this.pv(id)),
      pros: ['bs', 'tr', 'rp', 'es'].map((id) => this.prov(id)),
      points: s.points.toLocaleString('en-GB'),
      quick: [['Office deep clean', 'spray', 'cleaning', 'Offices'], ['Move house', 'box', 'removals', 'Homes'], ['Bathroom renovation', 'hammer', 'renovation', 'Bathrooms'], ['Clear a cellar', 'trash', 'waste', 'Clearances']].map((q) => ({ label: q[0], icon: I[q[1]], go: () => this.openCategory(q[2], q[3]) })),
    };

    /* ---------- search ---------- */
    const res = this.searchResults(s.q);
    const search = {
      q: s.q, onQ: (e) => this.setState({ q: e.target.value }), clear: () => this.setState({ q: '' }), hasQ: !!s.q.trim(), noQ: !s.q.trim(),
      onKey: (e) => { if (e.key === 'Enter' && s.q.trim()) { this.remember(s.q); const r0 = this.searchResults(s.q); if (r0.cats[0]) this.openCategory(r0.cats[0].id); else if (r0.prods[0]) this.pv(r0.prods[0].id).go(); else this.openAgent('home', s.q); } },
      recent: s.recent.map((x) => ({ label: x, go: () => this.setState({ q: x }) })), hasRecent: s.recent.length > 0, clearRecent: () => this.setState({ recent: [] }),
      popular: [['Office cleaning', 'cleaning', 'Offices'], ['House removal', 'removals', 'Homes'], ['Bathroom renovation', 'renovation', 'Bathrooms'], ['Waste clearance', 'waste', 'Clearances'], ['Window cleaning', 'cleaning', 'Windows']].map((x) => ({ label: x[0], go: () => { this.remember(x[0]); this.openCategory(x[1], x[2]); } })),
      cats: res ? res.cats.map((c) => ({ label: c.label, icon: I[c.icon], bg: TINT[c.tint][0], fg: TINT[c.tint][1], go: () => { this.remember(s.q); this.openCategory(c.id); } })) : [],
      pros: res ? res.pros.map((x) => ({ ...this.prov(x.id), go: () => { this.remember(s.q); this.openPro(x.id); } })) : [],
      prods: res ? res.prods.map((x) => this.pv(x.id)) : [],
      exps: res ? res.exps.map((x) => this.ev(x.id)) : [],
      hasCats: !!(res && res.cats.length), hasPros: !!(res && res.pros.length), hasProds: !!(res && res.prods.length), hasExps: !!(res && res.exps.length),
      empty: !!(res && !res.cats.length && !res.pros.length && !res.prods.length && !res.exps.length),
      askAi: () => { this.remember(s.q); this.openAgent('home', s.q); }, qq: '“' + s.q.trim() + '”',
    };

    /* ---------- services list ---------- */
    const L = s.list; const C = CMAP[L.cat] || CMAP.cleaning; const pros = this.listPros();
    const fCount = (L.f.rating ? 1 : 0) + (L.f.insured ? 1 : 0) + (L.f.today ? 1 : 0) + (L.f.km ? 1 : 0);
    const fChips = [];
    if (L.f.rating) fChips.push({ label: L.f.rating + '+ stars', go: () => this.setState({ list: { ...L, f: { ...L.f, rating: 0 } } }) });
    if (L.f.today) fChips.push({ label: 'Available today', go: () => this.setState({ list: { ...L, f: { ...L.f, today: false } } }) });
    if (L.f.insured) fChips.push({ label: 'Insured', go: () => this.setState({ list: { ...L, f: { ...L.f, insured: false } } }) });
    if (L.f.km) fChips.push({ label: 'Within ' + L.f.km + ' km', go: () => this.setState({ list: { ...L, f: { ...L.f, km: 0 } } }) });
    const SORTS = [['match', 'Best match'], ['rating', 'Highest rated'], ['price', 'Lowest price'], ['distance', 'Nearest'], ['reply', 'Fastest reply']];
    const list = {
      title: C.label, icon: I[C.icon], subs: C.subs.map((x) => ({ label: x, cls: chip(L.sub === x), go: () => { this.setState({ list: { ...L, sub: x }, loading: true }); this.later(() => this.setState({ loading: false }), 450); } })),
      count: pros.length + (pros.length === 1 ? ' company' : ' companies'), near: 'near ' + addr.label, pros: pros.map((x) => this.prov(x.id)), loading: s.loading, ready: !s.loading && pros.length > 0, empty: !s.loading && pros.length === 0,
      fLabel: fCount ? 'Filters · ' + fCount : 'Filters', fCls: fCount ? 'tool on' : 'tool', sortLabel: SORTS.find((x) => x[0] === L.sort)[1],
      filters: () => this.setState({ draftF: { ...L.f }, sheet: 'filters' }), sort: () => this.sheet('sort'),
      chips: fChips, hasChips: fChips.length > 0, clear: () => this.setState({ list: { ...L, f: { rating: 0, insured: false, today: false, km: 0 } } }),
      unit: C.unit, ask: () => this.openAgent('list'),
      promo: L.cat === 'cleaning', sos: () => this.openSos(),
    };
    const dF = s.draftF || L.f;
    const dCount = this.listPros.call({ state: { list: { ...L, f: dF } } }).length;
    const filters = {
      ratings: [0, 4, 4.5, 4.8].map((v) => ({ label: v ? v + '+' : 'Any', cls: chip(dF.rating === v), go: () => this.setState({ draftF: { ...dF, rating: v } }) })),
      kms: [0, 2, 5, 10].map((v) => ({ label: v ? v + ' km' : 'Any', cls: chip(dF.km === v), go: () => this.setState({ draftF: { ...dF, km: v } }) })),
      today: dF.today ? 'tog on' : 'tog', insured: dF.insured ? 'tog on' : 'tog',
      tToday: () => this.setState({ draftF: { ...dF, today: !dF.today } }), tInsured: () => this.setState({ draftF: { ...dF, insured: !dF.insured } }),
      reset: () => this.setState({ draftF: { rating: 0, insured: false, today: false, km: 0 } }),
      apply: () => { this.setState({ list: { ...L, f: dF }, sheet: null, loading: true }); this.later(() => this.setState({ loading: false }), 450); },
      cta: dCount ? 'Show ' + dCount + (dCount === 1 ? ' company' : ' companies') : 'No companies match', ctaCls: btn(dCount > 0),
    };
    const sort = { items: SORTS.map((x) => ({ label: x[1], on: L.sort === x[0], go: () => { this.setState({ list: { ...L, sort: x[0] }, sheet: null }); } })) };

    /* ---------- pro profile ---------- */
    const proId = n === 'pro' || n === 'chat' ? p.id : (s.wz ? s.wz.pro : 'bs');
    const PR = PMAP_PRO[proId] || PMAP_PRO.bs; const PC = CMAP[PR.cat];
    const pro = {
      ...this.prov(PR.id), about: PR.about, addr: PR.addr, team: PR.team.map((x) => ({ label: x, init: x.replace(/^(Arch|Ing)\.\s/, '')[0] })), cat: PC.label,
      tabs: [['about', 'About'], ['prices', 'Prices'], ['reviews', 'Reviews']].map((x) => ({ label: x[1], cls: s.proTab === x[0] ? 'tab on' : 'tab', go: () => this.setState({ proTab: x[0] }) })),
      tAbout: s.proTab === 'about', tPrices: s.proTab === 'prices', tReviews: s.proTab === 'reviews',
      checks: [['ID and company registration', 'Checked 12 Mar 2026'], ['Liability insurance', PR.badges.find((b) => b.indexOf('Insured') === 0) || 'Certificate on file'], ['Licences and certificates', PR.badges.slice(2).join(', ') || 'Not required for this service'], ['Reviews from paid jobs only', PR.reviews + ' verified reviews']].map((c) => ({ t: c[0], d: c[1] })),
      extras: PC.extras.map((e) => ({ label: e[0], price: '+' + fm(e[1]) })), priceUnit: fm(PR.price) + ' / ' + PR.unit, example: PR.unit === 'hour' ? '4 hours · ' + fm(PR.price * 4) : PC.size + ' ' + PR.unit + ' · ' + fm(PR.price * PC.size),
      reviewsL: REVIEWS.map((x) => ({ who: x[0], when: x[2], text: x[3], stars: x[1] === 5 ? '★★★★★' : '★★★★☆' })),
      bars: [[5, 82], [4, 13], [3, 3], [2, 1], [1, 1]].map((x) => ({ k: x[0], w: x[1] + '%', pc: x[1] + '%' })),
      chat: () => this.go('chat', { id: PR.id }), ask: () => this.openAgent('pro', null), share: () => this.toast('Profile link copied'), report: () => this.toast('Thanks, our trust team will review this profile'),
    };

    /* ---------- booking wizard ---------- */
    const w = s.wz || { pro: 'bs', step: 1, size: 120, extras: {}, notes: '', photos: 0, addrId: 'a1', date: null, slot: null, freq: 'Once', promo: '', promoOk: false, promoErr: '', payId: 'p1', err: '', title: '' };
    const WP = PMAP_PRO[w.pro]; const WC = CMAP[WP.cat]; const price = this.wzPrice(w);
    const hourly = WP.unit === 'hour'; const step = (k) => (k < w.step ? 'st done' : k === w.step ? 'st on' : 'st');
    const wizard = {
      step1: w.step === 1, step2: w.step === 2, step3: w.step === 3, step4: w.step === 4, pro: WP.name, proGo: () => this.openPro(WP.id), title: w.title,
      steps: ['Details', 'Address', 'Date', 'Pay'].map((x, k) => ({ label: x, cls: step(k + 1), n: k + 1 < w.step ? '✓' : String(k + 1) })),
      sizeLabel: hourly ? 'How many hours?' : 'How big is the area?', size: w.size.toLocaleString('en-GB'), unit: WP.unit === 'hour' ? (w.size === 1 ? 'hour' : 'hours') : WP.unit,
      inc: () => this.wzSet({ size: w.size + (hourly ? 1 : WP.unit === 'm²' ? 10 : 1) }), dec: () => this.wzSet({ size: Math.max(1, w.size - (hourly ? 1 : WP.unit === 'm²' ? 10 : 1)) }),
      presets: (hourly ? [2, 3, 4, 6] : WP.unit === 'm²' ? [50, 120, 300, 600] : [5, 15, 30, 60]).map((v) => ({ label: v + (hourly ? ' h' : ' ' + WP.unit), cls: chip(w.size === v), go: () => this.wzSet({ size: v }) })),
      rate: fm(WP.price) + ' / ' + WP.unit,
      extras: WC.extras.map((e) => ({ label: e[0], price: '+' + fm(e[1]), cls: w.extras[e[0]] ? 'box on' : 'box', go: () => this.wzSet({ extras: { ...w.extras, [e[0]]: !w.extras[e[0]] } }) })),
      notes: w.notes, onNotes: (e) => this.wzSet({ notes: e.target.value }),
      photos: Array.from({ length: w.photos }, (_, k) => ({ k, rm: () => this.wzSet({ photos: w.photos - 1 }) })), canPhoto: w.photos < 4, addPhoto: () => { this.wzSet({ photos: w.photos + 1 }); this.toast('Photo added'); },
      addrs: s.addresses.map((x) => ({ label: x.label, line: x.line, note: x.note, hasNote: !!x.note, icon: I[x.icon], cls: w.addrId === x.id ? 'opt on' : 'opt', go: () => this.wzSet({ addrId: x.id }) })),
      newAddr: () => this.sheet('newaddr', { label: '', line: '', note: '' }),
      days: DAYS.map((d) => ({ d: d[0], n: d[1], cls: w.date === d[1] ? 'day on' : 'day', go: () => this.wzSet({ date: d[1], slot: (FULL[d[1]] || []).indexOf(w.slot) >= 0 ? null : w.slot }) })),
      slots: SLOTS.map((x) => { const full = !!w.date && (FULL[w.date] || []).indexOf(x) >= 0; return { label: x, cls: full ? 'slot full' : w.slot === x ? 'slot on' : 'slot', go: () => (full ? this.toast('That time is fully booked') : this.wzSet({ slot: x })) }; }),
      hasDate: !!w.date, noDate: !w.date, recurring: WP.cat === 'cleaning',
      freqs: ['Once', 'Weekly', 'Every 2 weeks', 'Monthly'].map((x) => ({ label: x, cls: chip(w.freq === x), go: () => this.wzSet({ freq: x }) })),
      err: w.err, hasErr: !!w.err,
      sumWhen: w.date ? (DAYS.find((d) => d[1] === w.date) || ['', ''])[0] + ' ' + w.date + ' Dec · ' + (w.slot || '') + (w.freq !== 'Once' ? ' · ' + w.freq.toLowerCase() : '') : 'Pick a date',
      sumAddr: this.addr(w.addrId).line, sumSize: w.size.toLocaleString('en-GB') + ' ' + (hourly ? 'hours' : WP.unit),
      lines: [[w.title + ' · ' + w.size.toLocaleString('en-GB') + ' ' + (hourly ? 'h' : WP.unit), fm(price.sub)]].concat(WC.extras.filter((e) => w.extras[e[0]]).map((e) => [e[0], fm(e[1])])).concat(price.disc ? [['Promo PGNET10', '−' + fm(price.disc)]] : []).concat([['Service fee', fm(price.fee)], ['VAT 22%', fm(price.vat)]]).map((x) => ({ l: x[0], v: x[1] })),
      total: fm(price.total),
      promo: w.promo, onPromo: (e) => this.setState({ wz: { ...w, promo: e.target.value, promoErr: '' } }), applyPromo: () => this.applyPromo(), promoOk: w.promoOk, promoNo: !w.promoOk, promoErr: w.promoErr, hasPromoErr: !!w.promoErr,
      pay: (s.payments.find((x) => x.id === w.payId) || s.payments[0]).label, payIcon: I[(s.payments.find((x) => x.id === w.payId) || s.payments[0]).icon], changePay: () => this.sheet('pay', { target: 'wz' }),
      editDetails: () => this.wzSet({ step: 1 }), editAddr: () => this.wzSet({ step: 2 }), editDate: () => this.wzSet({ step: 3 }),
      fromAgent: w.fromAgent,
    };

    /* ---------- bookings ---------- */
    const bt = s.btab || 'up';
    const up = s.bookings.filter((b) => ['requested', 'confirmed', 'onway', 'arrived', 'inprogress', 'matching'].indexOf(b.status) >= 0);
    const past = s.bookings.filter((b) => b.status === 'completed' || b.status === 'cancelled');
    const bookings = {
      segs: [['up', 'Upcoming', up.length], ['past', 'Past', past.length], ['orders', 'Orders', s.orders.length + s.quotes.length]].map((x) => ({ label: x[1] + (x[2] ? ' · ' + x[2] : ''), cls: bt === x[0] ? 'seg on' : 'seg', go: () => this.setState({ btab: x[0] }) })),
      tUp: bt === 'up', tPast: bt === 'past', tOrders: bt === 'orders',
      up: up.map((b) => this.bv(b)), past: past.map((b) => this.bv(b)), noUp: up.length === 0, noPast: past.length === 0,
      orders: s.orders.map((o) => this.ov(o)), quotes: s.quotes.map((q) => this.qv(q)), hasQuotes: s.quotes.length > 0, noOrders: !s.orders.length && !s.quotes.length,
      ask: () => this.openAgent('bookings'), book: () => this.tab('home'), shop: () => this.tab('shop'),
    };

    /* ---------- booking detail ---------- */
    const B = s.bookings.find((b) => b.id === p.id) || s.bookings[0];
    const BV = this.bv(B); const consult = B.kind === 'consult'; const sos = B.kind === 'sos';
    const order = consult ? ['confirmed', 'inprogress', 'completed'] : ['requested', 'confirmed', 'onway', 'inprogress', 'completed'];
    const stIdx = B.status === 'arrived' ? order.indexOf('inprogress') - 0.5 : B.status === 'matching' ? 0 : order.indexOf(B.status);
    const stepNames = consult ? { confirmed: 'Booked and paid on hold', inprogress: 'Session', completed: 'Summary and invoice' } : { requested: sos ? 'Request sent' : 'Requested', confirmed: sos ? 'Team assigned' : 'Confirmed by ' + B.proName, onway: 'On the way', inprogress: 'Job in progress', completed: 'Completed and paid' };
    const BE = consult ? EMAP[B.pro] : null;
    const booking = {
      ...BV, kind: consult ? 'Consultation' : sos ? 'Emergency' : 'Service', isConsult: consult, isService: !consult, isSos: sos,
      steps: order.map((x, k) => ({ label: stepNames[x], cls: B.status === 'cancelled' ? 'tl' : k < stIdx || B.status === 'completed' ? 'tl done' : k <= Math.ceil(stIdx) ? 'tl on' : 'tl', time: k === 0 ? B.created : k <= stIdx ? 'Done' : '' })),
      cancelled: B.status === 'cancelled', refund: B.refund || '', notCancelled: B.status !== 'cancelled',
      addr: B.addr ? this.addr(B.addr).line : (B.mode === 'In person' ? 'Studio · ' + (BE ? 'Milan' : '') : 'Online · link opens 10 min before'),
      size: B.size ? B.size.toLocaleString('en-GB') + ' ' + B.unit : '', hasSize: !!B.size && !consult && !sos,
      reason: B.reason || '', hasReason: !!B.reason, mode: B.mode || '', dur: B.dur ? B.dur + ' min' : '',
      lines: [[B.title, fm(B.price.sub)]].concat(B.price.extras ? [['Extras', fm(B.price.extras)]] : []).concat(B.price.disc ? [['Promo', '−' + fm(B.price.disc)]] : []).concat(B.price.fee ? [['Service fee', fm(B.price.fee)]] : []).concat([['VAT 22%', fm(B.price.vat)]]).map((x) => ({ l: x[0], v: x[1] })),
      pay: B.pay, payNote: B.status === 'completed' ? 'Charged after the job' : B.status === 'cancelled' ? (B.refund || 'Refunded') : sos ? 'Call-out fee held · work starts only after you approve the quote' : 'Held on your card · charged after the job',
      code: this.code(B), live: BV.live && !sos ? true : BV.live, canTrack: ['onway', 'arrived', 'inprogress', 'matching'].indexOf(B.status) >= 0,
      canChange: ['requested', 'confirmed'].indexOf(B.status) >= 0, canJoin: consult && B.status === 'confirmed' && B.mode !== 'In person',
      done: B.status === 'completed', canRate: B.status === 'completed' && !B.rated, rated: !!B.rated, ratedTxt: B.rated ? 'You rated ' + B.rated + ' / 5' + (B.tip ? ' · tip ' + fm(B.tip) : '') : '',
      arrived: B.status === 'arrived', working: B.status === 'inprogress', workLeft: (B.work || 0) + ' min left (demo clock)',
      pv: consult ? { initials: this.ev(B.pro).initials, bg: TINT.amber[0], fg: TINT.amber[1] } : sos ? { initials: 'SOS', bg: TINT.red[0], fg: TINT.red[1] } : { initials: this.prov(B.pro).initials, bg: this.prov(B.pro).bg, fg: this.prov(B.pro).fg },
      proSub: consult ? BE.role + ' · ' + BE.reg : sos ? 'Lead ' + (B.lead || '') + ' · ' + (B.vehicle || '') : PMAP_PRO[B.pro] ? PMAP_PRO[B.pro].badges.slice(0, 2).join(' · ') : '',
      notes: B.notes || '', hasNotes: !!B.notes, question: B.question || '', hasQuestion: !!B.question,
      track: () => this.go('track', { id: B.id }), resched: () => this.openResched(B.id), cancel: () => this.openCancel(B.id), rate: () => this.openRate(B.id), rebook: () => this.rebook(B),
      invoice: () => this.sheet('invoice', { id: B.id }), chat: (e) => { if (e && e.stopPropagation) e.stopPropagation(); if (consult || sos) this.toast('Chat opens with the ' + (consult ? 'expert' : 'team') + ' · masked contact'); else this.go('chat', { id: B.pro }); },
      call: (e) => { if (e && e.stopPropagation) e.stopPropagation(); this.toast('Calling through PG NET · your number stays private'); }, join: () => this.joinCall(B.id), checkin: () => this.startJob(B.id),
      help: () => this.openAgent('booking'), proGo: () => (consult ? this.go('expert', { id: B.pro }) : sos ? null : this.openPro(B.pro)),
      cal: () => this.toast('Added to your calendar'), docs: B.docs ? B.docs + ' document' + (B.docs > 1 ? 's' : '') + ' shared' : '', hasDocs: !!B.docs,
    };

    /* ---------- tracking ---------- */
    const TB = s.bookings.find((b) => b.id === p.id) || liveB || s.bookings[0];
    const total0 = TB.kind === 'sos' ? 14 : 22; const prog = TB.status === 'onway' ? Math.min(1, Math.max(0, 1 - (TB.eta || 0) / total0)) : TB.status === 'matching' ? 0 : 1;
    const track = {
      ...this.bv(TB), prog, vanX: Math.round((1 - prog) * (1 - prog) * 40 + 2 * (1 - prog) * prog * 165 + prog * prog * 300), vanY: Math.round((1 - prog) * (1 - prog) * 330 + 2 * (1 - prog) * prog * 200 + prog * prog * 150), progW: Math.round(prog * 100) + '%',
      eta: TB.status === 'onway' ? TB.eta + ' min' : TB.status === 'arrived' ? 'Arrived' : TB.status === 'inprogress' ? 'Working' : TB.status === 'completed' ? 'Done' : '…',
      arrival: TB.status === 'onway' ? 'Arrives about ' + this.clock(TB.eta) : TB.status === 'arrived' ? 'The team is at the door' : TB.status === 'inprogress' ? (TB.work || 0) + ' min of work left' : TB.status === 'completed' ? 'Job completed' : 'Finding a team',
      onway: TB.status === 'onway', arrived: TB.status === 'arrived', working: TB.status === 'inprogress', done: TB.status === 'completed',
      lead: TB.kind === 'sos' ? (TB.lead || 'Davide') : (PMAP_PRO[TB.pro] ? PMAP_PRO[TB.pro].team[0] : 'Team'), company: TB.proName, vehicle: TB.vehicle || 'Fiat Doblò · GT 518 ZM', code: this.code(TB),
      isSos: TB.kind === 'sos', notSos: TB.kind !== 'sos', leadI: (TB.kind === 'sos' ? (TB.lead || 'Davide') : (PMAP_PRO[TB.pro] ? PMAP_PRO[TB.pro].team[0] : 'T')).replace(/^(Arch|Ing)\.\s/, '')[0], tips: TB.kind === 'sos' ? (SOS_TIPS[TB.sosType] || []).map((x) => ({ t: x })) : [],
      freeCancel: TB.kind === 'sos', addr: TB.addr ? this.addr(TB.addr).line : '',
      call: () => this.toast('Calling ' + TB.proName + ' · masked number'), chat: () => (PMAP_PRO[TB.pro] ? this.go('chat', { id: TB.pro }) : this.toast('Chat with the team opened')), share: () => this.toast('Live status link copied · valid until the job ends'),
      checkin: () => this.startJob(TB.id), detail: () => this.replace('booking', { id: TB.id }), cancel: () => this.openCancel(TB.id), rate: () => this.openRate(TB.id),
    };

    /* ---------- shop ---------- */
    const SH = s.shop; const items = this.shopItems();
    const sfCount = (SH.f.stock ? 1 : 0) + (SH.f.rating ? 1 : 0) + (SH.f.free ? 1 : 0);
    const SSORT = [['popular', 'Most popular'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['rating', 'Highest rated']];
    const sChips = [];
    if (SH.f.stock) sChips.push({ label: 'In stock', go: () => this.setState({ shop: { ...SH, f: { ...SH.f, stock: false } } }) });
    if (SH.f.rating) sChips.push({ label: SH.f.rating + '+ stars', go: () => this.setState({ shop: { ...SH, f: { ...SH.f, rating: 0 } } }) });
    if (SH.f.free) sChips.push({ label: 'Free delivery', go: () => this.setState({ shop: { ...SH, f: { ...SH.f, free: false } } }) });
    const shop = {
      q: SH.q, onQ: (e) => this.setState({ shop: { ...SH, q: e.target.value } }), hasQ: !!SH.q, clearQ: () => this.setState({ shop: { ...SH, q: '' } }),
      cats: SHOP_CATS.map((c) => ({ label: c[0], icon: I[c[1]], cls: chip(SH.cat === c[0]), go: () => this.setState({ shop: { ...SH, cat: c[0] } }) })),
      items: items.map((x) => this.pv(x.id)), count: items.length + ' products', empty: items.length === 0, hasItems: items.length > 0,
      cart: () => this.go('cart'), cartCount, hasCart: cartCount > 0,
      fLabel: sfCount ? 'Filters · ' + sfCount : 'Filters', fCls: sfCount ? 'tool on' : 'tool', sortLabel: SSORT.find((x) => x[0] === SH.sort)[1],
      filters: () => this.setState({ draftSF: { ...SH.f }, sheet: 'sfilters' }), sort: () => this.sheet('ssort'),
      chips: sChips, hasChips: sChips.length > 0, clear: () => this.setState({ shop: { ...SH, q: '', f: { stock: false, rating: 0, free: false } } }),
      showBulk: (SH.cat === 'All' || SH.cat === 'Construction') && !SH.q, rfq: () => this.startRfq('cement'), ask: () => this.openAgent('shop'),
      deliver: 'Deliver to ' + this.addr(s.addrId).label, addr: () => this.sheet('address', { mode: 'pick' }),
      showHero: SH.cat === 'All' && !SH.q && !sfCount, hero: this.pv('r9'),
    };
    const dSF = s.draftSF || SH.f;
    const sCount = this.shopItems.call({ state: { shop: { ...SH, f: dSF } } }).length;
    const sfilters = {
      stock: dSF.stock ? 'tog on' : 'tog', free: dSF.free ? 'tog on' : 'tog', tStock: () => this.setState({ draftSF: { ...dSF, stock: !dSF.stock } }), tFree: () => this.setState({ draftSF: { ...dSF, free: !dSF.free } }),
      ratings: [0, 4.5, 4.7, 4.8].map((v) => ({ label: v ? v + '+' : 'Any', cls: chip(dSF.rating === v), go: () => this.setState({ draftSF: { ...dSF, rating: v } }) })),
      reset: () => this.setState({ draftSF: { stock: false, rating: 0, free: false } }), apply: () => this.setState({ shop: { ...SH, f: dSF }, sheet: null }),
      cta: sCount ? 'Show ' + sCount + ' products' : 'No products match', ctaCls: btn(sCount > 0),
    };
    const ssort = { items: SSORT.map((x) => ({ label: x[1], on: SH.sort === x[0], go: () => this.setState({ shop: { ...SH, sort: x[0] }, sheet: null }) })) };

    /* ---------- product ---------- */
    const PD = PMAP[n === 'product' ? p.id : 'r9'] || PMAP.r9; const pd = s.pd; const sel = PD.sellers[pd.seller] || PD.sellers[0];
    const unitP = this.unitPrice(PD, pd.seller, pd.qty);
    const product = {
      ...this.pv(PD.id), desc: PD.desc, specs: PD.specs.map((x) => ({ t: x })), qty: pd.qty, unitP: fm(unitP), lineP: fm(unitP * pd.qty),
      inc: () => this.setState({ pd: { ...pd, qty: Math.min(PD.stock || 1, pd.qty + (PD.cat === 'Construction' && pd.qty >= 10 ? 10 : 1)) } }), dec: () => this.setState({ pd: { ...pd, qty: Math.max(1, pd.qty - (PD.cat === 'Construction' && pd.qty > 10 ? 10 : 1)) } }),
      hasTiers: !!PD.tiers, tiers: (PD.tiers || []).map((x, k, arr) => { const on = pd.seller === 0 && pd.qty >= x[0] && (!arr[k + 1] || pd.qty < arr[k + 1][0]); return { range: arr[k + 1] ? x[0] + '–' + (arr[k + 1][0] - 1) : x[0] + '+', price: fm(x[1]), cls: on ? 'tier on' : 'tier', go: () => this.setState({ pd: { ...pd, qty: x[0], seller: 0 } }) }; }),
      offers: PD.sellers.map((o, k) => ({ name: o[0], date: o[1], fee: o[2] ? '+' + fm(o[2]) + ' delivery' : 'Free delivery', price: fm(this.unitPrice(PD, k, pd.qty)), rating: o[4], best: k === 0, cls: pd.seller === k ? 'offer on' : 'offer', go: () => this.setState({ pd: { ...pd, seller: k } }) })),
      offersN: PD.sellers.length + (PD.sellers.length === 1 ? ' seller' : ' sellers'), sel: sel[0], selDate: sel[1], selFee: sel[2] ? fm(sel[2]) + ' delivery' : 'Free delivery',
      bulk: PD.cat === 'Construction' || PD.cat === 'Cleaning', rfq: () => this.startRfq(PD.id), ask: () => this.openAgent('product', null, { product: PD.id }),
      share: () => this.toast('Product link copied'), dots: [0, 1, 2].map((k) => ({ cls: pd.img === k ? 'dot on' : 'dot', go: () => this.setState({ pd: { ...pd, img: k } }) })), rot: [0, -8, 8][pd.img], scale: [1, 1.12, 0.92][pd.img],
      related: PRODUCTS.filter((x) => x.cat === PD.cat && x.id !== PD.id).slice(0, 3).map((x) => this.pv(x.id)), hasRelated: PRODUCTS.some((x) => x.cat === PD.cat && x.id !== PD.id),
    };

    /* ---------- cart & checkout ---------- */
    const lines = this.cartLines(); const ct = this.cartTotals(); const groups = {};
    lines.forEach((l) => { (groups[l.seller[0]] = groups[l.seller[0]] || []).push(l); });
    const cart = {
      empty: !lines.length, has: lines.length > 0, count: ct.count + (ct.count === 1 ? ' item' : ' items'),
      groups: Object.keys(groups).map((g) => ({ seller: g, date: 'Arrives ' + groups[g][0].seller[1], fee: Math.max(...groups[g].map((l) => l.seller[2])) ? fm(Math.max(...groups[g].map((l) => l.seller[2]))) + ' delivery' : 'Free delivery', lines: groups[g].map((l) => ({ ...this.pv(l.id), qty: l.qty, unitP: fm(l.price) + ' ' + l.p.unitNote, line: fm(l.line), inc: () => this.setQty(l.id, 1), dec: () => this.setQty(l.id, -1), rm: () => this.setQty(l.id, -l.qty) })) })),
      sub: fm(ct.sub), delivery: ct.delivery ? fm(ct.delivery) : 'Free', vat: fm(ct.vat), total: fm(ct.total), sellers: ct.sellers > 1 ? ct.sellers + ' sellers · one payment' : '1 seller', site: ct.site,
      quote: () => { const l = lines.find((x) => x.p.cat === 'Construction') || lines[0]; this.startRfq(l.id); }, shop: () => this.tab('shop'), ask: () => this.openAgent('cart'),
      points: Math.round(ct.total / 10),
    };
    const co = s.co || { addrId: 'a1', window: 'Standard', unload: 'none', contact: '', access: '', payId: 'p1', invoice: false, vat: '', sdi: '', err: '' };
    const unloadFee = co.unload === 'crane' ? 35 : co.unload === 'tail' ? 15 : 0; const ct2 = this.cartTotals(unloadFee);
    const coSet = (patch) => this.setState((st) => ({ co: { ...st.co, ...patch, err: '' } }));
    const checkout = {
      addrs: s.addresses.map((x) => ({ label: x.label, line: x.line, icon: I[x.icon], cls: co.addrId === x.id ? 'opt on' : 'opt', go: () => coSet({ addrId: x.id }) })), newAddr: () => this.sheet('newaddr', { label: '', line: '', note: '', site: ct.site }),
      site: ct.site, windows: (ct.site ? ['07:00–09:00', '09:00–12:00', '13:00–17:00'] : ['Standard', '09:00–13:00', '14:00–18:00']).map((x) => ({ label: x, cls: chip(co.window === x), go: () => coSet({ window: x }) })),
      unloads: [['none', 'Kerbside', 'Free'], ['tail', 'Tail lift', '+' + fm(15)], ['crane', 'Crane truck', '+' + fm(35)]].map((x) => ({ label: x[1], fee: x[2], cls: co.unload === x[0] ? 'opt on' : 'opt', go: () => coSet({ unload: x[0] }) })),
      contact: co.contact, onContact: (e) => coSet({ contact: e.target.value }), access: co.access, onAccess: (e) => coSet({ access: e.target.value }),
      pay: (s.payments.find((x) => x.id === co.payId) || s.payments[0]).label, payIcon: I[(s.payments.find((x) => x.id === co.payId) || s.payments[0]).icon], changePay: () => this.sheet('pay', { target: 'co' }),
      invoice: co.invoice, invCls: co.invoice ? 'tog on' : 'tog', tInvoice: () => coSet({ invoice: !co.invoice }), vat: co.vat, onVat: (e) => coSet({ vat: e.target.value }), sdi: co.sdi, onSdi: (e) => coSet({ sdi: e.target.value }),
      err: co.err, hasErr: !!co.err, sub: fm(ct2.sub), delivery: fm(ct2.delivery), vatAmt: fm(ct2.vat), total: fm(ct2.total), count: ct.count + ' items from ' + ct.sellers + (ct.sellers === 1 ? ' seller' : ' sellers'),
      unloadFee: unloadFee ? fm(unloadFee) : '', hasUnload: !!unloadFee,
    };

    /* ---------- RFQ & quotes ---------- */
    const rq = s.rfq || { pid: 'cement', qty: 400, addrId: 'a3', date: '15', target: '', notes: '', err: '' }; const RP = PMAP[rq.pid];
    const rqSet = (patch) => this.setState((st) => ({ rfq: { ...st.rfq, ...patch, err: '' } }));
    const rfq = {
      ...this.pv(RP.id), qty: rq.qty, onQty: (e) => rqSet({ qty: parseInt(e.target.value.replace(/\D/g, ''), 10) || 0 }), unit: RP.unitNote.replace('per ', ''),
      est: rq.qty ? 'List price ' + fm(this.unitPrice(RP, 0, rq.qty) * rq.qty) + ' · suppliers usually beat it' : '',
      addrs: s.addresses.map((x) => ({ label: x.label, line: x.line, icon: I[x.icon], cls: rq.addrId === x.id ? 'opt on' : 'opt', go: () => rqSet({ addrId: x.id }) })),
      days: DAYS.map((d) => ({ d: d[0], n: d[1], cls: rq.date === d[1] ? 'day on' : 'day', go: () => rqSet({ date: d[1] }) })),
      target: rq.target, onTarget: (e) => rqSet({ target: e.target.value }), notes: rq.notes, onNotes: (e) => rqSet({ notes: e.target.value }), err: rq.err, hasErr: !!rq.err,
      products: PRODUCTS.filter((x) => x.cat === 'Construction' || x.cat === 'Cleaning').map((x) => ({ label: x.name.split(' ').slice(0, 3).join(' '), cls: chip(rq.pid === x.id), go: () => rqSet({ pid: x.id }) })),
    };
    const Q = s.quotes.find((q) => q.id === p.id) || s.quotes[0] || { id: '', pid: 'cement', qty: 0, offers: [], status: 'waiting', addrId: 'a3', date: '15' };
    const quote = { ...this.qv(Q), offers: Q.offers.map((o, k) => ({ seller: o.seller, unit: fm(o.unit), total: fm(o.unit * Q.qty), eta: o.eta, rating: o.rating, best: k === 0, accepted: Q.status === 'accepted' && Q.acceptedK === k, canAccept: Q.status === 'ready', go: () => this.acceptQuote(Q.id, k) })), waiting: Q.status === 'waiting', ready: Q.status !== 'waiting' };
    return this.renderRest({ s, t, n, p, r, H, F, A, NOA, hdr: () => hdr, ft: () => ft, fm, chip, btn, cartCount, unread, auth, onboarding, home, search, list, filters, sort, pro, wizard, bookings, booking, track, shop, sfilters, ssort, product, cart, checkout, rfq, quote, addr, ic });
  }

  ov(o) {
    const st = STATUS[o.status] || ['', 'teal']; const t = TINT[st[1]];
    const first = PMAP[o.items[0][0]];
    return { id: o.id, date: o.date, seller: o.seller, status: st[0], sBg: t[0], sFg: t[1], total: this.fm(o.total), eta: o.eta, title: first.name.split(' ').slice(0, 3).join(' ') + (o.items.length > 1 ? ' + ' + (o.items.length - 1) + ' more' : ''), qty: o.items.reduce((a, x) => a + x[1], 0) + ' items', ...this.pvArt(first.id), go: () => this.go('order', { id: o.id }) };
  }
  pvArt(id) { const a = ART[id]; const o = { tint: PMAP[id].tint }; for (let k = 0; k < 6; k++) { o['a' + k] = a[k] ? a[k][0] : ''; o['f' + k] = a[k] ? a[k][1] : 'none'; } return o; }
  qv(q) {
    const st = STATUS[q.status] || ['', 'amber']; const t = TINT[st[1]]; const P = PMAP[q.pid];
    return { id: q.id, name: P.name, qty: q.qty.toLocaleString('en-GB') + ' ' + P.unitNote.replace('per ', '') + (q.qty === 1 ? '' : 's'), status: st[0], sBg: t[0], sFg: t[1], site: this.addr(q.addrId).label + ' · ' + this.addr(q.addrId).line.split(',')[0], date: 'Needed by ' + ((DAYS.find((d) => d[1] === q.date) || ['', q.date])[0]) + ' ' + q.date + ' Dec', valid: q.valid, ...this.pvArt(P.id), go: () => this.go('quote', { id: q.id }) };
  }
  clock(min) { const t = 9 * 60 + 41 + min; return String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }

  renderRest(c) {
    const { s, n, p, r, H, F, A, fm, chip, btn, cartCount } = c;
    const back = () => this.back();

    /* ---------- consulting ---------- */
    const modeIcon = { Chat: 'chat', 'Video call': 'video', 'In person': 'user' };
    const modes = ['Chat', 'Video call', 'In person'].map((m) => ({ label: m, icon: I[modeIcon[m]], cls: s.cmode === m ? 'mode on' : 'mode', go: () => this.setState({ cmode: m }) }));
    const consult = {
      modes, modeNote: { Chat: 'Written answers within 4 hours, documents welcome.', 'Video call': 'Face to face online. The join link opens 10 minutes before.', 'In person': 'At the expert’s studio or on site. Travel fee shown before booking.' }[s.cmode],
      areas: AREAS.map((x) => ({ label: x.label, icon: I[x.icon], bg: TINT[x.tint][0], fg: TINT[x.tint][1], count: ((k) => k + (k === 1 ? ' expert' : ' experts'))(EXPERTS.filter((e) => e.areas.includes(x.id)).length), go: () => this.openArea(x.id) })),
      top: ['gb', 'sk', 'lf'].map((id) => this.ev(id)), all: () => this.openArea('All'), ask: () => this.openAgent('consult'),
      sugg: AG_CTX.consult.sugg.map((x) => ({ label: x[0], icon: I[x[1]], go: () => this.openAgent('consult', x[0]) })),
      how: [['Pick an area', 'Every expert is checked with their professional body.'], ['Book a slot', 'Chat, video or in person. Your card is only held.'], ['Get your answer', 'Notes and documents stay in your bookings.']].map((x, k) => ({ n: k + 1, t: x[0], d: x[1] })),
    };
    const X = s.ex; const exps = this.expertsList();
    const exCount = (X.f.lang !== 'Any' ? 1 : 0) + (X.f.maxFee ? 1 : 0);
    const ESORT = [['rating', 'Highest rated'], ['price', 'Lowest fee'], ['exp', 'Most experienced']];
    const exChips = [];
    if (X.f.lang !== 'Any') exChips.push({ label: 'Speaks ' + X.f.lang, go: () => this.setState({ ex: { ...X, f: { ...X.f, lang: 'Any' } } }) });
    if (X.f.maxFee) exChips.push({ label: 'Up to ' + fm(X.f.maxFee), go: () => this.setState({ ex: { ...X, f: { ...X.f, maxFee: 0 } } }) });
    const experts = {
      title: X.area === 'All' ? 'All experts' : AMAP[X.area].label,
      areas: [{ id: 'All', short: 'All' }].concat(AREAS).map((x) => ({ label: x.short, cls: chip(X.area === x.id), go: () => this.setState({ ex: { ...X, area: x.id } }) })),
      modes, list: exps.map((e) => this.ev(e.id)), count: exps.length + (exps.length === 1 ? ' verified expert' : ' verified experts'), empty: exps.length === 0, has: exps.length > 0,
      fLabel: exCount ? 'Filters · ' + exCount : 'Filters', fCls: exCount ? 'tool on' : 'tool', sortLabel: ESORT.find((x) => x[0] === X.sort)[1],
      filters: () => this.setState({ draftEF: { ...X.f }, sheet: 'efilters' }), sort: () => this.sheet('esort'), chips: exChips, hasChips: exChips.length > 0,
      clear: () => this.setState({ ex: { ...X, area: 'All', f: { online: false, lang: 'Any', maxFee: 0 } } }), ask: () => this.openAgent('consult'),
    };
    const dEF = s.draftEF || X.f;
    const eCount = this.expertsList.call({ state: { ex: { ...X, f: dEF }, cmode: s.cmode } }).length;
    const efilters = {
      langs: ['Any', 'English', 'German', 'French', 'Spanish'].map((l) => ({ label: l, cls: chip(dEF.lang === l), go: () => this.setState({ draftEF: { ...dEF, lang: l } }) })),
      fees: [0, 50, 80].map((v) => ({ label: v ? 'Up to ' + fm(v) : 'Any fee', cls: chip(dEF.maxFee === v), go: () => this.setState({ draftEF: { ...dEF, maxFee: v } }) })),
      mode: s.cmode.toLowerCase(), reset: () => this.setState({ draftEF: { online: false, lang: 'Any', maxFee: 0 } }), apply: () => this.setState({ ex: { ...X, f: dEF }, sheet: null }),
      cta: eCount ? 'Show ' + eCount + ' experts' : 'No experts match', ctaCls: btn(eCount > 0),
    };
    const esort = { items: ESORT.map((x) => ({ label: x[1], on: X.sort === x[0], go: () => this.setState({ ex: { ...X, sort: x[0] }, sheet: null }) })) };
    const EX = EMAP[n === 'expert' ? p.id : (s.cb ? s.cb.eid : 'gb')] || EMAP.gb;
    const expert = {
      ...this.ev(EX.id),
      fees: ['Chat', 'Video call', 'In person'].map((m) => ({ mode: m, icon: I[modeIcon[m]], fee: EX.fees[m] ? fm(EX.fees[m]) : 'Free', note: { Chat: 'Reply within 4 h', 'Video call': '30 min session', 'In person': '60 min · studio or site' }[m], cls: s.cmode === m ? 'opt on' : 'opt', go: () => this.setState({ cmode: m }) })),
      checks: [[EX.body, EX.reg], ['Professional indemnity insurance', EX.ins.replace('Professional indemnity ', 'Cover up to ')], ['Identity and qualifications', 'Verified 3 Nov 2026']].map((x) => ({ t: x[0], d: x[1] })),
      verify: () => this.toast('Opens the public register entry for ' + EX.reg), share: () => this.toast('Profile link copied'),
      slots: ['Today 16:30', 'Today 18:00', 'Tomorrow 09:00', 'Tomorrow 10:00', 'Fri 11:00'].map((x) => ({ label: x, go: () => this.startConsult(EX.id) })),
      reviewsL: [['Federica L.', 'Clear answers on my permit in 30 minutes. Sent a written summary the same day.'], ['Studio Nava', 'Booked a site visit through the app, report and quote arrived in two days.']].map((x) => ({ who: x[0], text: x[1] })),
      ask: () => this.openAgent('expert'),
    };

    /* ---------- consultation booking ---------- */
    const cb = s.cb || { eid: 'gb', step: 1, mode: 'Video call', dur: 30, reason: '', date: null, slot: null, question: '', docs: 0, consent: false, payId: 'p1', err: '' };
    const CE = EMAP[cb.eid]; const cfee = this.cbFee(cb); const cstep = (k) => (k < cb.step ? 'st done' : k === cb.step ? 'st on' : 'st');
    const reasons = CE.areas.map((a) => AMAP[a].label).concat(['Something else']);
    const cbook = {
      ...this.ev(CE.id), step1: cb.step === 1, step2: cb.step === 2, step3: cb.step === 3,
      steps: ['Session', 'Date', 'Confirm'].map((x, k) => ({ label: x, cls: cstep(k + 1), n: k + 1 < cb.step ? '✓' : String(k + 1) })),
      reasons: reasons.map((x) => ({ label: x, cls: cb.reason === x ? 'opt on' : 'opt', go: () => this.cbSet({ reason: x }) })),
      modes: ['Chat', 'Video call', 'In person'].map((m) => ({ label: m, icon: I[modeIcon[m]], fee: CE.fees[m] ? fm(CE.fees[m]) : 'Free', cls: cb.mode === m ? 'mode on' : 'mode', go: () => this.cbSet({ mode: m }) })),
      durs: [30, 60].map((d) => ({ label: d + ' min', cls: chip(cb.dur === d), go: () => this.cbSet({ dur: d }) })),
      days: DAYS.map((d) => ({ d: d[0], n: d[1], cls: cb.date === d[1] ? 'day on' : 'day', go: () => this.cbSet({ date: d[1], slot: null }) })),
      slots: ['09:00', '10:00', '11:00', '14:30', '16:30', '18:00'].map((x) => { const full = !!cb.date && ((cb.date === '10' && x < '12') || (cb.date === '12' && x === '14:30')); return { label: x, cls: full ? 'slot full' : cb.slot === x ? 'slot on' : 'slot', go: () => (full ? this.toast('Already booked') : this.cbSet({ slot: x })) }; }),
      hasDate: !!cb.date, noDate: !cb.date, tz: 'Times in Europe/Rome (CET)',
      question: cb.question, onQ: (e) => this.cbSet({ question: e.target.value }), docs: Array.from({ length: cb.docs }, (_, k) => ({ name: ['Floor plan.pdf', 'Photos.zip', 'Lease draft.pdf'][k % 3] })), canDoc: cb.docs < 3, addDoc: () => { this.cbSet({ docs: cb.docs + 1 }); this.toast('Document attached'); },
      consent: cb.consent ? 'box on' : 'box', tConsent: () => this.cbSet({ consent: !cb.consent }),
      sumWhen: cb.date ? (DAYS.find((d) => d[1] === cb.date) || ['', ''])[0] + ' ' + cb.date + ' Dec · ' + (cb.slot || '') : '', sumMode: cb.mode + ' · ' + cb.dur + ' min',
      lines: [[cb.mode + ' · ' + cb.dur + ' min', fm(cfee.sub)], ['VAT 22%', fm(cfee.vat)]].map((x) => ({ l: x[0], v: x[1] })), total: fm(cfee.total),
      pay: (s.payments.find((x) => x.id === cb.payId) || s.payments[0]).label, changePay: () => this.sheet('pay', { target: 'cb' }),
      err: cb.err, hasErr: !!cb.err, reasonTxt: cb.reason,
    };
    const callB = s.call ? s.bookings.find((b) => b.id === s.call.id) : null; const CEX = callB && EMAP[callB.pro] ? EMAP[callB.pro] : EMAP.gb;
    const secs = s.call ? s.call.secs : 0;
    const call = {
      ...this.ev(CEX.id), connecting: secs < 3, live: secs >= 3, time: String(Math.floor(Math.max(0, secs - 3) / 60)).padStart(2, '0') + ':' + String(Math.max(0, secs - 3) % 60).padStart(2, '0'),
      micCls: s.call && !s.call.mic ? 'cbtn off' : 'cbtn', camCls: s.call && !s.call.cam ? 'cbtn off' : 'cbtn', camOff: !!(s.call && !s.call.cam), camOn: !(s.call && !s.call.cam),
      mic: () => this.setState({ call: { ...s.call, mic: !s.call.mic } }), cam: () => this.setState({ call: { ...s.call, cam: !s.call.cam } }),
      chat: () => this.toast('In-call chat: files you share land in the booking'), end: () => this.endCall(), reason: callB ? callB.reason : '',
    };

    /* ---------- SOS ---------- */
    const so = s.sos || { type: null, desc: '', photos: 0, addrId: 'a1', err: '' }; const ST = SOS_TYPES.find((x) => x.id === so.type);
    const soSet = (patch) => this.setState((st) => ({ sos: { ...st.sos, ...patch, err: '' } }));
    const sos = {
      types: SOS_TYPES.map((x) => ({ label: x.label, sub: x.sub, icon: I[x.icon], cls: so.type === x.id ? 'sost on' : 'sost', go: () => soSet({ type: x.id }) })),
      picked: !!ST, notPicked: !ST, fee: ST ? fm(ST.fee) : '', feeVat: ST ? fm(ST.fee * 1.22) : '', team: ST ? ST.team : '', tips: ST ? SOS_TIPS[ST.id].map((x) => ({ t: x })) : [],
      addr: this.addr(so.addrId).line, addrLabel: this.addr(so.addrId).label, changeAddr: () => this.sheet('address', { mode: 'sos' }),
      desc: so.desc, onDesc: (e) => soSet({ desc: e.target.value }), photos: Array.from({ length: so.photos }, (_, k) => ({ k })), canPhoto: so.photos < 3, addPhoto: () => soSet({ photos: so.photos + 1 }),
      hold: s.hold, holdW: s.hold + '%', holding: s.hold > 0, holdTxt: s.hold > 0 ? 'Keep holding…' : 'Hold to request help', start: () => this.holdStart(), end: () => this.holdEnd(),
      err: so.err, hasErr: !!so.err, call112: () => this.dialog({ title: 'Call 112?', body: 'For fire, gas smells, injuries or anyone in danger, call emergency services first. PG NET sends cleanup and repair teams, not first responders.', okLabel: 'Call 112', danger: true, ok: () => { this.setState({ dialog: null }); this.toast('Demo: this would dial 112'); } }),
    };
    const SM = s.bookings.find((b) => b.id === p.id) || s.bookings[0];
    const sosmatch = { title: SM.title, addr: SM.addr ? this.addr(SM.addr).line : '', tips: (SOS_TIPS[SM.sosType] || SOS_TIPS.other).map((x) => ({ t: x })), cancel: () => { this.updBooking(SM.id, { status: 'cancelled', refund: 'Cancelled before a team was assigned · nothing charged' }); this.setState({ stack: [{ n: 'home', p: {} }] }); this.toast('Request cancelled · nothing charged'); } };

    /* ---------- agent ---------- */
    const ch = this.chat() || { id: '', ctx: 'home', msgs: [], chips: [] }; const ctx = AG_CTX[ch.ctx] || AG_CTX.home;
    const msgs = ch.msgs.map((m, k) => {
      const o = { isUser: m.role === 'user', isBot: m.role === 'bot', text: m.text || '', isExperts: m.type === 'experts', isPros: m.type === 'pros', isProducts: m.type === 'products', isOffers: m.type === 'offers', isSos: m.type === 'sos', isBooking: m.type === 'booking', isProgress: m.type === 'progress', isLink: m.type === 'link', last: k === ch.msgs.length - 1 };
      if (o.isBot) { const f = s.fb[m.mid]; o.upCls = f === 'up' ? 'fb on' : 'fb'; o.downCls = f === 'down' ? 'fb on' : 'fb'; o.up = () => { this.setState((st) => ({ fb: { ...st.fb, [m.mid]: 'up' } })); this.toast('Thanks for the feedback'); }; o.down = () => { this.setState((st) => ({ fb: { ...st.fb, [m.mid]: 'down' } })); this.toast('Thanks · this helps us improve'); }; o.copy = () => this.toast('Copied'); }
      o.experts = o.isExperts ? m.ids.map((id) => this.ev(id)) : [];
      o.pros = o.isPros ? m.ids.map((id) => this.prov(id)) : [];
      o.products = o.isProducts ? m.ids.map((id) => this.pv(id)) : [];
      if (o.isOffers) {
        const cat = ch.cat || 'cleaning'; const size = ch.size || CMAP[cat].size;
        const win = /window/i.test(ch.job || ''); const fit = (x) => x.cat === cat && (win ? x.sub === 'Windows' || x.sub === 'Offices' : x.sub !== 'Windows');
        const cands = PROS.filter((x) => fit(x) && x.unit !== 'hour').concat(PROS.filter((x) => fit(x) && x.unit === 'hour')).slice(0, 3);
        const pick = cands.length ? cands : PROS.slice(0, 3);
        const tags = ['Best match', 'Lowest price', 'Fastest reply'];
        const priced = pick.map((x) => ({ x, total: this.wzPrice({ pro: x.id, size: x.unit === 'hour' ? 4 : size, extras: {}, promoOk: false }).total }));
        const cheapest = Math.min(...priced.map((y) => y.total)); const fastest = Math.min(...pick.map((y) => y.resp));
        o.offers = priced.map((y, k) => ({ ...this.prov(y.x.id), total: fm(y.total), tag: k === 0 ? tags[0] : y.total === cheapest ? tags[1] : y.x.resp === fastest ? tags[2] : 'Verified', why: k === 0 ? 'Top rated for this job, ' + y.x.reviews + ' reviews' : y.total === cheapest ? 'Cheapest total including VAT' : 'Replies in ' + y.x.resp + ' min', when: ch.when ? ch.when[0] + ' ' + ch.when[1] + ' Dec, ' + ch.when[2] : '', go: () => this.agentBook(ch.id, y.x.id) }));
      } else o.offers = [];
      o.sosLabel = o.isSos ? (SOS_TYPES.find((x) => x.id === m.sos) || SOS_TYPES[0]).label : ''; o.sosGo = () => this.openSos(m.sos);
      o.bk = o.isBooking ? this.bv(s.bookings.find((b) => b.id === m.id) || s.bookings[0]) : this.bv(s.bookings[0]);
      o.stages = o.isProgress ? ['Reading your request', 'Contacting nearby verified companies', 'Comparing prices and reviews', 'Preparing your offers'].map((x, i) => ({ t: x, done: i < m.stage, on: i === m.stage, wait: i > m.stage })) : [];
      o.linkLabel = m.label || ''; o.linkGo = () => (m.go === 'rfq' ? this.startRfq('cement') : null);
      return o;
    });
    const agent = {
      title: ctx.title, intro: ctx.intro, empty: !ch.msgs.length, hasMsgs: ch.msgs.length > 0, msgs,
      sugg: ctx.sugg.map((x) => ({ label: x[0], icon: I[x[1]], go: () => this.send(x[0]) })),
      chips: (ch.chips || []).map((x) => ({ label: x, go: () => this.send(x) })), hasChips: !!(ch.chips && ch.chips.length) && !s.typing,
      typing: s.typing, typingLabel: s.typingLabel || 'Thinking…', listening: s.listening, notListening: !s.listening,
      msg: s.msg, onMsg: (e) => this.setState({ msg: e.target.value }), onKey: (e) => { if (e.key === 'Enter') this.send(s.msg); }, send: () => this.send(s.msg), canSend: !!s.msg.trim(), sendCls: s.msg.trim() ? 'send on' : 'send',
      mic: () => this.mic(), history: () => this.sheet('history'), fresh: () => this.openAgent(ch.ctx), close: () => this.closeAgent(), human: () => this.send('Talk to a person'),
      product: this.pv(ch.product || 'r9'), hasProduct: !!ch.product, productName: ch.product ? PMAP[ch.product].name : '',
    };
    const history = { items: s.chats.filter((x) => x.msgs.length).map((x) => ({ title: x.title, time: x.time, ctx: { home: 'Home', consult: 'Consulting', shop: 'Shop', product: 'Product', bookings: 'Bookings', booking: 'Booking', list: 'Services', pro: 'Company', sos: 'Emergency', account: 'Account', cart: 'Cart', expert: 'Expert' }[x.ctx] || 'Home', cls: x.id === s.active ? 'hrow on' : 'hrow', go: () => { this.setState({ active: x.id, sheet: null }); if (this.top().n !== 'agent') this.go('agent'); } })), fresh: () => { this.setState({ sheet: null }); this.openAgent(ch.ctx); } };
    history.empty = !history.items.length;

    /* ---------- account & settings ---------- */
    const tierNext = 2000; const row = (label, sub, icon, go, tint) => ({ label, sub, hasSub: !!sub, icon: I[icon], bg: TINT[tint || 'teal'][0], fg: TINT[tint || 'teal'][1], go });
    const account = {
      name: 'Marco Rossi', email: 'marco.rossi@example.com', company: 'Rossi Studio Srl · Business account', points: s.points.toLocaleString('en-GB'), tier: s.points >= tierNext ? 'Platinum' : 'Gold', toNext: Math.max(0, tierNext - s.points) + ' points to Platinum', barW: Math.min(100, Math.round(s.points / tierNext * 100)) + '%',
      g1: [row('Bookings', s.bookings.length + ' services and consultations', 'calendar', () => this.tab('bookings')), row('Orders and quotes', s.orders.length + (s.orders.length === 1 ? ' order · ' : ' orders · ') + s.quotes.length + (s.quotes.length === 1 ? ' quote' : ' quotes'), 'box', () => this.go('orders'), 'amber'), row('Saved', Object.values(s.favs).filter(Boolean).length + Object.values(s.favPros).filter(Boolean).length + ' items', 'heart', () => this.go('favorites'), 'red'), row('Notifications', unreadTxt(s), 'bell', () => this.go('notifs'), 'blue')],
      g2: [row('Addresses', s.addresses.length + ' saved', 'pin', () => this.go('addresses')), row('Payment methods', s.payments.length + ' saved', 'card', () => this.go('payments'), 'blue'), row('Currency', CUR[s.cur].label + ' (' + s.cur + ')', 'coins', () => this.sheet('currency'), 'amber'), row('Language', s.lang, 'globe', () => this.sheet('language'))],
      g3: [row('Become a partner', 'List your company or professional practice', 'briefcase', () => this.go('partner'), 'amber'), row('Help and support', 'Chat with us, 7 days a week', 'help', () => this.openAgent('account'), 'blue'), row('Legal and privacy', 'Terms, privacy, cookies, AI use', 'shield', () => this.sheet('legal'))],
      logout: () => this.dialog({ title: 'Log out?', body: 'You can log back in any time with your email.', okLabel: 'Log out', danger: true, ok: () => this.logout() }),
      rewards: () => this.toast('Use points at checkout: 100 points = ' + fm(1)),
    };
    function unreadTxt(st) { const u = st.notifs.filter((x) => x.unread).length; return u ? u + ' unread' : 'All caught up'; }
    const addresses = { items: s.addresses.map((x) => ({ label: x.label, line: x.line, note: x.note, hasNote: !!x.note, icon: I[x.icon], def: s.addrId === x.id, notDef: s.addrId !== x.id, setDef: () => { this.setState({ addrId: x.id }); this.toast(x.label + ' is now your default'); }, rm: () => (s.addresses.length < 2 ? this.toast('Keep at least one address') : this.dialog({ title: 'Delete ' + x.label + '?', body: x.line, okLabel: 'Delete', danger: true, ok: () => { this.setState((st) => ({ addresses: st.addresses.filter((y) => y.id !== x.id), addrId: st.addrId === x.id ? st.addresses.find((y) => y.id !== x.id).id : st.addrId, dialog: null })); this.toast('Address deleted'); } })) })), add: () => this.sheet('newaddr', { label: '', line: '', note: '' }) };
    const defPay = s.defPay || 'p1';
    const payments = { items: s.payments.map((x) => ({ label: x.label, sub: x.sub, icon: I[x.icon], def: defPay === x.id, notDef: defPay !== x.id, setDef: () => { this.setState({ defPay: x.id }); this.toast(x.label + ' is now your default'); }, rm: () => (s.payments.length < 2 ? this.toast('Keep at least one payment method') : (this.setState((st) => ({ payments: st.payments.filter((y) => y.id !== x.id) })), this.toast('Payment method removed'))) })), add: () => this.sheet('addpay') };
    const orders = { orders: s.orders.map((o) => this.ov(o)), quotes: s.quotes.map((q) => this.qv(q)), hasQuotes: s.quotes.length > 0, hasOrders: s.orders.length > 0, empty: !s.orders.length && !s.quotes.length, shop: () => this.tab('shop') };
    const O = s.orders.find((o) => o.id === p.id) || s.orders[0];
    const oIdx = ['confirmed', 'dispatched', 'delivered'].indexOf(O.status);
    const order = {
      ...this.ov(O), steps: [['confirmed', 'Order confirmed'], ['dispatched', 'Dispatched'], ['delivered', 'Delivered']].map((x, k) => ({ label: x[1], cls: k < oIdx || O.status === 'delivered' ? 'tl done' : k === oIdx ? 'tl on' : 'tl' })),
      items: O.items.map((x) => ({ ...this.pvArt(x[0]), name: PMAP[x[0]].name, qty: x[1] + ' × ' + fm(x[2]), line: fm(x[1] * x[2]) })),
      addr: this.addr(O.addr).line, window: O.window || 'Standard delivery', unload: { crane: 'Crane truck', tail: 'Tail lift', none: 'Kerbside' }[O.unload || 'none'], pay: O.pay || 'Visa ending 4417', delivery: O.delivery ? fm(O.delivery) : 'Free', invoice: O.invoice ? 'E-invoice sent via SDI' : 'Receipt by email',
      delivered: O.status === 'delivered', notDelivered: O.status !== 'delivered', pod: 'Photo and signature at 09:42 · received by reception',
      inv: () => this.toast('Invoice PDF saved to Files'), problem: () => this.openAgent('account', 'Problem with order ' + O.id), reorder: () => { O.items.forEach((x) => this.addToCart(x[0], x[1], 0)); this.go('cart'); },
      track: () => this.toast('Live driver tracking opens on delivery day'),
    };
    const favP = PROS.filter((x) => s.favPros[x.id]); const favI = PRODUCTS.filter((x) => s.favs[x.id]);
    const favorites = { pros: favP.map((x) => this.prov(x.id)), prods: favI.map((x) => this.pv(x.id)), hasPros: favP.length > 0, hasProds: favI.length > 0, empty: !favP.length && !favI.length, explore: () => this.tab('home') };
    const notifs = { items: s.notifs.map((x) => ({ icon: I[x.icon], title: x.title, body: x.body, time: x.time, cls: x.unread ? 'nrow on' : 'nrow', unread: x.unread, go: () => this.openNotif(x) })), allRead: () => { this.setState((st) => ({ notifs: st.notifs.map((x) => ({ ...x, unread: false })) })); this.toast('All marked as read'); } };
    const CP = PMAP_PRO[n === 'chat' ? p.id : 'bs'] || PMAP_PRO.bs;
    const pchat = {
      ...this.prov(CP.id), msgs: (s.pchat[CP.id] || []).map((m) => ({ text: m.text, time: m.time, cls: m.me ? 'pm me' : 'pm' })), empty: !(s.pchat[CP.id] || []).length,
      msg: s.pmsg, onMsg: (e) => this.setState({ pmsg: e.target.value }), onKey: (e) => { if (e.key === 'Enter') this.sendP(CP.id); }, send: () => this.sendP(CP.id), sendCls: s.pmsg.trim() ? 'send on' : 'send',
      quick: ['Can you come earlier?', 'Parking is in the courtyard', 'Please bring a ladder'].map((x) => ({ label: x, go: () => this.setState({ pmsg: x }) })),
      call: () => this.toast('Calling ' + CP.name + ' · masked number'), safe: 'Keep payments in PG NET to stay covered by the PG NET Guarantee.',
    };
    const pa = s.partner;
    const partner = {
      name: pa.name, vat: pa.vat, onName: (e) => this.setState({ partner: { ...pa, name: e.target.value, err: '' } }), onVat: (e) => this.setState({ partner: { ...pa, vat: e.target.value, err: '' } }),
      cats: ['Cleaning', 'Removals', 'Renovation', 'Construction', 'Supplier', 'Professional'].map((x) => ({ label: x, cls: chip(pa.cat === x), go: () => this.setState({ partner: { ...pa, cat: x } }) })),
      err: pa.err || '', hasErr: !!pa.err, sent: pa.sent, form: !pa.sent,
      perks: [['Steady work nearby', 'Jobs matched to your area and services.'], ['Paid within 4 days', 'Customers pay upfront, we release after the job.'], ['Only 12% commission', 'No subscription to get started.']].map((x) => ({ t: x[0], d: x[1] })),
      docs: ['Company registration (visura camerale)', 'Liability insurance certificate', 'ID of the legal representative', 'Professional body registration, for experts'].map((x) => ({ t: x })),
      submit: () => { if (pa.name.trim().length < 2 || !/^(IT)?\d{11}$/i.test(pa.vat.replace(/\s/g, ''))) { this.setState({ partner: { ...pa, err: 'Enter the company name and an 11-digit VAT number' } }); return; } this.setState({ partner: { ...pa, sent: true } }); this.toast('Application sent'); },
      home: () => this.tab('home'),
    };

    /* ---------- success ---------- */
    const SK = p.kind || 'booking'; const SB = s.bookings.find((b) => b.id === p.id); const SO = s.orders.find((o) => o.id === p.id);
    const success = {
      title: SK === 'order' ? 'Order placed' : SK === 'consult' ? 'Consultation booked' : 'Booking requested',
      sub: SK === 'order' ? 'Sellers are preparing your order. We will notify you at every step.' : SK === 'consult' ? 'You will get a reminder the day before and a join link 10 minutes before.' : (SB && SB.status === 'confirmed' ? SB.proName + ' confirmed. ' : SB ? SB.proName + ' usually confirms within ' + (PMAP_PRO[SB.pro] ? PMAP_PRO[SB.pro].resp : 10) + ' minutes. ' : '') + 'Your card is only charged after the job.',
      ref: p.id || '', status: SB ? (STATUS[SB.status] || [''])[0] : SO ? (STATUS[SO.status] || [''])[0] : '',
      rows: SB ? [['When', SB.when + ' · ' + SB.time], [SB.kind === 'consult' ? 'Expert' : 'Company', SB.proName], ['Total', fm(SB.price.total)], ['Payment', SB.pay]] : SO ? [['Delivery', SO.eta], ['Seller', SO.seller], ['Total', fm(SO.total)], ['Payment', SO.pay]] : [],
      points: '+' + Math.round((SB ? SB.price.total : SO ? SO.total : 0) / 10) + ' points after completion',
      primary: SK === 'order' ? 'View order' : 'View booking', go: () => (SK === 'order' ? this.setState({ stack: [{ n: 'home', p: {} }, { n: 'bookings', p: {} }, { n: 'order', p: { id: p.id } }], btab: 'orders' }) : this.setState({ stack: [{ n: 'home', p: {} }, { n: 'bookings', p: {} }, { n: 'booking', p: { id: p.id } }], btab: 'up' })),
      home: () => this.tab('home'), cal: () => this.toast('Added to your calendar'), isOrder: SK === 'order', notOrder: SK !== 'order',
    };
    success.rows = success.rows.map((x) => ({ l: x[0], v: x[1] }));

    /* ---------- sheets ---------- */
    const sp = s.sp || {};
    const sh = {}; ['filters', 'sort', 'sfilters', 'ssort', 'efilters', 'esort', 'address', 'newaddr', 'pay', 'addpay', 'rate', 'cancel', 'resched', 'invoice', 'history', 'related', 'currency', 'language', 'legal'].forEach((k) => { sh[k] = s.sheet === k; });
    const addrSheet = { items: s.addresses.map((x) => ({ label: x.label, line: x.line, icon: I[x.icon], cls: (sp.mode === 'sos' ? so.addrId : s.addrId) === x.id ? 'opt on' : 'opt', go: () => { if (sp.mode === 'sos') this.setState((st) => ({ sos: { ...st.sos, addrId: x.id }, sheet: null })); else { this.setState({ addrId: x.id, sheet: null }); this.toast('Showing services near ' + x.label); } } })), add: () => this.sheet('newaddr', { label: '', line: '', note: '' }), locate: () => this.toast('Location: Via Roma 12, Milan (demo)') };
    const nf = { label: sp.label || '', line: sp.line || '', note: sp.note || '', site: !!sp.site, siteCls: sp.site ? 'tog on' : 'tog', err: sp.err || '', hasErr: !!sp.err,
      onLabel: (e) => this.setState({ sp: { ...sp, label: e.target.value, err: '' } }), onLine: (e) => this.setState({ sp: { ...sp, line: e.target.value, err: '' } }), onNote: (e) => this.setState({ sp: { ...sp, note: e.target.value } }), tSite: () => this.setState({ sp: { ...sp, site: !sp.site } }),
      sugg: !!sp.line && sp.line.length > 2 && !/\d{5}/.test(sp.line), suggs: ['Via Roma 12, 20121 Milan', 'Via Roma 3, 20090 Segrate', 'Viale Roma 40, 20090 Assago'].filter((x) => x.toLowerCase().indexOf((sp.line || '').toLowerCase().slice(0, 3)) >= 0 || true).slice(0, 3).map((x) => ({ label: x, go: () => this.setState({ sp: { ...sp, line: x, err: '' } }) })),
      save: () => this.addAddress() };
    const target = sp.target || 'wz'; const curPay = target === 'co' ? (s.co || {}).payId : target === 'cb' ? (s.cb || {}).payId : (s.wz || {}).payId;
    const paySheet = { items: s.payments.map((x) => ({ label: x.label, sub: x.sub, icon: I[x.icon], cls: curPay === x.id ? 'opt on' : 'opt', go: () => { if (target === 'co') this.setState((st) => ({ co: { ...st.co, payId: x.id }, sheet: null })); else if (target === 'cb') this.setState((st) => ({ cb: { ...st.cb, payId: x.id }, sheet: null })); else this.setState((st) => ({ wz: { ...st.wz, payId: x.id }, sheet: null })); } })), add: () => this.sheet('addpay', sp) };
    const addpay = { opts: [['paypal', 'PayPal', 'mail'], ['apple', 'Apple Pay', 'phone'], ['card', 'Test card', 'card']].map((x) => ({ label: x[1], icon: I[x[2]], go: () => this.addPayment(x[0]) })) };
    const rs = s.rateS || { id: '', stars: 0, tags: {}, comment: '', tip: 0 }; const RB = s.bookings.find((b) => b.id === rs.id) || s.bookings[0];
    const rate = { pro: RB.proName, title: RB.title, stars: [1, 2, 3, 4, 5].map((k) => ({ fill: k <= rs.stars ? '#E89A1C' : 'none', stroke: k <= rs.stars ? '#E89A1C' : '#B7C5CD', go: () => this.setState({ rateS: { ...rs, stars: k } }) })), label: ['Tap to rate', 'Poor', 'Below expectations', 'OK', 'Good', 'Excellent'][rs.stars],
      tags: (rs.stars && rs.stars < 4 ? ['Late', 'Missed spots', 'Poor communication', 'Damage', 'Price changed'] : ['On time', 'Careful work', 'Friendly team', 'Good value', 'Spotless result']).map((x) => ({ label: x, cls: chip(rs.tags[x]), go: () => this.setState({ rateS: { ...rs, tags: { ...rs.tags, [x]: !rs.tags[x] } } }) })),
      comment: rs.comment, onComment: (e) => this.setState({ rateS: { ...rs, comment: e.target.value } }), hasStars: rs.stars > 0, canTip: rs.stars >= 4 && RB.kind !== 'consult',
      tips: [0, 3, 5, 10].map((v) => ({ label: v ? fm(v) : 'No tip', cls: chip(rs.tip === v), go: () => this.setState({ rateS: { ...rs, tip: v } }) })), submit: () => this.submitRate(), cls: btn(rs.stars > 0), low: rs.stars > 0 && rs.stars < 3, help: () => { this.setState({ sheet: null }); this.openAgent('booking', 'Talk to a person'); } };
    const cs = s.cancelS || { id: '', reason: '' }; const CB = s.bookings.find((b) => b.id === cs.id) || s.bookings[0]; const cfeeV = this.cancelFee(CB);
    const cancel = { title: CB.title, when: CB.when + ' · ' + CB.time, reasons: ['Plans changed', 'Booked by mistake', 'Found another company', 'Price too high', 'Something else'].map((x) => ({ label: x, cls: cs.reason === x ? 'opt on' : 'opt', go: () => this.setState({ cancelS: { ...cs, reason: x } }) })),
      fee: cfeeV ? 'A late-cancellation fee of ' + fm(cfeeV) + ' applies. You get ' + fm(CB.price.total - cfeeV) + ' back.' : 'Free cancellation · you get ' + fm(CB.price.total) + ' back in 3–5 days.', feeCls: cfeeV ? 'note warn' : 'note ok',
      policy: 'Free until 24 h before the start or within 10 minutes of booking. Later cancellations cost ' + fm(25) + '. No fee if the company is late or cancels.',
      ok: () => this.confirmCancel(), cls: cs.reason ? 'btn danger' : 'btn danger off', keep: () => this.closeSheet(), resched: () => this.openResched(CB.id) };
    const rz = s.resched || { id: '', date: '', slot: '' };
    const resched = { days: DAYS.map((d) => ({ d: d[0], n: d[1], cls: rz.date === d[1] ? 'day on' : 'day', go: () => this.setState({ resched: { ...rz, date: d[1], slot: null } }) })), slots: SLOTS.map((x) => { const full = (FULL[rz.date] || []).indexOf(x) >= 0; return { label: x, cls: full ? 'slot full' : rz.slot === x ? 'slot on' : 'slot', go: () => (full ? this.toast('That time is fully booked') : this.setState({ resched: { ...rz, slot: x } })) }; }), ok: () => this.confirmResched(), cls: btn(!!(rz.date && rz.slot)), note: 'Free to move until 24 h before. The company confirms the new time.' };
    const IB = s.bookings.find((b) => b.id === sp.id) || s.bookings[0];
    const invoice = { no: 'INV-2026-' + IB.id.replace(/\D/g, ''), date: IB.when, seller: IB.proName, buyer: 'Rossi Studio Srl', lines: [[IB.title, fm(IB.price.sub + (IB.price.extras || 0) - (IB.price.disc || 0))], ['Service fee', fm(IB.price.fee)], ['VAT 22%', fm(IB.price.vat)]].map((x) => ({ l: x[0], v: x[1] })), total: fm(IB.price.total), pay: IB.pay, dl: () => { this.closeSheet(); this.toast('Invoice PDF saved to Files'); }, sdi: 'Electronic invoice sent to SDI · code M5UXCR1' };
    const rel = { title: sp.title || '', prods: (sp.prods || []).map((id) => this.pv(id)), svc: sp.svc ? sp.svc[0] : '', svcGo: () => { this.closeSheet(); if (sp.svc) this.startBooking(sp.svc[1]); }, hasSvc: !!sp.svc, done: () => this.closeSheet() };
    const currency = { items: Object.keys(CUR).map((k) => ({ label: CUR[k].label, code: k, sym: CUR[k].sym, on: s.cur === k, go: () => { this.setState({ cur: k, sheet: null }); this.toast('Prices now shown in ' + k + ' · you pay in EUR'); } })) };
    const language = { items: ['English', 'Italiano', 'Deutsch', 'Français', 'Español', 'Polski'].map((l) => ({ label: l, on: s.lang === l, go: () => { this.setState({ lang: l, sheet: null }); this.toast(l === 'English' ? 'Language: English' : l + ' selected · this demo shows English text'); } })) };
    const legal = { items: ['Terms of service', 'Privacy policy (GDPR)', 'Cookie settings', 'How we use AI', 'Report illegal content (DSA)'].map((x) => ({ label: x, go: () => this.toast(x + ' · opens the full document') })) };

    /* ---------- chrome: header, footer, tabs ---------- */
    const L = s.list; const unreadN = c.unread;
    if (n === 'list') H(CMAP[L.cat] ? CMAP[L.cat].label : 'Services', c.list.count + ' ' + c.list.near, A('agent', () => this.openAgent('list')));
    if (n === 'pro') H(c.pro.name, c.pro.cat + ' · since ' + c.pro.since, { ...A('heart', c.pro.fav), fill: c.pro.favFill }, A('share', c.pro.share));
    if (n === 'wizard') H(c.wizard.title, c.wizard.pro + ' · step ' + s.wz.step + ' of 4');
    if (n === 'booking') H(c.booking.title, c.booking.id, A('help', c.booking.help));
    if (n === 'track') H('Live tracking', c.track.id, A('share', c.track.share));
    if (n === 'product') H(c.product.cat, '', A('cart', () => this.go('cart'), cartCount ? String(cartCount) : ''), { ...A('heart', c.product.fav), fill: c.product.favFill });
    if (n === 'cart') H('Your cart', c.cart.count, A('agent', c.cart.ask));
    if (n === 'checkout') H('Checkout', c.checkout.count);
    if (n === 'rfq') H('Request a bulk quote', 'Suppliers reply within 2 hours');
    if (n === 'quote') H('Quote ' + c.quote.id, c.quote.status);
    if (n === 'experts') H(experts.title, experts.count, A('agent', experts.ask));
    if (n === 'expert') H(expert.name, expert.role + ' · ' + expert.exp, A('share', expert.share));
    if (n === 'cbook') H('Book a consultation', expert.name + ' · step ' + cb.step + ' of 3');
    if (n === 'sos') H('Emergency', 'Certified teams, 24/7');
    if (n === 'account') H('Account', '');
    if (n === 'addresses') H('Addresses', s.addresses.length + ' saved', A('plus', addresses.add));
    if (n === 'payments') H('Payment methods', 'Charged only after the job', A('plus', payments.add));
    if (n === 'orders') H('Orders and quotes', '');
    if (n === 'order') H('Order ' + order.id, order.status);
    if (n === 'favorites') H('Saved', '');
    if (n === 'notifs') H('Notifications', unreadN ? unreadN + ' unread' : 'All caught up', A('check', notifs.allRead));
    if (n === 'chat') H(pchat.name, pchat.resp, A('phone', pchat.call));
    if (n === 'partner') H('Become a partner', 'Free to join');
    const hdr = c.hdr();
    if (hdr.a1.fill === undefined) hdr.a1 = { ...hdr.a1, fill: 'none' };
    if (hdr.a2.fill === undefined) hdr.a2 = { ...hdr.a2, fill: 'none' };
    hdr.a1.stroke = hdr.a1.fill !== 'none' ? hdr.a1.fill : '#0F2A3D'; hdr.a2.stroke = hdr.a2.fill !== 'none' ? hdr.a2.fill : '#0F2A3D';

    if (n === 'pro') F({ label: 'Book now', sub: 'from ' + c.pro.from, go: c.pro.book, altLabel: 'Message', altGo: c.pro.chat });
    if (n === 'wizard') F({ label: s.wz.step < 4 ? 'Continue' : 'Confirm booking', amount: c.wizard.total, amountLabel: s.wz.step < 4 ? 'Estimated total' : 'Total · charged after the job', go: () => this.wzNext(), cls: s.wz.step === 3 && (!s.wz.date || !s.wz.slot) ? 'btn off' : 'btn' });
    if (n === 'product') { const PD = PMAP[p.id]; if (PD && PD.stock === 0) F({ label: 'Notify me when back', go: () => this.toast('We will notify you when it is back in stock'), amount: c.product.price, amountLabel: 'Out of stock' }); else F({ label: 'Add to cart', go: () => this.addToCart(p.id, s.pd.qty, s.pd.seller), amount: c.product.lineP, amountLabel: s.pd.qty + ' × ' + c.product.unitP, altLabel: 'Buy now', altGo: () => { this.addToCart(p.id, s.pd.qty, s.pd.seller); this.startCheckout(); } }); }
    if (n === 'cart' && c.cart.has) F({ label: 'Checkout', amount: c.cart.total, amountLabel: 'Total incl. VAT', go: () => this.startCheckout() });
    if (n === 'checkout') F({ label: 'Place order', amount: c.checkout.total, amountLabel: 'Total incl. VAT', go: () => this.placeOrder() });
    if (n === 'rfq') F({ label: 'Send request', sub: 'Free · no commitment', go: () => this.submitRfq() });
    if (n === 'expert') F({ label: 'Book a consultation', sub: expert.fee + ' ' + expert.feeUnit + ' · ' + s.cmode.toLowerCase(), go: expert.book, altLabel: 'Ask AI', altGo: expert.ask });
    if (n === 'cbook') F({ label: cb.step < 3 ? 'Continue' : 'Confirm booking', amount: cbook.total, amountLabel: cb.step < 3 ? cbook.sumMode : 'Held now · charged after the session', go: () => this.cbNext(), cls: cb.step === 2 && (!cb.date || !cb.slot) ? 'btn off' : 'btn' });
    if (n === 'partner' && !pa.sent) F({ label: 'Submit application', sub: 'We verify documents within 48 h', go: partner.submit });
    const ft = c.ft();

    const isTab = ['home', 'shop', 'consult', 'bookings'].indexOf(n) >= 0;
    const tabs = { show: isTab, items: [['home', 'Home', 'home'], ['shop', 'Shop', 'bag'], ['agent'], ['consult', 'Consult', 'briefcase'], ['bookings', 'Bookings', 'calendar']].map((x) => (x[0] === 'agent' ? { isAgent: true, isTab: false, label: 'Assistant', icon: I.agent, cls: '', go: () => this.openAgent({ home: 'home', shop: 'shop', consult: 'consult', bookings: 'bookings' }[n] || 'home') } : { isAgent: false, isTab: true, label: x[1], icon: I[x[2]], cls: n === x[0] ? 'tb on' : 'tb', go: () => this.tab(x[0]), badge: x[0] === 'bookings' && s.bookings.some((b) => b.status === 'onway') })) };
    tabs.items.forEach((x) => { x.hasBadge = !!x.badge; });

    const dark = ['splash', 'onboarding', 'call', 'sosmatch'].indexOf(n) >= 0;
    const pad = { t: hdr.show ? 104 : 0, b: ft.show ? 118 : isTab ? 112 : 32 };
    const d = s.dialog || {};
    return {
      I, r, sb: { fg: dark ? '#fff' : '#0F2A3D', bg: dark || n === 'track' ? 'transparent' : 'rgba(255,255,255,.96)', time: '9:41' }, hdr, ft, tabs, pad, scrKey: n + (p.id || ''),
      toast: { show: !!s.toast, text: s.toast ? s.toast.text : '', undo: !!(s.toast && s.toast.undo), doUndo: () => { if (s.toast && s.toast.undo) s.toast.undo(); this.setState({ toast: null }); } },
      sheetOn: !!s.sheet, sh, closeSheet: () => this.closeSheet(), stop: (e) => e.stopPropagation(),
      dlg: { show: !!s.dialog, title: d.title || '', body: d.body || '', okLabel: d.okLabel || 'OK', ok: d.ok || (() => this.setState({ dialog: null })), cancel: () => this.setState({ dialog: null }), okCls: d.danger ? 'btn danger' : 'btn' },
      auth: c.auth, onboarding: c.onboarding, home: c.home, search: c.search, list: c.list, filters: c.filters, sort: c.sort, pro: c.pro, wizard: c.wizard, bookings: c.bookings, booking: c.booking, track: c.track,
      shop: c.shop, sfilters: c.sfilters, ssort: c.ssort, product: c.product, cart: c.cart, checkout: c.checkout, rfq: c.rfq, quote: c.quote,
      consult, experts, efilters, esort, expert, cbook, call, sos, sosmatch, agent, history, account, addresses, payments, orders, order, favorites, notifs, pchat, partner, success,
      addrSheet, nf, paySheet, addpay, rate, cancel, resched, invoice, rel, currency, language, legal,
      splashGo: () => this.setState({ stack: [{ n: 'onboarding', p: {} }] }),
    };
  }
}
