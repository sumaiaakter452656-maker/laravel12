import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { Stars, Avatar, StatCard } from '@/Components/ShopSphere/ui';
import { products, reviewsFor, vendorById } from '@/ShopSphere/data/catalog';
import { useUser } from '@/ShopSphere/lib/auth';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { date, cx } from '@/ShopSphere/lib/format';

export default function VendorReviews() {
  const user = useUser();
  const vid = user?.vendorId || 1;
  const v = vendorById(vid);
  const all = products.filter(p => p.vendorId === vid).flatMap(p => reviewsFor(p, 3).map(r => ({ ...r, product: p }))).sort((a, b) => new Date(b.date) - new Date(a.date));
  const [filter, setFilter] = useState(0);
  const [replies, setReplies] = useState({});
  const [drafts, setDrafts] = useState({});
  const list = all.filter(r => !filter || r.rating === filter);
  const reply = id => {
    const text = (drafts[id] || '').trim();
    if (!text) return;
    submit(`/vendor/reviews/${id}/reply`, { text }, () => { setReplies(x => ({ ...x, [id]: text })); setDrafts(x => ({ ...x, [id]: '' })); toast('Reply posted'); });
  };
  return (
    <DashboardLayout role="vendor" title="Reviews" sub="What customers say about your products">
      <div className="stats">
        <StatCard label="Store rating" value={`${v.rating} / 5`} icon="star" tone="ok" />
        <StatCard label="Total ratings" value={v.reviews.toLocaleString()} icon="message" />
        <StatCard label="Awaiting reply" value={all.length - Object.keys(replies).length} icon="clock" tone="warn" />
        <StatCard label="Response rate" value={v.response} icon="check" tone="info" />
      </div>
      <div className="row" style={{ gap: 6 }}>{[0, 5, 4, 3].map(n => <button key={n} className={cx('chip', filter === n && 'on')} onClick={() => setFilter(n)}>{n ? `${n} stars` : 'All'}</button>)}</div>
      <div className="card">
        {list.map(r => (
          <div key={r.id} className="review">
            <div className="row"><Avatar name={r.author} /><div className="grow"><b>{r.author}</b><div className="muted small">{date(r.date)}</div></div><Stars value={r.rating} /></div>
            <div className="cell-prod" style={{ margin: '12px 0 6px', minWidth: 0 }}><span className="art" style={{ width: 32, height: 32 }}><ProductArt product={r.product} label={false} /></span><span className="small muted">{r.product.name}</span></div>
            <p style={{ margin: '6px 0' }}><b>{r.title}.</b> {r.body}</p>
            {replies[r.id] ? <div className="card flat small" style={{ padding: 14 }}><b>Your reply:</b> {replies[r.id]}</div> : (
              <div className="row" style={{ flexWrap: 'nowrap' }}><input className="input" placeholder="Write a public reply…" value={drafts[r.id] || ''} onChange={e => setDrafts(x => ({ ...x, [r.id]: e.target.value }))} onKeyDown={e => e.key === 'Enter' && reply(r.id)} aria-label="Reply" /><button className="btn sm" onClick={() => reply(r.id)}>Reply</button></div>
            )}
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
