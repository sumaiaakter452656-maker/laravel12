// Footer, mini-cart drawer, toasts and vendor card.
import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { Drawer, Qty, Empty, VendorLogo, Stars } from './ui';
import { Logo } from './Header';
import config from '@/ShopSphere/config';
import { categories } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore } from '@/ShopSphere/lib/store';
import { useCart, closeCart, updateQty, removeFromCart, dismissToast, toast, submit, toggleFollow } from '@/ShopSphere/lib/actions';
import { money, compact, cx } from '@/ShopSphere/lib/format';

export function Footer() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const sub = e => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Please enter a valid email', { type: 'err' });
    setBusy(true);
    submit('/newsletter', { email }, () => { setBusy(false); setEmail(''); toast('You are subscribed — watch your inbox for deals'); });
  };
  return (
    <>
      <section className="newsletter">
        <div className="wrap">
          <div><h3>Get first dibs on flash deals</h3><p>One short email a week. New stores, price drops and member-only codes.</p></div>
          <form onSubmit={sub}>
            <label className="sr" htmlFor="nl-email">Email address</label>
            <input id="nl-email" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            <button className="btn dark" disabled={busy}>{busy ? 'Subscribing…' : 'Subscribe'}</button>
          </form>
        </div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="fcols">
            <div>
              <Logo />
              <p style={{ marginTop: 14, maxWidth: 320 }}>{config.tagline} Independent sellers ship directly to you, protected by ShopSphere Buyer Guarantee.</p>
              <p className="row" style={{ gap: 8 }}><Icon name="mail" size="sm" />{config.supportEmail}</p>
              <p className="row" style={{ gap: 8 }}><Icon name="phone" size="sm" />{config.supportPhone}</p>
            </div>
            <div><h4>Shop</h4><ul>{categories.slice(0, 6).map(c => <li key={c.slug}><Link href={url.category(c.slug)}>{c.name}</Link></li>)}</ul></div>
            <div><h4>Customer care</h4><ul><li><Link href={url.account()}>My account</Link></li><li><Link href={url.track()}>Track an order</Link></li><li><Link href={url.faq()}>Help &amp; FAQ</Link></li><li><Link href={url.contact()}>Contact us</Link></li><li><Link href={url.wishlist()}>Wishlist</Link></li></ul></div>
            <div><h4>Sell</h4><ul><li><Link href={url.sell()}>Become a seller</Link></li><li><Link href={url.vendorDash()}>Seller dashboard</Link></li><li><Link href={url.vendors()}>Browse stores</Link></li><li><Link href={url.faq()}>Seller fees</Link></li></ul></div>
            <div><h4>Company</h4><ul><li><Link href={url.about()}>About ShopSphere</Link></li><li><Link href={url.deals()}>Flash deals</Link></li><li><Link href={url.admin()}>Admin panel</Link></li></ul></div>
          </div>
          <div className="fbottom">
            <span>© {new Date().getFullYear()} {config.appName}. All rights reserved.</span>
            <div className="pay">{['VISA', 'Mastercard', 'AMEX', 'PayPal', 'Apple Pay', 'COD'].map(p => <span key={p}>{p}</span>)}</div>
          </div>
        </div>
      </footer>
    </>
  );
}

export function MiniCart() {
  const open = useStore(s => s.cartOpen);
  const { lines, totals } = useCart();
  const go = href => { closeCart(); router.visit(href); };
  return (
    <Drawer open={open} onClose={closeCart} title={`Your cart (${totals.count})`}
      footer={lines.length > 0 && <>
        <div className="kv"><span>Subtotal</span><b>{money(totals.subtotal)}</b></div>
        <span className="muted small">Shipping and taxes calculated at checkout.</span>
        <button className="btn block" onClick={() => go(url.checkout())}><Icon name="lock" size="sm" />Checkout</button>
        <button className="btn ghost block" onClick={() => go(url.cart())}>View full cart</button>
      </>}>
      {lines.length ? <>
        <div className="free-ship">
          {totals.toFree > 0 ? <>Add <b>{money(totals.toFree)}</b> more for free standard shipping</> : <b>You’ve unlocked free standard shipping</b>}
          <div className="bar"><i style={{ width: `${Math.min(100, (totals.subtotal / config.freeShippingThreshold) * 100)}%` }} /></div>
        </div>
        {lines.map(l => (
          <div key={l.key} className="mini-item">
            <Link href={url.product(l.product.slug)} className="art" onClick={closeCart}><ProductArt product={l.product} label={false} /></Link>
            <div>
              <Link href={url.product(l.product.slug)} onClick={closeCart} style={{ fontWeight: 600, fontSize: 14 }}>{l.product.name}</Link>
              <div className="muted small">{[l.color, l.size].filter(Boolean).join(' / ')}{(l.color || l.size) && ' · '}{l.vendor.name}</div>
              <div className="row" style={{ marginTop: 6 }}><Qty small value={l.qty} max={l.product.stock} onChange={n => updateQty(l.key, n)} /><button className="link small" style={{ color: 'var(--ink-3)' }} onClick={() => removeFromCart(l.key)}>Remove</button></div>
            </div>
            <b>{money(l.lineTotal)}</b>
          </div>
        ))}
      </> : <Empty icon="bag" title="Your cart is empty" text="Browse thousands of products from independent sellers." action={<button className="btn" onClick={() => go(url.shop())}>Start shopping</button>} />}
    </Drawer>
  );
}

export function Toasts() {
  const toasts = useStore(s => s.toasts);
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={cx('toast', t.type === 'err' && 'err')}>
          <span className="t-ic"><Icon name={t.type === 'err' ? 'alert' : 'check'} size="sm" /></span>
          <span className="grow">{t.message}</span>
          {t.action?.href && <Link href={t.action.href} onClick={() => dismissToast(t.id)}>{t.action.label}</Link>}
          {t.action?.run && <a href="#undo" onClick={e => { e.preventDefault(); t.action.run(); dismissToast(t.id); }}>{t.action.label}</a>}
        </div>
      ))}
    </div>
  );
}

export function VendorCard({ vendor: v }) {
  const following = useStore(s => s.following.includes(v.id));
  return (
    <div className="vcard">
      <Link href={url.vendor(v.slug)} className="cov" style={{ background: `linear-gradient(120deg, ${v.cover[0]}, ${v.cover[1]})` }} aria-label={v.name} />
      <div className="in">
        <VendorLogo vendor={v} />
        <Link href={url.vendor(v.slug)}><h3 style={{ margin: 0 }} className="row">{v.name}{v.verified && <Icon name="verified" size="sm" style={{ color: 'var(--brand)' }} />}</h3></Link>
        <p className="muted small" style={{ margin: 0 }}>{v.tagline}</p>
        <div className="row small muted"><Stars value={v.rating} /><span>{v.rating} · {compact(v.followers)} followers · {v.products} products</span></div>
        <div className="row" style={{ marginTop: 'auto', paddingTop: 6 }}>
          <Link href={url.vendor(v.slug)} className="btn sm">Visit store</Link>
          <button className={cx('btn sm', following ? 'soft' : 'ghost')} onClick={() => toggleFollow(v.id)}>{following ? 'Following' : 'Follow'}</button>
        </div>
      </div>
    </div>
  );
}
