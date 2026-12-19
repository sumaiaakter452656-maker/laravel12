import { useState } from 'react';
import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { PageHead } from '@/Components/ShopSphere/ui';
import { url } from '@/ShopSphere/lib/routes';
import config from '@/ShopSphere/config';
import { money } from '@/ShopSphere/lib/format';

const FAQ = [
  ['Orders & delivery', [
    ['Why did my order arrive in several parcels?', 'Each store on ShopSphere ships its own items directly to you, so an order with products from three stores arrives as three parcels, each with its own tracking number.'],
    ['How much is shipping?', `Standard delivery is ${money(5.99)} per store parcel and free on orders over ${money(config.freeShippingThreshold)}. Express (1–2 days) is ${money(14.99)} per parcel.`],
    ['How do I track my order?', 'Open My account → Orders, or use the Track order page with your order number and email.'],
  ]],
  ['Returns & refunds', [
    ['What is the return window?', 'You can return most items within 30 days of delivery in their original condition. Start a return from the order page.'],
    ['When will I get my refund?', 'Refunds are issued to your original payment method within 5–10 business days after the seller receives the return.'],
  ]],
  ['Payments', [
    ['Which payment methods are accepted?', 'Credit and debit cards, digital wallets (PayPal, Apple Pay, Google Pay) and cash on delivery in supported regions.'],
    ['Is my payment secure?', 'Card details are handled by our PCI-compliant payment provider. ShopSphere and sellers never see or store your full card number.'],
  ]],
  ['Selling', [
    ['What does it cost to sell?', `There is no monthly fee. ShopSphere charges a ${Math.round(config.commissionRate * 100)}% commission on each sale, deducted before payout.`],
    ['When do sellers get paid?', 'Earnings become available 7 days after delivery and are paid out every two weeks to your bank account or PayPal.'],
  ]],
];

export default function Faq() {
  const [q, setQ] = useState('');
  const groups = FAQ.map(([g, items]) => [g, items.filter(([a, b]) => !q || `${a} ${b}`.toLowerCase().includes(q.toLowerCase()))]).filter(([, i]) => i.length);
  return (
    <>
      <Title>Help & FAQ</Title>
      <PageHead title="Help centre" sub="Answers to the questions we hear most" crumbs={[{ label: 'Help & FAQ' }]} />
      <div className="wrap faq" style={{ paddingBottom: 56, maxWidth: 860 }}>
        <div className="search-field" style={{ marginBottom: 28 }}><Icon name="search" size="sm" /><input className="input" placeholder="Search help articles" value={q} onChange={e => setQ(e.target.value)} aria-label="Search help" /></div>
        {groups.map(([g, items]) => <div key={g} style={{ marginBottom: 28 }}><h3>{g}</h3>{items.map(([a, b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}</div>)}
        {!groups.length && <p className="muted">No articles match “{q}”.</p>}
        <div className="card flat row between"><span><b>Still need help?</b><br /><span className="muted small">Our support team replies within a few hours.</span></span><Link href={url.contact()} className="btn">Contact support</Link></div>
      </div>
    </>
  );
}
Faq.layout = page => <StoreLayout>{page}</StoreLayout>;
