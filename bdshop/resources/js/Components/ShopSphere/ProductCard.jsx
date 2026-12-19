import { Link } from '@inertiajs/react';
import { useState } from 'react';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { Stars, Price, Countdown, Qty, Modal } from './ui';
import { vendorById, productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore } from '@/ShopSphere/lib/store';
import { addToCart, toggleWishlist, toggleCompare, openQuickView, closeQuickView } from '@/ShopSphere/lib/actions';
import { pct, cx, money } from '@/ShopSphere/lib/format';

export default function ProductCard({ product: p, layout = 'grid', deal }) {
  const wished = useStore(s => s.wishlist.includes(p.id));
  const compared = useStore(s => s.compare.includes(p.id));
  const v = vendorById(p.vendorId);
  const flags = [];
  if (p.compareAt) flags.push(<span key="s" className="badge sale">-{pct(p.price, p.compareAt)}%</span>);
  if (p.tags.includes('new')) flags.push(<span key="n" className="badge new">New</span>);
  if (p.tags.includes('bestseller') && !deal) flags.push(<span key="b" className="badge hot">Bestseller</span>);
  if (p.stock === 0) flags.push(<span key="o" className="badge">Sold out</span>);
  const quick = () => (p.sizes.length ? openQuickView(p.id) : addToCart(p));
  const soldPct = Math.min(96, Math.round((p.sold / (p.sold + p.stock)) * 100));
  return (
    <article className={cx('pcard', layout === 'list' && 'list')}>
      <Link href={url.product(p.slug)} className="media" aria-label={p.name}>
        <ProductArt product={p} label={false} />
      </Link>
      <div className="flags">{flags}</div>
      <div className="tools">
        <button className={cx('tool', wished && 'on')} onClick={() => toggleWishlist(p.id)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={wished}><Icon name="heart" size="sm" /></button>
        <button className="tool" onClick={() => openQuickView(p.id)} aria-label="Quick view"><Icon name="eye" size="sm" /></button>
        <button className={cx('tool', compared && 'on')} onClick={() => toggleCompare(p.id)} aria-label="Compare" aria-pressed={compared}><Icon name="compare" size="sm" /></button>
      </div>
      <div className="body">
        <Link href={url.vendor(v.slug)} className="vendor row" style={{ gap: 4 }}>{v.name}{v.verified && <Icon name="verified" size="sm" style={{ color: 'var(--brand)', width: 13, height: 13 }} />}</Link>
        <Link href={url.product(p.slug)} className="name">{p.name}</Link>
        <div className="meta"><Stars value={p.rating} /><span>{p.rating.toFixed(1)} · {p.sold.toLocaleString()} sold</span></div>
        {layout === 'list' && <p className="desc muted small" style={{ margin: '4px 0' }}>{p.description}</p>}
        <Price price={p.price} compareAt={p.compareAt} />
        {deal && p.dealEndsAt && <>
          <div className="stockbar" title={`${soldPct}% sold`}><i style={{ width: `${soldPct}%` }} /></div>
          <div className="row between small"><span className="muted">{p.stock} left</span><Countdown to={p.dealEndsAt} small /></div>
        </>}
        <div className="add">
          <button className={cx('btn sm block', layout === 'list' ? '' : 'ghost')} onClick={quick} disabled={p.stock === 0}>
            <Icon name="cart" size="sm" />{p.stock === 0 ? 'Sold out' : p.sizes.length ? 'Choose options' : 'Add to cart'}
          </button>
        </div>
      </div>
    </article>
  );
}

export function QuickView() {
  const id = useStore(s => s.quickView);
  const p = id ? productById(id) : null;
  return (
    <Modal open={!!p} onClose={closeQuickView} label={p?.name}>
      {p && <QuickViewBody key={p.id} p={p} />}
    </Modal>
  );
}

function QuickViewBody({ p }) {
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(p.colors[0]?.[0]);
  const [size, setSize] = useState(null);
  const v = vendorById(p.vendorId);
  return (
    <div className="pd" style={{ padding: 24, gap: 28 }}>
      <div style={{ borderRadius: 16, overflow: 'hidden', aspectRatio: '1' }}><ProductArt product={p} /></div>
      <div className="pd-info">
        <Link href={url.vendor(v.slug)} className="muted small" onClick={closeQuickView}>{v.name}</Link>
        <h2 style={{ marginTop: 4 }}>{p.name}</h2>
        <Stars value={p.rating} count={p.reviewsCount} />
        <Price price={p.price} compareAt={p.compareAt} big />
        <p className="muted">{p.description}</p>
        {p.colors.length > 0 && <><div className="opt-label">Colour: <span>{color}</span></div><div className="row">{p.colors.map(([n, hex]) => <button key={n} className={cx('swatch', color === n && 'on')} style={{ background: hex }} onClick={() => setColor(n)} aria-label={n} />)}</div></>}
        {p.sizes.length > 0 && <><div className="opt-label">Size: <span>{size || 'Select'}</span></div><div className="row" style={{ gap: 8 }}>{p.sizes.map(s => <button key={s} className={cx('size', size === s && 'on')} onClick={() => setSize(s)}>{s}</button>)}</div></>}
        <div className="buy-row">
          <Qty value={qty} onChange={setQty} max={p.stock} />
          <button className="btn" disabled={!p.stock} onClick={() => { if (addToCart(p, { qty, color, size })) closeQuickView(); }}><Icon name="cart" size="sm" />Add · {money(p.price * qty)}</button>
        </div>
        <Link href={url.product(p.slug)} className="link" onClick={closeQuickView}>See full details →</Link>
      </div>
    </div>
  );
}
