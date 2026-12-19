// Demo operational data (orders, customers, payouts, analytics) for the
// customer account, vendor panel and admin panel. Sample data only.
import { products, vendors } from './catalog';

let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const pick = a => a[Math.floor(rnd() * a.length)];
const day = 86400000;
const now = Date.now();

const first = ['Ava', 'Noah', 'Mia', 'Liam', 'Zara', 'Ethan', 'Nadia', 'Lucas', 'Aisha', 'Leo', 'Emma', 'Omar', 'Isla', 'Kai', 'Yara', 'Ben', 'Lina', 'Arjun', 'Grace', 'Felix'];
const last = ['Rahman', 'Smith', 'Okafor', 'Garcia', 'Chen', 'Müller', 'Haddad', 'Silva', 'Novak', 'Kim', 'Brown', 'Ali', 'Rossi', 'Sato', 'Dubois'];
const cities = [['Brooklyn', 'NY', '11201'], ['Austin', 'TX', '78701'], ['Seattle', 'WA', '98101'], ['Chicago', 'IL', '60601'], ['Denver', 'CO', '80202'], ['Miami', 'FL', '33101'], ['Boston', 'MA', '02108']];
const streets = ['Maple Ave', 'Harbor St', 'Elm Road', 'Sunset Blvd', 'Lake Drive', 'Cedar Lane', 'King St'];

export const customers = Array.from({ length: 48 }, (_, i) => {
  const name = `${first[i % first.length]} ${last[(i * 7) % last.length]}`;
  const c = cities[i % cities.length];
  return {
    id: i + 1, name, email: `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@mail.example`,
    phone: `+1 555 01${String(10 + i).padStart(2, '0')}`, joined: new Date(now - (i * 11 + 5) * day).toISOString(),
    status: i % 13 === 7 ? 'blocked' : 'active', orders: 0, spent: 0,
    address: { line1: `${100 + i * 7} ${streets[i % streets.length]}`, city: c[0], state: c[1], zip: c[2], country: 'United States' },
  };
});

const STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'delivered', 'delivered', 'cancelled'];
const active = products.filter(p => p.status === 'active');

export const orders = Array.from({ length: 140 }, (_, i) => {
  const cust = i < 9 ? customers[0] : pick(customers);
  const ageDays = Math.floor(i * 1.3 + rnd() * 2) + (i === 0 ? 3 : 0);
  let status = ageDays < 2 ? pick(['pending', 'processing']) : ageDays < 6 ? pick(['processing', 'shipped', 'delivered']) : pick(STATUSES);
  if (i === 0) status = 'shipped';
  if (i === 1) status = 'processing';
  const nItems = 1 + Math.floor(rnd() * 3);
  const items = [];
  for (let k = 0; k < nItems; k++) {
    const p = pick(active);
    if (items.some(it => it.productId === p.id)) continue;
    items.push({ productId: p.id, name: p.name, art: p.art, color: p.color, vendorId: p.vendorId, price: p.price, qty: 1 + Math.floor(rnd() * 2), variant: [p.colors[0]?.[0], p.sizes[2]].filter(Boolean).join(' / ') });
  }
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const shipping = subtotal >= 75 ? 0 : 5.99;
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const discount = i % 6 === 0 ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const total = Math.round((subtotal + shipping + tax - discount) * 100) / 100;
  cust.orders += 1; cust.spent += status === 'cancelled' ? 0 : total;
  const d = new Date(now - ageDays * day - Math.floor(rnd() * 20) * 3600000);
  return {
    number: `SS-${(240000 + 140 - i)}`, date: d.toISOString(), customer: { id: cust.id, name: cust.name, email: cust.email, phone: cust.phone },
    status, payment: status === 'cancelled' ? 'refunded' : status === 'pending' ? 'pending' : 'paid', method: pick(['Card', 'Card', 'Wallet', 'Cash on delivery']),
    items, subtotal, shipping, tax, discount, total, address: cust.address, shippingMethod: shipping ? 'Standard delivery' : 'Free standard delivery',
    tracking: ['shipped', 'delivered'].includes(status) ? `1Z${String(9000000 + i * 37)}` : null,
  };
});

export const ORDER_FLOW = ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
export const STATUS_TONE = { pending: 'warn', processing: 'info', shipped: 'brand', out_for_delivery: 'brand', delivered: 'ok', cancelled: 'bad', refunded: 'bad', paid: 'ok', active: 'ok', blocked: 'bad', suspended: 'bad', draft: '', approved: 'ok', rejected: 'bad', review: 'warn', completed: 'ok', scheduled: 'info', failed: 'bad' };

export const vendorOrders = vendorId => orders
  .map(o => { const items = o.items.filter(it => it.vendorId === vendorId); if (!items.length) return null; const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0); return { ...o, items, subtotal, total: subtotal, commission: Math.round(subtotal * (vendors[vendorId - 1].commission) * 100) / 100 }; })
  .filter(Boolean);

export function monthlySeries(filterFn = () => true, months = 12) {
  const out = [];
  const nowD = new Date();
  for (let m = months - 1; m >= 0; m--) {
    const d = new Date(nowD.getFullYear(), nowD.getMonth() - m, 1);
    const label = d.toLocaleDateString('en-US', { month: 'short' });
    // Real orders only cover ~6 months, so earlier months get a smooth synthetic baseline.
    const base = 18000 + Math.sin((d.getMonth() + 2) / 1.9) * 5200 + (months - m) * 1400;
    const real = orders.filter(o => { const od = new Date(o.date); return od.getFullYear() === d.getFullYear() && od.getMonth() === d.getMonth() && o.status !== 'cancelled' && filterFn(o); }).reduce((s, o) => s + o.total, 0);
    out.push({ label, value: Math.round(base + real * 6), orders: Math.round((base + real * 6) / 92) });
  }
  return out;
}

export const payouts = vendors.flatMap(v => Array.from({ length: 6 }, (_, k) => ({
  id: `PO-${v.id}${String(k + 1).padStart(3, '0')}`, vendorId: v.id, vendor: v.name,
  amount: Math.round((v.sales / 24) * (0.8 + ((v.id + k) % 5) * 0.08)),
  date: new Date(now - (k * 14 + v.id) * day).toISOString(),
  status: k === 0 ? (v.id % 3 === 0 ? 'scheduled' : 'pending') : 'completed',
  method: v.id % 2 ? 'Bank transfer' : 'PayPal',
})));

export const vendorApplications = [
  { id: 101, name: 'Atlas Outdoor Supply', owner: 'Rhea Kapoor', email: 'rhea@atlasoutdoor.example', category: 'Sports & Outdoors', city: 'Boulder, USA', submitted: new Date(now - 1 * day).toISOString(), status: 'review', docs: 3 },
  { id: 102, name: 'Mori Ceramics', owner: 'Haruto Mori', email: 'haruto@mori.example', category: 'Home & Living', city: 'Kyoto, Japan', submitted: new Date(now - 2 * day).toISOString(), status: 'review', docs: 3 },
  { id: 103, name: 'Volt Gadgets', owner: 'Chris Mensah', email: 'chris@voltgadgets.example', category: 'Electronics', city: 'Accra, Ghana', submitted: new Date(now - 4 * day).toISOString(), status: 'review', docs: 2 },
];

export const notifications = [
  { id: 1, text: 'New order SS-240140 received', time: new Date(now - 20 * 60000).toISOString(), unread: true },
  { id: 2, text: 'Payout PO-1001 was scheduled', time: new Date(now - 5 * 3600000).toISOString(), unread: true },
  { id: 3, text: 'Product “Studio Monitor Headphones Pro” is low on stock', time: new Date(now - day).toISOString(), unread: false },
];
