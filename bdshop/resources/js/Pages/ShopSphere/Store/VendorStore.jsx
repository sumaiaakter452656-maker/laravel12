import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { VendorLogo, Stars, Tabs, Avatar, Empty } from '@/Components/ShopSphere/ui';
import NotFound from './NotFound';
import { vendorBySlug, products, reviewsFor, SORTS, categoryBySlug } from '@/ShopSphere/data/catalog';
import { useStore, useVersion } from '@/ShopSphere/lib/store';
import { toggleFollow, toast } from '@/ShopSphere/lib/actions';
import { compact, date, cx } from '@/ShopSphere/lib/format';

export default function VendorStore({ slug, vendor: given, products: givenProducts }) {
  useVersion();
  const v = given || vendorBySlug(slug);
  const following = useStore(s => (v ? s.following.includes(v.id) : false));
  const [tab, setTab] = useState('products');
  const [q, setQ] = useState('');
  const [sub, setSub] = useState('');
  const [sort, setSort] = useState('featured');
  if (!v) return <NotFound />;
  const all = givenProducts || products.filter(p => p.vendorId === v.id && p.status === 'active');
  const subs = [...new Set(all.map(p => p.sub))];
  const sorters = { featured: (a, b) => b.sold - a.sold, newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt), 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, popular: (a, b) => b.sold - a.sold };
  const list = all.filter(p => (!sub || p.sub === sub) && (!q || p.name.toLowerCase().includes(q.toLowerCase()))).sort(sorters[sort]);
  const reviews = all.slice(0, 4).flatMap(p => reviewsFor(p, 2).map(r => ({ ...r, product: p })));
  return (
    <>
      <Title>{v.name}</Title>
      <div className="wrap" style={{ padding: 0 }}>
        <div className="vcover" style={{ background: `linear-gradient(120deg, ${v.cover[0]}, ${v.cover[1]})` }} />
        <div className="vhead">
          <VendorLogo vendor={v} lg />
          <div className="grow" style={{ paddingBottom: 4 }}>
            <h1 className="row" style={{ fontSize: 'clamp(26px,3vw,36px)', margin: 0 }}>{v.name}{v.verified && <span className="badge brand"><Icon name="verified" size="sm" />Verified seller</span>}</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>{v.tagline}</p>
          </div>
          <div className="row" style={{ paddingBottom: 4 }}>
            <button className={cx('btn', following ? 'soft' : '')} onClick={() => toggleFollow(v.id)}><Icon name={following ? 'check' : 'plus'} size="sm" />{following ? 'Following' : 'Follow store'}</button>
            <button className="btn ghost" onClick={() => toast(`Message sent to ${v.name}. They usually reply within a few hours.`)}><Icon name="message" size="sm" />Contact</button>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="vstats card flat" style={{ margin: '24px 0' }}>
          <div><b className="row" style={{ gap: 6 }}>{v.rating}<Stars value={v.rating} /></b><span>{compact(v.reviews)} ratings</span></div>
          <div><b>{compact(v.followers + (following ? 1 : 0))}</b><span>followers</span></div>
          <div><b>{all.length}</b><span>products</span></div>
          <div><b>{compact(v.sales)}</b><span>orders shipped</span></div>
          <div><b>{v.response}</b><span>response rate</span></div>
          <div><b>{v.shipsIn}</b><span>ships in</span></div>
        </div>
        <Tabs tabs={[['products', `Products (${all.length})`], ['reviews', 'Reviews'], ['about', 'About']]} value={tab} onChange={setTab} />
        <div className="tab-body" style={{ paddingBottom: 56 }}>
          {tab === 'products' && <>
            <div className="toolbar">
              <div className="row" style={{ gap: 6 }}>
                <button className={cx('chip', !sub && 'on')} onClick={() => setSub('')}>All</button>
                {subs.map(s => <button key={s} className={cx('chip', sub === s && 'on')} onClick={() => setSub(s)}>{s}</button>)}
              </div>
              <div className="row" style={{ gap: 8 }}>
                <div className="search-field"><Icon name="search" size="sm" /><input className="input" style={{ minHeight: 40 }} placeholder="Search this store" value={q} onChange={e => setQ(e.target.value)} aria-label="Search this store" /></div>
                <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort">{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
              </div>
            </div>
            {list.length ? <div className="p-grid">{list.map(p => <ProductCard key={p.id} product={p} />)}</div> : <Empty icon="search" title="No products match" />}
          </>}
          {tab === 'reviews' && <div style={{ maxWidth: 820 }}>{reviews.map(r => (
            <div key={r.id} className="review">
              <div className="row"><Avatar name={r.author} /><div className="grow"><b>{r.author}</b><div className="muted small">on {r.product.name} · {date(r.date)}</div></div><Stars value={r.rating} /></div>
              <p style={{ margin: '10px 0 0' }}><b>{r.title}.</b> {r.body}</p>
            </div>
          ))}</div>}
          {tab === 'about' && <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
            <div><h3>About {v.name}</h3><p>{v.tagline} Founded by {v.owner}, {v.name} has been selling on ShopSphere since {date(v.since, { month: 'long', year: 'numeric' })} and ships from {v.city}.</p><p>Categories: {[...new Set(all.map(p => categoryBySlug(p.category).name))].join(', ')}.</p></div>
            <div className="card stack" style={{ gap: 10 }}>
              <div className="row small"><Icon name="pin" size="sm" />{v.city}</div>
              <div className="row small"><Icon name="clock" size="sm" />Member since {date(v.since)}</div>
              <div className="row small"><Icon name="truck" size="sm" />Ships in {v.shipsIn}</div>
              <div className="row small"><Icon name="refresh" size="sm" />30-day returns accepted</div>
            </div>
          </div>}
        </div>
      </div>
    </>
  );
}
VendorStore.layout = page => <StoreLayout>{page}</StoreLayout>;
