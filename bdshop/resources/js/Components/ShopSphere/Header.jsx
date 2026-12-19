import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { Drawer } from './ui';
import config, { isDemo } from '@/ShopSphere/config';
import { categories, products, vendors, vendorById } from '@/ShopSphere/data/catalog';
import { url, pathOf, parseQuery } from '@/ShopSphere/lib/routes';
import { useStore, setState } from '@/ShopSphere/lib/store';
import { openCart, logout, toggleTheme, homeFor } from '@/ShopSphere/lib/actions';
import { money, cx } from '@/ShopSphere/lib/format';

export function Logo({ to = '/' }) {
  return <Link href={to} className="logo" aria-label={`${config.appName} home`}><span className="logo-mark" /><span>Shop<b>Sphere</b></span></Link>;
}

function SearchBox() {
  const { url: cur } = usePage();
  const qs = parseQuery(cur);
  const [q, setQ] = useState(qs.q || '');
  const [cat, setCat] = useState(qs.category || '');
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(-1);
  const box = useRef(null);
  useEffect(() => { setQ(parseQuery(cur).q || ''); }, [cur]);
  useEffect(() => {
    const h = e => box.current && !box.current.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, []);
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return products.filter(p => p.status === 'active' && (!cat || p.category === cat) && `${p.name} ${p.sub} ${vendorById(p.vendorId).name}`.toLowerCase().includes(t)).slice(0, 6);
  }, [q, cat]);
  const go = e => {
    e?.preventDefault();
    setOpen(false);
    if (hi >= 0 && hits[hi]) return router.visit(url.product(hits[hi].slug));
    router.visit(url.search(q.trim(), { category: cat }));
  };
  return (
    <form className="hsearch" role="search" onSubmit={go} ref={box}>
      <label className="sr" htmlFor="ss-cat">Category</label>
      <select id="ss-cat" value={cat} onChange={e => setCat(e.target.value)}>
        <option value="">All categories</option>
        {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
      </select>
      <label className="sr" htmlFor="ss-q">Search products</label>
      <input id="ss-q" value={q} placeholder="Search products, brands and stores" autoComplete="off"
        onChange={e => { setQ(e.target.value); setOpen(true); setHi(-1); }} onFocus={() => setOpen(true)}
        onKeyDown={e => { if (e.key === 'ArrowDown') { e.preventDefault(); setHi(h => Math.min(hits.length - 1, h + 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => Math.max(-1, h - 1)); } if (e.key === 'Escape') setOpen(false); }} />
      <button type="submit" aria-label="Search"><Icon name="search" /></button>
      {open && q.trim().length >= 2 && (
        <div className="suggest" role="listbox">
          {hits.length ? hits.map((p, i) => (
            <Link key={p.id} href={url.product(p.slug)} className={i === hi ? 'on' : ''} onClick={() => setOpen(false)} role="option" aria-selected={i === hi}>
              <span className="art"><ProductArt product={p} label={false} /></span>
              <span className="grow"><b style={{ display: 'block', fontSize: 14 }}>{p.name}</b><span className="muted small">{vendorById(p.vendorId).name}</span></span>
              <b>{money(p.price)}</b>
            </Link>
          )) : <p className="muted small" style={{ padding: 10, margin: 0 }}>No quick matches — press Enter to search everything.</p>}
          {hits.length > 0 && <button type="submit" className="link small" style={{ padding: 10 }}>See all results for “{q}”</button>}
        </div>
      )}
    </form>
  );
}

function AccountMenu() {
  const user = useStore(s => s.user);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = e => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', h);
    return () => document.removeEventListener('pointerdown', h);
  }, []);
  if (!user) return <Link href={url.login()} className="icon-btn" aria-label="Sign in"><Icon name="user" /></Link>;
  return (
    <div className="rel" ref={ref}>
      <button className="icon-btn" onClick={() => setOpen(o => !o)} aria-label="Account menu" aria-expanded={open}><Icon name="user" /></button>
      {open && (
        <div className="menu-pop" onClick={() => setOpen(false)}>
          <div style={{ padding: '8px 12px 10px' }}><b>{user.name}</b><div className="muted small">{user.email}</div></div>
          <Link href={homeFor(user)}><Icon name="grid" size="sm" />{user.role === 'customer' ? 'My account' : user.role === 'vendor' ? 'Seller dashboard' : 'Admin dashboard'}</Link>
          <Link href={url.orders()}><Icon name="box" size="sm" />My orders</Link>
          <Link href={url.wishlist()}><Icon name="heart" size="sm" />Wishlist</Link>
          <button onClick={logout}><Icon name="logout" size="sm" />Sign out</button>
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const { url: cur } = usePage();
  const path = pathOf(cur);
  const cartCount = useStore(s => s.cart.reduce((n, l) => n + l.qty, 0));
  const wishCount = useStore(s => s.wishlist.length);
  const cmpCount = useStore(s => s.compare.length);
  const theme = useStore(s => s.theme);
  const user = useStore(s => s.user);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => { setMega(false); setMobile(false); }, [cur]);
  const links = [['/', 'Home'], ['/shop', 'Shop all'], ['/deals', 'Flash deals', 'deal'], ['/shop?sort=newest', 'New arrivals'], ['/vendors', 'Stores'], ['/sell', 'Sell on ShopSphere'], ['/track-order', 'Track order']];
  return (
    <>
      {isDemo() && (
        <div className="demo-bar"><div className="wrap">
          <span>Demo storefront · all products, sellers and orders are sample data</span>
          <span className="hide-sm">Try the panels: <Link href={url.login()}>customer, seller or admin sign-in</Link></span>
        </div></div>
      )}
      <header className="header">
        <div className="wrap header-main">
          <button className="icon-btn show-sm" onClick={() => setMobile(true)} aria-label="Open menu"><Icon name="menu" /></button>
          <Logo />
          <SearchBox />
          <div className="hactions">
            <button className="icon-btn hide-sm" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'}><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
            <Link href={url.compare()} className="icon-btn hide-sm" aria-label={`Compare (${cmpCount})`}><Icon name="compare" />{cmpCount > 0 && <span className="count">{cmpCount}</span>}</Link>
            <Link href={url.wishlist()} className="icon-btn" aria-label={`Wishlist (${wishCount})`}><Icon name="heart" />{wishCount > 0 && <span className="count">{wishCount}</span>}</Link>
            <AccountMenu />
            <button className="icon-btn" onClick={openCart} aria-label={`Cart (${cartCount})`}><Icon name="bag" />{cartCount > 0 && <span className="count">{cartCount}</span>}</button>
          </div>
        </div>
        <nav className="nav rel" aria-label="Main">
          <div className="wrap">
            <button className="cat-btn" onClick={() => setMega(m => !m)} aria-expanded={mega}><Icon name="grid" size="sm" />Categories<Icon name="chevronDown" size="sm" /></button>
            <div className="nav-links">{links.map(([h, l, k]) => <Link key={h} href={h} className={cx(k, path === pathOf(h) && !h.includes('?') && 'on')}>{l}</Link>)}</div>
            <span className="muted small hide-sm" style={{ marginLeft: 'auto', whiteSpace: 'nowrap' }}>Free shipping over {money(config.freeShippingThreshold)}</span>
          </div>
          {mega && (
            <div className="mega" onMouseLeave={() => setMega(false)}>
              <div className="wrap">
                {categories.map(c => (
                  <div key={c.slug}>
                    <h4><Link href={url.category(c.slug)}><span className="cat-dot" style={{ background: c.tint, color: c.color }}><Icon name={c.icon} size="sm" /></span>{c.name}</Link></h4>
                    <ul>{c.subs.map(s => <li key={s}><Link href={url.category(c.slug, { sub: s })}>{s}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>
      <Drawer open={mobile} onClose={() => setMobile(false)} title="Menu" side="left">
        <div className="mobile-nav">
          {links.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
          <Link href={url.compare()}>Compare ({cmpCount})</Link>
          <Link href={user ? homeFor(user) : url.login()}>{user ? 'My dashboard' : 'Sign in / Register'}</Link>
          <button className="btn ghost block" style={{ marginTop: 16 }} onClick={toggleTheme}><Icon name={theme === 'dark' ? 'sun' : 'moon'} size="sm" />{theme === 'dark' ? 'Light' : 'Dark'} theme</button>
          <h4 style={{ marginTop: 24 }}>Categories</h4>
          {categories.map(c => <Link key={c.slug} href={url.category(c.slug)}><span className="cat-dot" style={{ background: c.tint, color: c.color }}><Icon name={c.icon} size="sm" /></span>{c.name}</Link>)}
        </div>
      </Drawer>
    </>
  );
}
