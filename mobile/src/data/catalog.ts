import type { IconName } from '@/components/Icon';
import type { TintName } from '@/theme';

/** Sample data for the demo build. Every name, price and seller here is a placeholder. */

/** Product illustration: up to six [path, fill] layers on a 100×100 grid. */
export type ArtLayer = [string, string];

export const ART: Record<string, ArtLayer[]> = {
  r9: [['M14 86a36 6 0 1 0 72 0 36 6 0 1 0-72 0z', '#C9D6DD'], ['M18 50a32 32 0 1 0 64 0 32 32 0 1 0-64 0z', '#0F2A3D'], ['M27 50a23 23 0 1 0 46 0 23 23 0 1 0-46 0z', '#1D4357'], ['M42 33a8 8 0 1 0 16 0 8 8 0 1 0-16 0z', '#0EA5A4'], ['M38 60h24v5H38z', '#7FE3DF'], ['M47 72a3 3 0 1 0 6 0 3 3 0 1 0-6 0z', '#FFB547']],
  w2: [['M20 90h60v4H20z', '#C9D6DD'], ['M30 22h40a10 10 0 0 1 10 10v36a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10z', '#0F2A3D'], ['M32 34h36v32H32z', '#1D4357'], ['M42 44h16v10H42z', '#FFB547'], ['M49 78h2v12h-2z', '#5B6F7C'], ['M30 26h40v3H30z', '#0EA5A4']],
  verde: [['M24 90h52v4H24z', '#C9D6DD'], ['M34 40h30l4 10v34a6 6 0 0 1-6 6H36a6 6 0 0 1-6-6V50z', '#0EA5A4'], ['M40 26h18v14H40z', '#0F2A3D'], ['M36 14h30v12H36z', '#0F2A3D'], ['M66 16h12v6H66z', '#1D4357'], ['M36 56h26v20H36z', '#E6F6F5']],
  s50: [['M22 34h48a8 8 0 0 1 8 8v28H22z', '#0F2A3D'], ['M66 12h6v26h-6zM58 10h22v6H58z', '#1D4357'], ['M28 40h30v12H28z', '#FFB547'], ['M16 70h66v7H16z', '#0EA5A4'], ['M22 84a6 6 0 1 0 12 0 6 6 0 1 0-12 0zM62 84a6 6 0 1 0 12 0 6 6 0 1 0-12 0z', '#1D4357'], ['M28 58h12v4H28z', '#7FE3DF']],
  cloth: [['M18 88h64v4H18z', '#C9D6DD'], ['M20 72h60v14H20z', '#0EA5A4'], ['M24 58h52v14H24z', '#FFB547'], ['M22 44h56v14H22z', '#1D4357'], ['M26 30h48v14H26z', '#7FE3DF'], ['M26 30h48v3H26z', '#0EA5A4']],
  atlas: [['M24 22h6v56h-6zM70 22h6v56h-6z', '#1D4357'], ['M20 28h60v6H20zM20 50h60v6H20zM20 72h60v6H20z', '#0F2A3D'], ['M30 34h18v16H30z', '#FFB547'], ['M56 38h10v12H56z', '#0EA5A4'], ['M22 86a4 4 0 1 0 8 0 4 4 0 1 0-8 0zM70 86a4 4 0 1 0 8 0 4 4 0 1 0-8 0z', '#0F2A3D'], ['M32 60h36v12H32z', '#7FE3DF']],
  cement: [['M12 84h76v8H12z', '#1D4357'], ['M16 62h33v22H16zM51 62h33v22H51zM33 38h34v24H33z', '#FFB547'], ['M16 70h33v4H16zM51 70h33v4H51zM33 46h34v4H33z', '#0F2A3D'], ['M40 54h20v4H40z', '#FFFFFF'], ['M22 78h20v2H22zM57 78h20v2H57z', '#E89A1C'], ['M14 92h6v4h-6zM47 92h6v4h-6zM80 92h6v4h-6z', '#0F2A3D']],
  drill: [['M16 90h60v4H16z', '#C9D6DD'], ['M14 32h46a10 10 0 0 1 10 10v2a10 10 0 0 1-10 10H14z', '#0EA5A4'], ['M70 37h8v12h-8z', '#1D4357'], ['M78 41h16v4H78z', '#9FB3BF'], ['M30 54h16l-4 24H26z', '#0F2A3D'], ['M20 76h32v12H20z', '#FFB547']],
  tiles: [['M14 14h72v72H14z', '#1D4357'], ['M17 17h32v32H17zM51 51h32v32H51z', '#F3F7F8'], ['M51 17h32v32H51zM17 51h32v32H17z', '#C9D6DD'], ['M51 17h32v3H51z', '#0EA5A4'], ['M17 51h32v3H17z', '#0EA5A4'], ['M60 26h6v6h-6z', '#FFB547']],
};

export type Category = 'Cleaning' | 'Construction' | 'Hardware' | 'Robots' | 'Machinery';

export type Product = {
  id: string;
  name: string;
  cat: Category;
  price: number;
  was?: number;
  rating: string;
  reviews: string;
  badge?: string;
  tint: string;
  specs: string[];
  /** [seller, delivery, price], best price first. */
  sellers: [string, string, number][];
};

export const PRODUCTS: Product[] = [
  { id: 'r9', name: 'Aura R9 Robot Vacuum', cat: 'Robots', price: 549, was: 649, rating: '4.8', reviews: '1,204', badge: '−15%', tint: '#E6F6F5', specs: ['Lidar mapping', 'Vacuum and mop', '180 min battery', 'Auto-empty dock'], sellers: [['ProClean Supply', 'Arrives Thu · free delivery', 549], ['DomoTech', 'Arrives Fri', 579], ['CasaRobot', 'Arrives Mon', 599]] },
  { id: 'cement', name: 'Portland Cement 25 kg · pallet ×40', cat: 'Construction', price: 248, rating: '4.7', reviews: '512', badge: 'Bulk', tint: '#FFF0D6', specs: ['CEM II 42.5 R', '40 bags · 1 t', 'Delivered on site', 'Crane unloading'], sellers: [['BuildPro Milano', 'On site Mon · 07:00', 248], ['EdilMarket', 'On site Tue', 262], ['Cantiere Facile', 'On site Thu', 271]] },
  { id: 'verde', name: 'Verde Eco Cleaner 5 L', cat: 'Cleaning', price: 24.9, rating: '4.9', reviews: '2,310', badge: 'Eco', tint: '#E6F6F5', specs: ['Plant-based', 'Multi-surface', 'Fragrance-free', '5 L refill'], sellers: [['GreenLine Pro', 'Arrives tomorrow', 24.9], ['ProClean Supply', 'Arrives Thu', 26.5], ['EdilMarket', 'Arrives Mon', 27.9]] },
  { id: 'tiles', name: 'Porcelain Floor Tiles 60×60 · 20 m²', cat: 'Construction', price: 390, rating: '4.6', reviews: '274', tint: '#E7EEF6', specs: ['Matt finish', 'R10 anti-slip', '20 m² · 56 tiles', 'Indoor and outdoor'], sellers: [['Ceramiche Nord', 'On site Wed', 390], ['BuildPro Milano', 'On site Mon', 405], ['EdilMarket', 'On site Fri', 418]] },
  { id: 's50', name: 'Torrent S50 Scrubber-Dryer', cat: 'Machinery', price: 2890, rating: '4.7', reviews: '96', tint: '#E7EEF6', specs: ['50 cm path', '2.5 h battery', 'Squeegee dryer', 'Large floors'], sellers: [['ProClean Supply', 'Arrives Thu', 2890], ['EdilMarket', 'Arrives Mon', 3040], ['TecnoFacility', 'Arrives Fri', 3185]] },
  { id: 'drill', name: 'Pro Hammer Drill 18 V', cat: 'Hardware', price: 219, rating: '4.8', reviews: '640', tint: '#FFF0D6', specs: ['18 V brushless', '2 × 5 Ah batteries', 'SDS-plus chuck', 'Hard case'], sellers: [['FerraTech', 'Arrives tomorrow', 219], ['BuildPro Milano', 'Arrives Thu', 229], ['EdilMarket', 'Arrives Mon', 236]] },
  { id: 'w2', name: 'Glide W2 Window Robot', cat: 'Robots', price: 329, rating: '4.6', reviews: '388', tint: '#FFF0D6', specs: ['Suction grip', 'Edge detection', 'Safety tether', 'App control'], sellers: [['ProClean Supply', 'Arrives Thu', 329], ['Vetro Più', 'Arrives Fri', 339], ['DomoTech', 'Arrives Mon', 349]] },
  { id: 'cloth', name: 'Microfibre Pro Pack ×24', cat: 'Cleaning', price: 39, rating: '4.8', reviews: '840', tint: '#E6F6F5', specs: ['Colour-coded', 'Lint-free', '500 washes', 'Mixed sizes'], sellers: [['GreenLine Pro', 'Arrives tomorrow', 39], ['ProClean Supply', 'Arrives Thu', 41], ['EdilMarket', 'Arrives Mon', 44]] },
  { id: 'atlas', name: 'Atlas Service Trolley', cat: 'Cleaning', price: 189, rating: '4.5', reviews: '212', tint: '#E7EEF6', specs: ['3 shelves', 'Bucket holder', 'Silent wheels', 'Bag hook'], sellers: [['TecnoFacility', 'Arrives Fri', 189], ['ProClean Supply', 'Arrives Thu', 199], ['EdilMarket', 'Arrives Mon', 205]] },
];

export const PMAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

export const CATEGORIES: [('All' | Category), IconName][] = [
  ['All', 'grid'], ['Cleaning', 'spray'], ['Construction', 'helmet'], ['Hardware', 'wrench'], ['Robots', 'robot'], ['Machinery', 'factory'],
];

export type Pro = { id: string; initials: string; name: string; rating: string; km: string; rate: number; was: number; resp: string; tags: string; bg: string; fg: string; from: string };

export const PRO: Record<string, Pro> = {
  bs: { id: 'bs', initials: 'BS', name: 'Brillo Service', rating: '4.9', km: '1.2 km', rate: 0.54, was: 0.62, resp: '8 min', tags: 'Cleaning · Facility', bg: '#0F2A3D', fg: '#FFFFFF', from: '€28/h' },
  sc: { id: 'sc', initials: 'SC', name: 'Splendor Clean', rating: '4.8', km: '2.4 km', rate: 0.58, was: 0.66, resp: '15 min', tags: 'Homes · Removals', bg: '#FFB547', fg: '#0F2A3D', from: '€31/h' },
  ct: { id: 'ct', initials: 'CT', name: 'CleanTech Pro', rating: '4.7', km: '3.1 km', rate: 0.61, was: 0.69, resp: '25 min', tags: 'Industry · Construction', bg: '#0EA5A4', fg: '#0F2A3D', from: '€34/h' },
};

export type Expert = { id: string; initials: string; name: string; role: string; body: string; rating: string; price: string; visit: string; bg: string; fg: string };

export const EXPERTS: Record<string, Expert> = {
  gb: { id: 'gb', initials: 'GB', name: 'Arch. Giulia Bianchi', role: 'Architect · design and permits', body: 'Order of Architects', rating: '4.9', price: '€60', visit: '€120', bg: '#0F2A3D', fg: '#FFFFFF' },
  lf: { id: 'lf', initials: 'LF', name: 'Eng. Luca Ferri', role: 'Engineer · energy and site safety', body: 'Order of Engineers', rating: '4.8', price: '€70', visit: '€140', bg: '#FFB547', fg: '#0F2A3D' },
  sk: { id: 'sk', initials: 'SC', name: 'Avv. Sara Conti', role: 'Lawyer · property and leases', body: 'Bar Association', rating: '4.9', price: '€80', visit: '€150', bg: '#0EA5A4', fg: '#0F2A3D' },
};

export type ConsultMode = 'Chat' | 'Video call' | 'In person';
export const MODES: Record<ConsultMode, { icon: IconName; phrase: string; short: string }> = {
  Chat: { icon: 'chat', phrase: 'a chat consultation', short: 'chat' },
  'Video call': { icon: 'video', phrase: 'a video call', short: 'video call' },
  'In person': { icon: 'pin', phrase: 'an in-person visit', short: 'visit' },
};

/** Job name → [default size, unit, price factor relative to cleaning per m²]. */
export const JOBS: Record<string, [number, string, number]> = {
  'Deep clean · office': [420, 'm²', 1], 'Window cleaning': [60, 'm²', 1.6], 'Home cleaning': [90, 'm²', 1.2], Sanitization: [150, 'm²', 1.1],
  'Industrial floor clean': [2000, 'm²', 0.8], 'Post-construction clean': [300, 'm²', 1.3], Removal: [30, 'm³', 38], Transport: [12, 'm³', 30],
  'Waste disposal': [8, 'm³', 45], 'Facility management': [1200, 'm²', 1.5], Renovation: [90, 'm²', 320], 'Construction works': [40, 'm²', 900],
};
export const BUILD_JOBS = ['Renovation', 'Construction works', 'Post-construction clean'];

export type AgentContext = 'home' | 'shop' | 'product' | 'consult' | 'sos' | 'activity' | 'account';

export const CONTEXTS: Record<AgentContext, { label: string; icon: IconName; greet: string; sugg: [string, IconName][] }> = {
  home: { label: 'Home', icon: 'home', greet: 'Tell me what you need: a service, materials or expert advice. I find the best companies, negotiate and wait for your OK.', sugg: [['Deep clean my 420 m² office', 'building'], ['Renovate a 90 m² apartment', 'hammer'], ['Building permit for an extension', 'file'], ['Water leak in the kitchen, urgent', 'drop']] },
  shop: { label: 'Marketplace', icon: 'bag', greet: 'Looking for products or materials? I compare sellers in your country and pick the best value, with delivery on site.', sugg: [['Materials for a bathroom renovation', 'helmet'], ['Bulk order for a construction site', 'truck'], ['Best robot vacuum under €600', 'robot'], ['Eco products for an office', 'leaf']] },
  product: { label: 'Product', icon: 'bag', greet: '', sugg: [['Compare with similar products', 'layers'], ['When will it arrive?', 'truck'], ['Is it good for pet hair?', 'heart'], ['Add a cleaning service too', 'agent']] },
  consult: { label: 'Consulting', icon: 'briefcase', greet: 'Real estate or construction question? I match you with verified, insured professionals by chat, video call or in person.', sugg: [['Building permit for an extension', 'file'], ['Energy certificate for my flat', 'bolt'], ['Valuation before selling', 'chart'], ['Review my lease contract', 'scales']] },
  sos: { label: 'Emergency', icon: 'warning', greet: 'Tell me what happened and I will dispatch the nearest available team right away.', sugg: [['Flooded basement', 'drop'], ['Smoke damage after a fire', 'flame'], ['Chemical spill in the warehouse', 'beaker'], ['Biohazard clean-up needed', 'shield']] },
  activity: { label: 'Bookings', icon: 'calendar', greet: 'I can track your teams, reschedule bookings or rebook a past service.', sugg: [['Where is my team?', 'pin'], ['Reschedule my next booking', 'calendar'], ['Rebook my last service', 'refresh'], ['Get an invoice', 'card']] },
  account: { label: 'Account', icon: 'user', greet: 'Questions about your account, payments, points or becoming a partner? Ask away.', sugg: [['How do I become a partner?', 'briefcase'], ['How do loyalty points work?', 'coins'], ['Change my payment method', 'card'], ['Talk to support', 'help']] },
};

export const TIMES = ['Tomorrow 08:00', 'Monday 08:00', 'This weekend', 'As soon as possible'];
export const DAYS: Record<string, string> = { Tomorrow: '10', Monday: '14', Saturday: '12', Today: '09', Thursday: '10' };

export const SERVICES: { label: string; icon: IconName; tint: TintName; text: string }[] = [
  { label: 'Cleaning', icon: 'spray', tint: 'teal', text: 'I need office cleaning' },
  { label: 'Removals', icon: 'box', tint: 'amber', text: 'Removal of a 3-room flat' },
  { label: 'Transport', icon: 'truck', tint: 'blue', text: 'Transport of office furniture' },
  { label: 'Waste', icon: 'trash', tint: 'teal', text: 'Waste disposal and clearance of a cellar' },
  { label: 'Facility', icon: 'building', tint: 'blue', text: 'Facility management for my office building' },
  { label: 'Renovation', icon: 'hammer', tint: 'amber', text: 'Renovate a 90 m² apartment' },
  { label: 'Construction', icon: 'helmet', tint: 'amber', text: 'Construction works for an extension' },
  { label: 'Emergency', icon: 'warning', tint: 'red', text: 'sos' },
];

export const CONSULT_AREAS: { title: string; desc: string; icon: IconName; tint: TintName }[] = [
  { title: 'Technical and design', desc: 'Design, supervision, surveys, site safety', icon: 'ruler', tint: 'teal' },
  { title: 'Permits and land registry', desc: 'Planning, zoning, occupancy, registry', icon: 'file', tint: 'blue' },
  { title: 'Energy', desc: 'Certificates, upgrades, incentives', icon: 'bolt', tint: 'amber' },
  { title: 'Legal and contracts', desc: 'Sales, leases, disputes, works contracts', icon: 'scales', tint: 'blue' },
  { title: 'Tax', desc: 'Property tax, relief, inheritance', icon: 'percent', tint: 'teal' },
  { title: 'Valuation and investment', desc: 'Appraisals and investment advice', icon: 'chart', tint: 'amber' },
  { title: 'Sales and rentals', desc: 'Including short-term lets', icon: 'key', tint: 'teal' },
  { title: 'Condominium and property', desc: 'Administration and management', icon: 'building', tint: 'blue' },
  { title: 'Facility and running costs', desc: 'Optimise what your building costs', icon: 'gauge', tint: 'amber' },
];

export const HOME_CONSULT: { title: string; desc: string; icon: IconName; bg: string; fg: string; sub: string; iconBg: string; iconFg: string }[] = [
  { title: 'Permits', desc: 'Planning, zoning, land registry', icon: 'file', bg: '#0F2A3D', fg: '#FFFFFF', sub: '#C9D6DD', iconBg: '#1D4357', iconFg: '#7FE3DF' },
  { title: 'Energy', desc: 'Certificates, upgrades, grants', icon: 'bolt', bg: '#0EA5A4', fg: '#0F2A3D', sub: '#0F2A3D', iconBg: '#FFFFFF', iconFg: '#08706F' },
  { title: 'Valuation', desc: 'Appraisals and investment', icon: 'chart', bg: '#FFB547', fg: '#0F2A3D', sub: '#4A3408', iconBg: '#FFFFFF', iconFg: '#8A5A00' },
  { title: 'Legal and tax', desc: 'Sales, leases, inheritance', icon: 'scales', bg: '#E7EEF6', fg: '#0F2A3D', sub: '#3F5361', iconBg: '#FFFFFF', iconFg: '#1D4357' },
];

export const SOS_TYPES: { label: string; sub: string; icon: IconName; text: string }[] = [
  { label: 'Flood or leak', sub: 'Water extraction, drying', icon: 'drop', text: 'Flooded office, water leak, urgent' },
  { label: 'Fire or smoke', sub: 'Soot and odour removal', icon: 'flame', text: 'Smoke damage after a fire, urgent' },
  { label: 'Biohazard', sub: 'Certified sanitization', icon: 'shield', text: 'Biohazard clean-up needed, urgent' },
  { label: 'Spill or accident', sub: 'Rapid response', icon: 'beaker', text: 'Chemical spill in the warehouse, urgent' },
];

export function money(n: number) {
  return '€' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
export function round2(n: number) {
  return Math.round(n * 100) / 100;
}
