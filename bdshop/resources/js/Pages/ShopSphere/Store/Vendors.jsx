import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { VendorCard } from '@/Components/ShopSphere/Shell';
import { PageHead, Empty } from '@/Components/ShopSphere/ui';
import { vendors as demo, categories, products } from '@/ShopSphere/data/catalog';
import { useVersion } from '@/ShopSphere/lib/store';

export default function Vendors({ vendors: given }) {
  useVersion();
  const all = (given || demo).filter(v => v.status === 'active');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [sort, setSort] = useState('rating');
  const list = all
    .filter(v => !q || `${v.name} ${v.tagline} ${v.city}`.toLowerCase().includes(q.toLowerCase()))
    .filter(v => !cat || products.some(p => p.vendorId === v.id && p.category === cat))
    .sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'followers' ? b.followers - a.followers : sort === 'new' ? new Date(b.since) - new Date(a.since) : a.name.localeCompare(b.name));
  return (
    <>
      <Title>Stores</Title>
      <PageHead title="Browse stores" sub={`${all.length} independent, verified sellers`} crumbs={[{ label: 'Stores' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <div className="toolbar">
          <div className="search-field grow" style={{ maxWidth: 380 }}><Icon name="search" size="sm" /><input className="input" placeholder="Search stores" value={q} onChange={e => setQ(e.target.value)} aria-label="Search stores" /></div>
          <div className="row" style={{ gap: 8 }}>
            <select value={cat} onChange={e => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort stores"><option value="rating">Top rated</option><option value="followers">Most followed</option><option value="new">Newest</option><option value="name">A–Z</option></select>
          </div>
        </div>
        {list.length ? <div className="v-grid">{list.map(v => <VendorCard key={v.id} vendor={v} />)}</div> : <Empty icon="store" title="No stores found" text="Try a different search or category." />}
      </div>
    </>
  );
}
Vendors.layout = page => <StoreLayout>{page}</StoreLayout>;
