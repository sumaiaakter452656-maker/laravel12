import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { Countdown, Crumbs } from '@/Components/ShopSphere/ui';
import { queryProducts, categories } from '@/ShopSphere/data/catalog';
import { useVersion } from '@/ShopSphere/lib/store';
import { useState } from 'react';
import { pct } from '@/ShopSphere/lib/format';

export default function Deals({ deals: given }) {
  useVersion();
  const [cat, setCat] = useState('');
  const all = given || queryProducts({ deal: '1' }).sort((a, b) => pct(b.price, b.compareAt) - pct(a.price, a.compareAt));
  const list = all.filter(p => !cat || p.category === cat);
  const flash = all.filter(p => p.dealEndsAt);
  const end = flash.reduce((m, p) => (!m || new Date(p.dealEndsAt) < new Date(m) ? p.dealEndsAt : m), null);
  const cats = categories.filter(c => all.some(p => p.category === c.slug));
  return (
    <>
      <Title>Flash deals</Title>
      <div className="wrap"><Crumbs items={[{ label: 'Flash deals' }]} /></div>
      <div className="wrap">
        <div className="deal-band" style={{ background: 'var(--accent)', gridTemplateColumns: 'minmax(0,1fr) auto', marginBottom: 28 }}>
          <div><span className="badge" style={{ background: '#fff', color: 'var(--accent)' }}><Icon name="zap" size="sm" />Flash deals</span><h1 style={{ color: '#fff', margin: '12px 0 6px' }}>Up to {Math.max(...all.map(p => pct(p.price, p.compareAt)))}% off today</h1><p style={{ color: '#ffe0e8', margin: 0 }}>{all.length} deals from top sellers. Limited stock — once it’s gone, it’s gone.</p></div>
          {end && <div><p style={{ color: '#fff', margin: '0 0 8px', fontWeight: 600 }}>Ending soonest</p><Countdown to={end} /></div>}
        </div>
        <div className="row" style={{ marginBottom: 20 }}>
          <button className={`chip ${!cat ? 'on' : ''}`} onClick={() => setCat('')}>All deals ({all.length})</button>
          {cats.map(c => <button key={c.slug} className={`chip ${cat === c.slug ? 'on' : ''}`} onClick={() => setCat(c.slug)}>{c.name}</button>)}
        </div>
        <div className="p-grid" style={{ paddingBottom: 56 }}>{list.map(p => <ProductCard key={p.id} product={p} deal />)}</div>
      </div>
    </>
  );
}
Deals.layout = page => <StoreLayout>{page}</StoreLayout>;
