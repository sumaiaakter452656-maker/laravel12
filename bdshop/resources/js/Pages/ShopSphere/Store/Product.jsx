import { Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { Crumbs, Stars, Price, Qty, Tabs, VendorLogo, Countdown, Avatar, SectionHead } from '@/Components/ShopSphere/ui';
import NotFound from './NotFound';
import { productBySlug, vendorById, categoryBySlug, reviewsFor, ratingBreakdown, relatedTo, products } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore, useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { addToCart, toggleWishlist, toggleCompare, addRecent, addReview, toast, toggleFollow } from '@/ShopSphere/lib/actions';
import { money, date, cx, compact } from '@/ShopSphere/lib/format';

// Server mode props: product, vendor, reviews, related
export default function Product({ slug, product: given, reviews: givenReviews, related: givenRelated }) {
  useVersion();
  const p = given || productBySlug(slug);
  if (!p) return <NotFound />;
  return <ProductView key={p.id} p={p} givenReviews={givenReviews} givenRelated={givenRelated} />;
}
Product.layout = page => <StoreLayout>{page}</StoreLayout>;

function ProductView({ p, givenReviews, givenRelated }) {
  const v = vendorById(p.vendorId);
  const cat = categoryBySlug(p.category);
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState('50% 50%');
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(p.colors[0]?.[0]);
  const [size, setSize] = useState(null);
  const [tab, setTab] = useState('desc');
  const wished = useStore(s => s.wishlist.includes(p.id));
  const compared = useStore(s => s.compare.includes(p.id));
  const following = useStore(s => s.following.includes(v.id));
  const mine = useStore(s => s.myReviews.filter(r => r.productId === p.id));
  useEffect(() => { addRecent(p.id); }, [p.id]);

  const reviews = [...mine, ...(givenReviews || reviewsFor(p))];
  const related = givenRelated || relatedTo(p);
  const fromSeller = products.filter(x => x.vendorId === v.id && x.id !== p.id && x.status === 'active').slice(0, 5);
  const hex = p.colors.find(c => c[0] === color)?.[1];
  const shown = hex && color !== p.colors[0]?.[0] ? { ...p, color: hex } : p;
  const eta = new Date(Date.now() + 4 * 86400000);
  const lowStock = p.stock > 0 && p.stock <= 15;
  const unavailableSize = s => p.category === 'footwear' && (p.id + s.length * 3 + Number(s)) % 7 === 0;

  const add = buyNow => {
    const ok = addToCart(p, { qty, color, size, open: !buyNow });
    if (ok && buyNow) router.visit(url.checkout());
  };
  const share = async () => {
    try { await navigator.clipboard.writeText(location.href); toast('Link copied to clipboard'); } catch { toast('Copy failed — use your browser’s share option', { type: 'err' }); }
  };

  return (
    <>
      <Title>{p.name}</Title>
      <div className="wrap">
        <Crumbs items={[{ label: cat.name, href: url.category(cat.slug) }, { label: p.sub, href: url.category(cat.slug, { sub: p.sub }) }, { label: p.name }]} />
        <div className="pd">
          <div className="gallery">
            <div className="thumbs">
              {[0, 1, 2, 3].map(i => <button key={i} className={view === i ? 'on' : ''} onClick={() => setView(i)} aria-label={`Image ${i + 1}`}><ProductArt product={shown} view={i} label={false} /></button>)}
            </div>
            <div className={cx('main', zoom && 'zoom')} onMouseEnter={() => setZoom(true)} onMouseLeave={() => setZoom(false)}
              onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`); }}>
              <ProductArt product={shown} view={view} style={{ transformOrigin: origin }} />
              {p.compareAt && <span className="badge sale" style={{ position: 'absolute', top: 16, left: 16 }}>Save {money(p.compareAt - p.price)}</span>}
            </div>
          </div>

          <div className="pd-info">
            <Link href={url.vendor(v.slug)} className="row small" style={{ gap: 6, fontWeight: 600, color: 'var(--brand)' }}><Icon name="store" size="sm" />{v.name}{v.verified && <Icon name="verified" size="sm" />}</Link>
            <h1 style={{ marginTop: 8 }}>{p.name}</h1>
            <div className="row small">
              <Stars value={p.rating} /><button className="link small" onClick={() => { setTab('reviews'); document.getElementById('pd-tabs')?.scrollIntoView({ behavior: 'smooth' }); }}>{p.rating.toFixed(1)} · {p.reviewsCount.toLocaleString()} reviews</button>
              <span className="muted">· {compact(p.sold)} sold</span><span className="muted">· SKU {p.sku}</span>
            </div>
            <Price price={p.price} compareAt={p.compareAt} big />
            {p.dealEndsAt && <div className="row" style={{ background: 'var(--accent-soft)', padding: 12, borderRadius: 12, justifyContent: 'space-between' }}><b style={{ color: 'var(--accent)' }} className="row"><Icon name="zap" size="sm" />Flash deal ends in</b><Countdown to={p.dealEndsAt} small /></div>}
            <p className="muted" style={{ marginTop: 14 }}>{p.description}</p>

            {p.colors.length > 0 && <>
              <div className="opt-label">Colour: <span>{color}</span></div>
              <div className="row">{p.colors.map(([n, hex]) => <button key={n} className={cx('swatch', color === n && 'on')} style={{ background: hex }} onClick={() => setColor(n)} aria-label={n} aria-pressed={color === n} title={n} />)}</div>
            </>}
            {p.sizes.length > 0 && <>
              <div className="opt-label row between">Size: <span>{size || 'Select a size'}</span><span className="grow" /><button className="link small" onClick={() => toast('Size guide: true to size. If between sizes, choose the larger.')}>Size guide</button></div>
              <div className="row" style={{ gap: 8 }}>{p.sizes.map(s => <button key={s} className={cx('size', size === s && 'on')} disabled={unavailableSize(s)} onClick={() => setSize(s)} aria-pressed={size === s}>{s}</button>)}</div>
            </>}

            <div className="opt-label">Quantity {p.stock > 0 ? <span>— {lowStock ? <b style={{ color: 'var(--accent)' }}>only {p.stock} left</b> : `${p.stock} in stock`}</span> : <span style={{ color: 'var(--bad)' }}>— out of stock</span>}</div>
            <div className="buy-row" style={{ marginTop: 0 }}>
              <Qty value={qty} onChange={setQty} max={Math.max(1, p.stock)} />
              <button className="btn lg" disabled={!p.stock} onClick={() => add(false)}><Icon name="cart" size="sm" />Add to cart</button>
              <button className="btn lg dark" disabled={!p.stock} onClick={() => add(true)}>Buy now</button>
            </div>
            <div className="row" style={{ gap: 18 }}>
              <button className={cx('link row', wished && 'on')} style={{ gap: 6, color: wished ? 'var(--accent)' : 'var(--ink-2)' }} onClick={() => toggleWishlist(p.id)}><Icon name="heart" size="sm" filled={wished} />{wished ? 'Saved' : 'Save'}</button>
              <button className="link row" style={{ gap: 6, color: compared ? 'var(--brand)' : 'var(--ink-2)' }} onClick={() => toggleCompare(p.id)}><Icon name="compare" size="sm" />{compared ? 'In compare' : 'Compare'}</button>
              <button className="link row" style={{ gap: 6, color: 'var(--ink-2)' }} onClick={share}><Icon name="copy" size="sm" />Copy link</button>
            </div>

            <div className="assure">
              <div><Icon name="truck" size="sm" />Arrives by {date(eta, { weekday: 'short', month: 'short', day: 'numeric' })}</div>
              <div><Icon name="refresh" size="sm" />30-day free returns</div>
              <div><Icon name="shield" size="sm" />Buyer guarantee</div>
            </div>

            <div className="vendor-box" style={{ marginTop: 18 }}>
              <VendorLogo vendor={v} />
              <div className="grow">
                <Link href={url.vendor(v.slug)}><b>{v.name}</b></Link>
                <div className="muted small">{v.rating} ★ · {v.response} response rate · ships in {v.shipsIn}</div>
              </div>
              <button className={cx('btn sm', following ? 'soft' : 'ghost')} onClick={() => toggleFollow(v.id)}>{following ? 'Following' : 'Follow'}</button>
            </div>
          </div>
        </div>

        <div id="pd-tabs" style={{ marginTop: 48 }}>
          <Tabs tabs={[['desc', 'Description'], ['specs', 'Specifications'], ['reviews', `Reviews (${p.reviewsCount + mine.length})`], ['ship', 'Shipping & returns']]} value={tab} onChange={setTab} />
          <div className="tab-body">
            {tab === 'desc' && <div style={{ maxWidth: 760 }}>
              <p>{p.description}</p>
              <p>Sold and shipped by <Link href={url.vendor(v.slug)} className="link">{v.name}</Link> from {v.city}. Every order on ShopSphere is covered by our buyer guarantee: if it doesn’t arrive or isn’t as described, you get your money back.</p>
              <ul>{Object.entries(p.specs || {}).slice(0, 3).map(([k, val]) => <li key={k}><b>{k}:</b> {val}</li>)}</ul>
            </div>}
            {tab === 'specs' && <table className="specs" style={{ maxWidth: 760 }}><tbody>
              {Object.entries({ SKU: p.sku, Category: `${cat.name} › ${p.sub}`, Seller: v.name, ...(p.specs || {}) }).map(([k, val]) => <tr key={k}><th>{k}</th><td>{val}</td></tr>)}
            </tbody></table>}
            {tab === 'reviews' && <Reviews p={p} reviews={reviews} />}
            {tab === 'ship' && <div style={{ maxWidth: 760 }} className="stack">
              <div className="perk"><span className="ic"><Icon name="truck" /></span><div><b>Delivery</b><span>Standard 4–6 business days ($5.99, free over $75). Express 1–2 days ($14.99). Ships from {v.city}.</span></div></div>
              <div className="perk"><span className="ic"><Icon name="refresh" /></span><div><b>Returns</b><span>Return within 30 days of delivery in original condition. Start a return from your order page.</span></div></div>
              <div className="perk"><span className="ic"><Icon name="shield" /></span><div><b>Buyer guarantee</b><span>Covered from checkout to delivery. If something goes wrong, ShopSphere support steps in.</span></div></div>
            </div>}
          </div>
        </div>
      </div>

      {fromSeller.length > 0 && <section className="section" style={{ paddingTop: 16 }}><div className="wrap">
        <SectionHead title={`More from ${v.name}`} href={url.vendor(v.slug)} linkText="Visit store" />
        <div className="p-grid cols-5">{fromSeller.map(x => <ProductCard key={x.id} product={x} />)}</div>
      </div></section>}
      <section className="section soft"><div className="wrap">
        <SectionHead title="You may also like" href={url.category(cat.slug)} linkText={`More in ${cat.name}`} />
        <div className="scroller">{related.map(x => <ProductCard key={x.id} product={x} />)}</div>
      </div></section>
    </>
  );
}

function Reviews({ p, reviews }) {
  const user = useUser();
  const [filter, setFilter] = useState(0);
  const [form, setForm] = useState({ rating: 0, title: '', body: '' });
  const [err, setErr] = useState('');
  const [helpful, setHelpful] = useState({});
  const br = ratingBreakdown(p);
  const shown = reviews.filter(r => !filter || r.rating === filter);
  const send = e => {
    e.preventDefault();
    if (!form.rating) return setErr('Please choose a star rating.');
    if (form.body.trim().length < 10) return setErr('Please write at least a sentence (10+ characters).');
    setErr('');
    addReview(p.id, form);
    setForm({ rating: 0, title: '', body: '' });
  };
  return (
    <div className="stack" style={{ gap: 28 }}>
      <div className="rating-sum">
        <div><div className="big">{p.rating.toFixed(1)}</div><Stars value={p.rating} /><div className="muted small" style={{ marginTop: 6 }}>Based on {p.reviewsCount.toLocaleString()} reviews</div></div>
        <div className="stack" style={{ gap: 6 }}>
          {br.map((pc, i) => <button key={i} className="rbar" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', textAlign: 'left', color: 'inherit', opacity: filter && filter !== 5 - i ? .45 : 1 }} onClick={() => setFilter(filter === 5 - i ? 0 : 5 - i)}><span>{5 - i} stars</span><span className="bar"><i style={{ width: `${pc}%` }} /></span><span className="muted">{pc}%</span></button>)}
        </div>
      </div>
      <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1fr) 360px' }}>
        <div>
          {filter > 0 && <div className="row" style={{ marginBottom: 8 }}><span className="chip on">{filter} stars<button className="link" onClick={() => setFilter(0)} aria-label="Clear"><Icon name="x" size="sm" /></button></span></div>}
          {shown.length ? shown.map(r => (
            <div key={r.id} className="review">
              <div className="row"><Avatar name={r.author} /><div className="grow"><b>{r.author}</b>{r.verified && <span className="badge ok" style={{ marginLeft: 8 }}><Icon name="check" size="sm" />Verified purchase</span>}<div className="muted small">{date(r.date)}</div></div><Stars value={r.rating} /></div>
              {r.title && <h4 style={{ marginTop: 12 }}>{r.title}</h4>}
              <p style={{ margin: '6px 0 10px' }}>{r.body}</p>
              <button className="link small" style={{ color: 'var(--ink-3)' }} disabled={helpful[r.id]} onClick={() => setHelpful(h => ({ ...h, [r.id]: true }))}>Helpful ({r.helpful + (helpful[r.id] ? 1 : 0)})</button>
            </div>
          )) : <p className="muted">No {filter}-star reviews yet.</p>}
        </div>
        <form className="card" onSubmit={send} style={{ alignSelf: 'start' }}>
          <h3>Write a review</h3>
          {user ? <>
            <div className="star-input" role="radiogroup" aria-label="Your rating">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} className={form.rating >= n ? 'on' : ''} onClick={() => setForm(f => ({ ...f, rating: n }))} aria-label={`${n} stars`} role="radio" aria-checked={form.rating === n}><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" /></svg></button>)}</div>
            <div className="stack" style={{ marginTop: 12 }}>
              <input className="input" placeholder="Headline (optional)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} aria-label="Review headline" />
              <textarea className="input" placeholder="What did you like or dislike?" value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} aria-label="Review" />
              {err && <span className="err-text">{err}</span>}
              <button className="btn">Post review</button>
            </div>
          </> : <><p className="muted">Sign in to share your experience with this product.</p><Link href={url.login(url.product(p.slug))} className="btn block">Sign in to review</Link></>}
        </form>
      </div>
    </div>
  );
}
