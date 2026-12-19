import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { StatCard, Status, Empty } from '@/Components/ShopSphere/ui';
import { queryProducts, productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore, useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { money, date } from '@/ShopSphere/lib/format';
import { myOrders } from '@/ShopSphere/lib/customer';

export default function AccountDashboard({ orders: given }) {
  useVersion();
  const user = useUser();
  const wish = useStore(s => s.wishlist.length);
  const addresses = useStore(s => s.addresses);
  const recent = useStore(s => s.recent);
  const list = given || myOrders(user);
  const transit = list.filter(o => ['processing', 'shipped'].includes(o.status)).length;
  const spent = list.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const recs = (recent.length ? queryProducts({ category: productById(recent[0])?.category }) : queryProducts({ sort: 'popular' })).filter(p => !recent.includes(p.id)).slice(0, 4);
  return (
    <DashboardLayout role="customer" title={`Hi, ${user?.name?.split(' ')[0] || 'there'}`} sub="Here’s what’s happening with your orders." actions={<Link href={url.shop()} className="btn"><Icon name="bag" size="sm" />Continue shopping</Link>}>
      <div className="stats">
        <StatCard label="Total orders" value={list.length} icon="box" />
        <StatCard label="On the way" value={transit} icon="truck" tone="info" />
        <StatCard label="Wishlist" value={wish} icon="heart" tone="accent" />
        <StatCard label="Total spent" value={money(spent)} icon="wallet" tone="ok" />
      </div>
      <div className="dgrid">
        <div className="card">
          <div className="card-h"><h3>Recent orders</h3><Link href={url.orders()} className="link small">View all</Link></div>
          {list.length ? <div className="tbl-wrap" style={{ border: 0 }}><table className="tbl stackable"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Status</th><th className="num">Total</th></tr></thead><tbody>
            {list.slice(0, 5).map(o => <tr key={o.number}><td data-l="Order"><Link href={url.order(o.number)} className="link">{o.number}</Link></td><td data-l="Date">{date(o.date)}</td><td data-l="Items">{o.items.reduce((s, i) => s + i.qty, 0)}</td><td data-l="Status"><Status value={o.status} /></td><td data-l="Total" className="num">{money(o.total)}</td></tr>)}
          </tbody></table></div> : <Empty icon="box" title="No orders yet" action={<Link href={url.shop()} className="btn">Start shopping</Link>} />}
        </div>
        <div className="stack">
          <div className="card">
            <div className="card-h"><h3>Default address</h3><Link href={url.addresses()} className="link small">Manage</Link></div>
            {addresses.length ? (() => { const a = addresses.find(x => x.default) || addresses[0]; return <p className="small" style={{ margin: 0 }}><b>{a.name}</b><br />{a.line1}<br />{a.city}, {a.state} {a.zip}<br />{a.country}</p>; })() : <p className="muted small" style={{ margin: 0 }}>No saved address yet. Addresses you use at checkout can be saved here.</p>}
          </div>
          <div className="card flat"><h4>Need help with an order?</h4><p className="small muted">Track parcels, start a return or message a seller from the order page.</p><Link href={url.contact()} className="link small">Contact support →</Link></div>
        </div>
      </div>
      <div>
        <h3>Recommended for you</h3>
        <div className="p-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>{recs.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </div>
    </DashboardLayout>
  );
}
