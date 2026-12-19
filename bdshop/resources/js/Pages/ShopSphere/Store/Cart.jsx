import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { Crumbs, Qty, Empty, VendorLogo, SectionHead } from '@/Components/ShopSphere/ui';
import { queryProducts } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useCart, updateQty, removeFromCart, saveForLater, applyCoupon, removeCoupon, clearCart } from '@/ShopSphere/lib/actions';
import { money } from '@/ShopSphere/lib/format';
import config from '@/ShopSphere/config';

export function Summary({ totals, coupon, children, showCoupon = true }) {
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState(null);
  const apply = e => { e.preventDefault(); if (!code.trim()) return; const r = applyCoupon(code); setMsg(r); if (r.ok) setCode(''); };
  return (
    <div className="card sticky">
      <h3>Order summary</h3>
      <div className="kv"><span>Subtotal ({totals.count} items)</span><span>{money(totals.subtotal)}</span></div>
      <div className="kv"><span>Shipping {totals.groups.length > 1 && <span className="muted small">({totals.groups.length} parcels)</span>}</span><span>{totals.shipping ? money(totals.shipping) : <b style={{ color: 'var(--ok)' }}>Free</b>}</span></div>
      {totals.discount > 0 && <div className="kv" style={{ color: 'var(--ok)' }}><span>Discount ({totals.coupon.code})</span><span>−{money(totals.discount)}</span></div>}
      {totals.fee > 0 && <div className="kv"><span>Cash on delivery fee</span><span>{money(totals.fee)}</span></div>}
      <div className="kv"><span>Estimated tax ({Math.round(config.taxRate * 100)}%)</span><span>{money(totals.tax)}</span></div>
      <div className="kv total"><span>Total</span><span>{money(totals.total)}</span></div>
      {showCoupon && (coupon ? (
        <div className="notice ok" style={{ marginTop: 14, justifyContent: 'space-between' }}><span className="row" style={{ gap: 8 }}><Icon name="tag" size="sm" />{coupon} applied</span><button className="link small" onClick={() => { removeCoupon(); setMsg(null); }}>Remove</button></div>
      ) : (
        <form className="coupon" onSubmit={apply} style={{ marginTop: 14 }}>
          <input className="input" placeholder="Promo code" value={code} onChange={e => setCode(e.target.value)} aria-label="Promo code" />
          <button className="btn ghost">Apply</button>
        </form>
      ))}
      {msg && !msg.ok && <p className="err-text" style={{ marginTop: 8 }}>{msg.message}</p>}
      {!coupon && <p className="muted small" style={{ margin: '8px 0 0' }}>Try <b>WELCOME10</b>, <b>SHIPFREE</b> or <b>SAVE25</b></p>}
      {children}
    </div>
  );
}

export default function Cart() {
  const { lines, totals, coupon } = useCart();
  const suggestions = queryProducts({ sort: 'popular' }).filter(p => !lines.some(l => l.productId === p.id)).slice(0, 5);
  return (
    <>
      <Title>Shopping cart</Title>
      <div className="wrap">
        <Crumbs items={[{ label: 'Cart' }]} />
        <div className="row between" style={{ marginBottom: 20 }}><h1 style={{ fontSize: 'clamp(26px,3vw,36px)', margin: 0 }}>Shopping cart</h1>{lines.length > 0 && <button className="link small" style={{ color: 'var(--ink-3)' }} onClick={clearCart}>Empty cart</button>}</div>
        {lines.length ? (
          <div className="two-col">
            <div>
              <div className="free-ship" style={{ marginBottom: 18 }}>
                {totals.toFree > 0 ? <>You’re <b>{money(totals.toFree)}</b> away from free standard shipping.</> : <b>Nice — standard shipping is free on this order.</b>}
                <div className="bar"><i style={{ width: `${Math.min(100, (totals.subtotal / config.freeShippingThreshold) * 100)}%` }} /></div>
              </div>
              {totals.groups.map(g => (
                <div key={g.vendor.id} className="vgroup">
                  <div className="vgroup-h">
                    <Link href={url.vendor(g.vendor.slug)} className="row" style={{ gap: 10 }}><VendorLogo vendor={g.vendor} /><span><b>{g.vendor.name}</b><div className="muted small">Ships in {g.vendor.shipsIn} from {g.vendor.city}</div></span></Link>
                    <span className="small">Store subtotal <b>{money(g.subtotal)}</b></span>
                  </div>
                  {g.lines.map(l => (
                    <div key={l.key} className="citem">
                      <Link href={url.product(l.product.slug)} className="art"><ProductArt product={l.product} label={false} /></Link>
                      <div>
                        <Link href={url.product(l.product.slug)} style={{ fontWeight: 600 }}>{l.product.name}</Link>
                        <div className="muted small">{[l.color && `Colour: ${l.color}`, l.size && `Size: ${l.size}`].filter(Boolean).join(' · ')} {l.product.stock <= 15 && <span style={{ color: 'var(--accent)' }}>· Only {l.product.stock} left</span>}</div>
                        <div className="ctrl">
                          <Qty small value={l.qty} max={l.product.stock} onChange={n => updateQty(l.key, n)} />
                          <button className="link small" onClick={() => saveForLater(l.key)}>Save for later</button>
                          <button className="link small" style={{ color: 'var(--bad)' }} onClick={() => removeFromCart(l.key)}>Remove</button>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}><b>{money(l.lineTotal)}</b>{l.qty > 1 && <div className="muted small">{money(l.product.price)} each</div>}</div>
                    </div>
                  ))}
                </div>
              ))}
              <Link href={url.shop()} className="link row" style={{ gap: 6 }}><Icon name="arrowLeft" size="sm" />Continue shopping</Link>
            </div>
            <Summary totals={totals} coupon={coupon}>
              <button className="btn lg block" style={{ marginTop: 18 }} onClick={() => router.visit(url.checkout())}><Icon name="lock" size="sm" />Proceed to checkout</button>
              <p className="muted small row" style={{ gap: 6, justifyContent: 'center', marginTop: 12 }}><Icon name="shield" size="sm" />Secure checkout · Buyer guarantee</p>
            </Summary>
          </div>
        ) : (
          <Empty icon="bag" title="Your cart is empty" text="Items you add will appear here, grouped by the store that ships them." action={<Link href={url.shop()} className="btn">Start shopping</Link>} />
        )}
      </div>
      <section className="section"><div className="wrap"><SectionHead title="Popular with shoppers" /><div className="p-grid cols-5">{suggestions.map(p => <ProductCard key={p.id} product={p} />)}</div></div></section>
    </>
  );
}
Cart.layout = page => <StoreLayout>{page}</StoreLayout>;
