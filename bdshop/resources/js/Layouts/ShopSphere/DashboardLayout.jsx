import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import Icon from '@/Components/ShopSphere/Icon';
import { Logo } from '@/Components/ShopSphere/Header';
import { Toasts, MiniCart } from '@/Components/ShopSphere/Shell';
import { Drawer, Avatar } from '@/Components/ShopSphere/ui';
import config from '@/ShopSphere/config';
import { url, pathOf } from '@/ShopSphere/lib/routes';
import { useStore } from '@/ShopSphere/lib/store';
import { useRequireRole } from '@/ShopSphere/lib/auth';
import { logout, toggleTheme } from '@/ShopSphere/lib/actions';
import { orders, notifications, vendorApplications } from '@/ShopSphere/data/ops';
import { products, vendorById } from '@/ShopSphere/data/catalog';
import { ago, cx } from '@/ShopSphere/lib/format';

const MENUS = {
  customer: { label: 'My account', items: [
    [url.account(), 'Overview', 'grid'], [url.orders(), 'Orders', 'box'], [url.wishlist(), 'Wishlist', 'heart', true], [url.addresses(), 'Addresses', 'pin'], [url.profile(), 'Profile & security', 'user'],
  ] },
  vendor: { label: 'Seller centre', items: [
    [url.vendorDash(), 'Dashboard', 'grid'], [url.vendorProducts(), 'Products', 'tag'], [url.vendorProductNew(), 'Add product', 'plus'], [url.vendorOrders(), 'Orders', 'box', false, 'pendingVendor'], [url.vendorEarnings(), 'Earnings & payouts', 'wallet'], [url.vendorReviews(), 'Reviews', 'star'], [url.vendorSettings(), 'Store settings', 'settings'],
  ] },
  admin: { label: 'Administration', items: [
    [url.admin(), 'Overview', 'grid'], [url.adminOrders(), 'Orders', 'box', false, 'pendingAll'], [url.adminProducts(), 'Products', 'tag', false, 'pendingProducts'], [url.adminVendors(), 'Vendors', 'store', false, 'applications'], [url.adminCustomers(), 'Customers', 'users'], [url.adminCategories(), 'Categories', 'layers'], [url.adminPayouts(), 'Payouts', 'wallet'], [url.adminCoupons(), 'Coupons', 'percent'], [url.adminSettings(), 'Settings', 'settings'],
  ] },
};

function Sidebar({ role, user }) {
  const { url: cur } = usePage();
  const path = pathOf(cur);
  const menu = MENUS[role];
  const counts = {
    pendingVendor: orders.filter(o => o.status === 'pending' && o.items.some(i => i.vendorId === user.vendorId)).length,
    pendingAll: orders.filter(o => o.status === 'pending').length,
    pendingProducts: products.filter(p => p.status === 'pending').length,
    applications: vendorApplications.filter(a => a.status === 'review').length,
  };
  const vendor = role === 'vendor' ? vendorById(user.vendorId || 1) : null;
  return (
    <>
      <Logo to={role === 'customer' ? '/' : url.home()} />
      <span className={cx('badge role', role === 'admin' ? 'bad' : role === 'vendor' ? 'brand' : 'ok')}>{menu.label}{vendor ? ` · ${vendor.name}` : ''}</span>
      {menu.items.map(([href, label, icon, external, countKey]) => {
        const on = path === pathOf(href) || (href !== url.admin() && href !== url.vendorDash() && href !== url.account() && path.startsWith(pathOf(href)) && !path.endsWith('/create'));
        return <Link key={href} href={href} className={cx('item', on && 'on')}><Icon name={icon} size="sm" />{label}{countKey && counts[countKey] > 0 && <span className="badge sale">{counts[countKey]}</span>}</Link>;
      })}
      <div className="side-label">Shortcuts</div>
      {vendor && <Link href={url.vendor(vendor.slug)} className="item"><Icon name="external" size="sm" />View my storefront</Link>}
      <Link href="/" className="item"><Icon name="store" size="sm" />Back to marketplace</Link>
      <div className="foot">
        <button className="item btn ghost block sm" onClick={logout}><Icon name="logout" size="sm" />Sign out</button>
      </div>
    </>
  );
}

function Bell() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const h = e => ref.current && !ref.current.contains(e.target) && setOpen(false); document.addEventListener('pointerdown', h); return () => document.removeEventListener('pointerdown', h); }, []);
  return (
    <div className="rel" ref={ref}>
      <button className="icon-btn" onClick={() => setOpen(o => !o)} aria-label="Notifications"><Icon name="bell" /><span className="count">{notifications.filter(n => n.unread).length}</span></button>
      {open && <div className="menu-pop" style={{ minWidth: 300 }}>{notifications.map(n => <div key={n.id} style={{ padding: '10px 12px', borderRadius: 8, background: n.unread ? 'var(--brand-soft)' : undefined, marginBottom: 4 }}><div className="small">{n.text}</div><div className="muted small">{ago(n.time)}</div></div>)}</div>}
    </div>
  );
}

export default function DashboardLayout({ role = 'customer', title, sub, actions, children }) {
  const user = useRequireRole(role === 'customer' ? ['customer', 'vendor', 'admin'] : role);
  const theme = useStore(s => s.theme);
  const [nav, setNav] = useState(false);
  const { url: cur } = usePage();
  useEffect(() => { setNav(false); window.scrollTo({ top: 0 }); }, [cur.split('?')[0]]);
  if (!user) return <div className="ss" data-theme={theme}><div className="empty" style={{ minHeight: '60vh' }}><p className="muted">Redirecting to sign in…</p></div></div>;
  return (
    <div className="ss" data-theme={theme}>
      <Head title={`${title} · ${config.appName}`} />
      <div className="dash">
        <aside className="side"><Sidebar role={role} user={user} /></aside>
        <div className="dmain">
          <div className="topbar">
            <button className="icon-btn dash-burger" onClick={() => setNav(true)} aria-label="Open navigation"><Icon name="menu" /></button>
            <span className="grow" />
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme"><Icon name={theme === 'dark' ? 'sun' : 'moon'} /></button>
            {role !== 'customer' && <Bell />}
            <div className="row" style={{ gap: 10 }}><Avatar name={user.name} size={36} /><div className="hide-sm" style={{ lineHeight: 1.2 }}><b className="small">{user.name}</b><div className="muted small" style={{ textTransform: 'capitalize' }}>{user.role}</div></div></div>
          </div>
          <div className="dcontent">
            <div className="dhead"><div><h1>{title}</h1>{sub && <p>{sub}</p>}</div>{actions && <div className="row">{actions}</div>}</div>
            {children}
          </div>
        </div>
      </div>
      <Drawer open={nav} onClose={() => setNav(false)} title="Navigation" side="left"><div className="side" style={{ position: 'static', height: 'auto', border: 0, padding: 0 }}><Sidebar role={role} user={user} /></div></Drawer>
      <MiniCart />
      <Toasts />
    </div>
  );
}
