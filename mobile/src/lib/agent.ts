import { AgentContext, BUILD_JOBS, CONTEXTS, EXPERTS, JOBS, TIMES } from '@/data/catalog';

/**
 * Scripted agent for the demo build. It reads the message with keyword rules and
 * answers with text, suggestion chips and rich cards. Swap `respond` for a real
 * model call later; the screens only depend on the Msg and Reply shapes.
 */

export type Msg =
  | { kind: 'user'; text: string }
  | { kind: 'bot'; text: string }
  | { kind: 'progress'; id: string; stage: number }
  | { kind: 'offers' }
  | { kind: 'summary'; id: string; pro: string; done?: boolean }
  | { kind: 'products'; ids: string[] }
  | { kind: 'experts'; ids: string[] }
  | { kind: 'dispatch'; id: string; title: string; dispatched?: boolean }
  | { kind: 'status' };

export type Chat = {
  id: string;
  ctx: AgentContext;
  product?: string;
  title: string;
  time: string;
  msgs: Msg[];
  chips: string[];
  flow?: 'askTime' | 'resched' | null;
  job?: string;
  area?: number;
  when?: string;
  experts?: string[];
  booked?: boolean;
  relatedShown?: boolean;
};

export type NewBooking = { day: string; title: string; company: string; time: string; price: string; consult?: boolean };

export type Reply = {
  msgs: Msg[];
  chips?: string[];
  flow?: Chat['flow'];
  job?: string;
  area?: number;
  when?: string;
  experts?: string[];
  /** Start the "contacting companies" progress, then show offers. */
  run?: boolean;
  booking?: NewBooking;
};

export const uid = (p: string) => p + Math.random().toString(36).slice(2, 9);
export const clip = (t: string) => (t.length > 34 ? t.slice(0, 32).trim() + '…' : t);

/** Size, unit and price factor for the chat's job (defaults to an office deep clean). */
export function jobInfo(c: Chat) {
  const j = JOBS[c.job ?? ''] ?? JOBS['Deep clean · office'];
  return { area: c.area ?? j[0], unit: j[1], factor: j[2] };
}

export function respond(c: Chat, raw: string): Reply {
  const t = raw.toLowerCase();
  const has = (re: RegExp) => re.test(t);
  const bot = (text: string): Msg => ({ kind: 'bot', text });
  const sugg = CONTEXTS[c.ctx].sugg.map((s) => s[0]);

  if (has(/meanwhile|what should i do/))
    return { msgs: [bot('If it is safe: switch off the electricity in that area, close the water mains, move valuables up and keep people away. The team handles the rest.')], chips: ['Share photos with the team', 'Call the team lead'] };
  if (has(/photo/))
    return { msgs: [bot('Photos help the team bring the right equipment. You can attach them right here in the chat.')], chips: ['What should I do meanwhile?', 'Call the team lead'] };
  if (has(/call the team/))
    return { msgs: [bot('Connecting you to the team lead. In this demo the call is simulated, but they already have your address and details.')], chips: ['What should I do meanwhile?'] };
  if (has(/^chat with/)) {
    const name = raw.slice(10);
    return { msgs: [bot(`Direct chat with ${name} is open. They usually reply within minutes, and every message stays in PG NET.`)], chips: ['Make it a monthly contract', 'Add related supplies'] };
  }
  if (has(/flood|leak|water damage|fire|smoke|spill|chemical|biohazard|urgent|emergency|sos/)) {
    const title = has(/fire|smoke/) ? 'Fire and smoke damage' : has(/spill|chemical/) ? 'Spill clean-up' : has(/bio/) ? 'Biohazard sanitization' : 'Flood and water extraction';
    return { msgs: [bot('Emergency logged at Via Roma 12. The nearest certified team is free right now.'), { kind: 'dispatch', id: uid('d'), title }], chips: ['What should I do meanwhile?', 'Share photos with the team'] };
  }

  const em = t.match(/book (a chat consultation|a video call|an in-person visit)(?: with (.+))?/);
  if (em || (has(/prefer in person/) && c.experts)) {
    const kind = em ? em[1] : 'an in-person visit';
    const e = Object.values(EXPERTS).find((x) => em?.[2]?.includes(x.name.toLowerCase())) ?? EXPERTS[(c.experts ?? ['gb'])[0]];
    const label = ({ 'a chat consultation': 'Chat consultation', 'a video call': 'Video call', 'an in-person visit': 'In-person visit' } as Record<string, string>)[kind];
    const price = kind === 'an in-person visit' ? e.visit : e.price;
    const note = kind === 'a video call' ? 'The call link appears here 10 minutes before.' : kind === 'a chat consultation' ? 'The chat opens here at the booked time.' : 'They come to Via Roma 12 and log the visit in the app.';
    return {
      msgs: [bot(`Booked: ${label.toLowerCase()} with ${e.name}, tomorrow at 10:00 · ${price}. ${note}`)],
      chips: ['What should I prepare?', 'Add another expert'],
      booking: { day: '10', title: `${label} · ${e.role.split(' · ')[0]}`, company: e.name, time: 'Tomorrow · 10:00', price, consult: true },
    };
  }

  if ((c.flow === 'askTime' || c.flow === 'resched') && has(/tomorrow|monday|weekend|saturday|soon|asap|today|now|thursday|\d{1,2}:\d{2}/)) {
    const when = has(/tomorrow 10|10:00/) ? 'Tomorrow, 10:00' : has(/tomorrow/) ? 'Tomorrow, 08:00' : has(/weekend|saturday/) ? 'Saturday, 09:00' : has(/soon|asap|today|now/) ? 'Today, 17:00' : has(/thursday/) ? 'Thursday, 14:00' : 'Monday, 08:00';
    if (c.flow === 'resched') return { msgs: [bot(`Done. Your booking moved to ${when}. The company confirmed and you will get a reminder the day before.`)], chips: ['Where is my team?', 'Add a note for the team'] };
    return { msgs: [bot(`${when}, noted. I am contacting nearby verified companies, explaining the job and asking for unit prices, so no site visit should be needed.`)], when, run: true };
  }
  if (has(/book (brillo|splendor|cleantech)/) && c.when)
    return { msgs: [{ kind: 'summary', id: uid('s'), pro: has(/splendor/) ? 'sc' : has(/cleantech/) ? 'ct' : 'bs' }] };
  if (has(/review/))
    return { msgs: [bot('Brillo Service: 4.9 from 412 verified reviews. Customers mention punctual teams and careful work around office equipment.')], chips: ['Book Brillo Service', 'Add related supplies'] };
  if (has(/monthly|contract|weekly|every week|repeat/) && c.booked)
    return { msgs: [bot('Done: it is now an ongoing contract, every month at the same time and price. You can pause it anytime in Activity.')], chips: ['Add related supplies'] };
  if (has(/prepare/))
    return { msgs: [bot('Have your floor plans, the land registry extract and any previous permits ready. Upload them here and the expert reads them before the session.')], chips: ['Add another expert'] };
  if (has(/what does it cost|how much/))
    return { msgs: [bot('Online sessions start at €60 for 30 minutes and in-person visits at €120. You see the exact price before you confirm.')], chips: ['Book a video call', 'I prefer in person'] };
  if (has(/loyalty|points/))
    return { msgs: [bot('You earn points on every booking and order: 1,240 so far, worth €12 off your next job. There is also a new promo every week.')], chips: ['Talk to support'] };
  if (has(/bulk quote|pallets/))
    return { msgs: [bot('Bulk quote requested from 4 suppliers. Best so far: BuildPro Milano at €6.20 per bag, delivered on site, 9% under list price.')], chips: ['Deliver to the site on Monday'] };
  if (has(/deliver to the site/))
    return { msgs: [bot('Delivery booked for Monday at 07:00 at the site gate, with crane unloading. The driver calls 30 minutes ahead.')], chips: ['Add related supplies'] };
  if (has(/supplies|kit|starter/)) {
    const build = BUILD_JOBS.includes(c.job ?? '');
    return {
      msgs: [bot(build ? 'Materials for the job, best value in your country. I can have them delivered on site before the team starts.' : 'Everything for the job, from certified sellers. Tap Add and I will ship it to arrive before the team.'), { kind: 'products', ids: build ? ['tiles', 'cement', 'drill'] : ['verde', 'cloth', 'atlas'] }],
      chips: ['Which one is best for me?', 'Show cheaper options'],
    };
  }
  if (has(/material|bulk|cement|tile|pallet|drill|hardware|construction site/))
    return { msgs: [bot('For sites I compare sellers on unit price and delivery date, then arrange delivery on site. Larger quantities unlock bulk prices.'), { kind: 'products', ids: ['cement', 'tiles', 'drill'] }], chips: ['Get a bulk quote for 40 pallets', 'Deliver to the site on Monday', 'Show cheaper options'] };
  if (has(/pet hair/))
    return { msgs: [bot('Yes. The rubber brush does not tangle with fur, and the auto-empty dock means you rarely touch the bin.')], chips: ['When will it arrive?', 'Compare with similar products'] };
  if (has(/arrive|delivery|deliver/))
    return { msgs: [bot('Ordered today, it arrives Thursday from the best-priced seller. Delivery is free.')], chips: ['Add a cleaning service too', 'Compare with similar products'] };
  if (has(/best for me|which one/))
    return { msgs: [bot('Going by your request and prices in your country, the first one is the best value: top rated, lowest price and the fastest delivery.')], chips: ['Show cheaper options'] };
  if (has(/cheap|budget/))
    return { msgs: [bot('Budget picks, still certified.'), { kind: 'products', ids: ['verde', 'cloth'] }], chips: ['Starter kit for a café'] };

  if (has(/permit|planning|zoning|occupancy|registry|energy|valuation|apprais|legal|lawyer|lease|dispute|tax|inheritance|survey|architect|engineer|condominium|consult|advice|short-term|rental|invest|expert|inspection|design|running cost|property manag/) && !has(/robot|vacuum|product/)) {
    const ids = has(/legal|lease|contract|dispute|tax|inheritance|lawyer|rental|sale/) ? ['sk', 'gb'] : has(/energy|engineer|structur|survey|inspection|safety|running cost/) ? ['lf', 'gb'] : ['gb', 'lf'];
    return { msgs: [bot('This one is for a professional. Here are the best matches near you, all registered with their professional body and insured.'), { kind: 'experts', ids }], chips: ['Book a video call', 'I prefer in person', 'What does it cost?'], experts: ids };
  }
  if (has(/where|track|status|eta|my team/))
    return { msgs: [bot('Splendor Clean is on the way to Via Roma 12 for your window cleaning.'), { kind: 'status' }], chips: ['Reschedule my next booking', 'Add a note for the team'] };
  if (has(/reschedul|change|move/) && !has(/payment/))
    return { msgs: [bot('Which slot works better? I will confirm it with the company.')], chips: ['Tomorrow 10:00', 'Thursday 14:00', 'Next Monday 08:00'], flow: 'resched' };

  if (has(/clean|sanit|quote|book|service|rebook|remov|moving|relocat|transport|waste|clearance|dispos|facility|renovat|construct|extension|build/) && !has(/robot|vacuum|product|eco|machine/)) {
    const job = has(/remov|moving|relocat/) ? 'Removal' : has(/transport/) ? 'Transport' : has(/waste|clearance|dispos/) ? 'Waste disposal' : has(/facility/) ? 'Facility management' : has(/post-construction|post-build/) ? 'Post-construction clean' : has(/renovat/) ? 'Renovation' : has(/construct|extension|build/) ? 'Construction works' : has(/window/) ? 'Window cleaning' : has(/warehouse|industrial/) ? 'Industrial floor clean' : has(/home|house|apartment|flat/) ? 'Home cleaning' : has(/sanit/) ? 'Sanitization' : 'Deep clean · office';
    const j = JOBS[job];
    const mm = t.match(/(\d[\d,.]*)\s?m/);
    const area = mm ? parseInt(mm[1].replace(/[,.]/g, ''), 10) : j[0];
    return { msgs: [bot(`Got it: ${job.toLowerCase()}, about ${area.toLocaleString('en-GB')} ${j[1]} at Via Roma 12. Photos make the price sharper. When should the team come?`)], chips: TIMES, flow: 'askTime', job, area };
  }
  if (has(/robot|vacuum|compare|similar|buy|product|eco|cloth|scrubber|machine|trolley|warehouse/)) {
    let ids = ['r9', 'w2'];
    let text = 'My top robot picks from verified sellers, best price first.';
    if (has(/scrubber|machine|warehouse/)) { ids = ['s50', 'atlas']; text = 'For large floors, these are the best value from verified sellers.'; }
    else if (has(/eco|office|cloth/)) { ids = ['verde', 'cloth']; text = 'Eco-friendly picks that work on every office surface.'; }
    return { msgs: [bot(text), { kind: 'products', ids }], chips: ['Which one is best for me?', 'Show cheaper options', 'Add a cleaning service too'] };
  }
  if (has(/note|message/)) return { msgs: [bot('Sent to the team lead. Their reply will show up right here.')], chips: ['Where is my team?'] };
  if (has(/invoice/)) return { msgs: [bot('Your invoice for the last service is in Account › Payments, and a copy is in your email.')], chips: ['Rebook my last service'] };
  if (has(/partner/)) return { msgs: [bot('Open Account › Become a partner. Upload your licences, registrations and insurance; we verify them and you start receiving jobs nearby. A monthly plan cuts your commission.')], chips: ['Talk to support'] };
  if (has(/payment|card|pay/)) return { msgs: [bot('Go to Account › Payment methods. Cards, bank transfer and local wallets work, with invoices in your country’s format.')], chips: ['Get an invoice'] };
  if (has(/language|italian|currency/)) return { msgs: [bot('Switched to Italiano. In this demo the screens stay in English.')], chips: ['Talk to support'] };
  if (has(/support|human|person/)) return { msgs: [bot('A support specialist will join this chat in a few minutes.')], chips: [] };
  if (has(/^(hi|hello|hey|ciao)/)) return { msgs: [bot('Hi Marco! What can I take care of today?')], chips: sugg };
  if (has(/thank/)) return { msgs: [bot('Anytime. Anything else?')], chips: [] };
  return { msgs: [bot('I can book any service, find materials, connect you with a property expert or handle an emergency. Pick one or describe it in your words.')], chips: sugg.slice(0, 3) };
}

/** What to suggest when the user closes a chat after a request, if anything. */
export function relatedFor(c: Chat): { title: string; ids: string[]; service: string; text: string } | null {
  if (c.relatedShown || !c.msgs.some((m) => m.kind === 'user')) return null;
  const build = BUILD_JOBS.includes(c.job ?? '') || c.ctx === 'consult';
  if (build)
    return {
      title: c.job ? c.job.toLowerCase() : 'your property',
      ids: ['tiles', 'cement', 'drill'],
      service: c.ctx === 'consult' ? 'Renovation quote for the works' : 'Post-construction clean when works end',
      text: c.ctx === 'consult' ? 'Renovate a 90 m² apartment' : 'Post-construction clean',
    };
  if (c.job) return { title: c.job.toLowerCase(), ids: ['verde', 'cloth', 'r9'], service: 'Add window cleaning to the same visit', text: 'Window cleaning for my office' };
  if (c.ctx === 'shop' || c.ctx === 'product') return { title: 'your shopping', ids: ['atlas', 'cloth', 'verde'], service: 'Professional cleaning with these products', text: 'I need office cleaning' };
  return null;
}

export function seedChats(): Chat[] {
  return [
    { id: 'h1', ctx: 'home', title: 'Window cleaning, Via Roma 12', time: 'Yesterday', chips: [], msgs: [{ kind: 'user', text: 'Windows cleaned this week, 3rd floor office' }, { kind: 'bot', text: 'Booked Splendor Clean for today at 15:30, €96. They will bring a platform for the outside panes.' }] },
    { id: 'h3', ctx: 'consult', title: 'Energy certificate, Via Roma 12', time: 'Tue', chips: [], experts: ['lf', 'gb'], msgs: [{ kind: 'user', text: 'Energy certificate before renting out my flat' }, { kind: 'bot', text: 'Eng. Luca Ferri can issue it after a 40-minute visit. You also qualify for an efficiency grant; he will check the paperwork.' }, { kind: 'experts', ids: ['lf', 'gb'] }] },
    { id: 'h2', ctx: 'shop', title: 'Scrubber-dryer for the warehouse', time: 'Mon', chips: [], msgs: [{ kind: 'user', text: 'Which scrubber-dryer for a 2,000 m² warehouse?' }, { kind: 'bot', text: 'The Torrent S50 fits best. ProClean Supply has the lowest price and delivers Thursday.' }, { kind: 'products', ids: ['s50', 'atlas'] }] },
  ];
}
