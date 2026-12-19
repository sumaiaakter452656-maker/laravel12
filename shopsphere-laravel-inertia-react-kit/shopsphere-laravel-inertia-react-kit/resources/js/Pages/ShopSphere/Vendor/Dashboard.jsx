import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { AreaChart, Donut } from '@/Components/ShopSphere/Charts';
import { StatCard, Status } from '@/Components/ShopSphere/ui';
import { products, vendorById } from '@/ShopSphere/data/catalog';
import { vendorOrders, monthlySeries } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { money, date, compact } from '@/ShopSphere/lib/format';

export default function VendorDashboard() {
  useVersion();
  const user = useUser();
  const vid = user?.vendorId || 1;
  const v = vendorById(vid);
  const mine = products.filter(p => p.vendorId === vid);
  const ords = vendorOrders(vid);
  const series = monthlySeries(o => o.items.some(i => i.vendorId === vid)).map(d => ({ ...d, value: Math.round(d.value * v.sales / 600000) }));
  const thisM = series[series.length - 1].value, lastM = series[series.length - 2].value;
  const pending = ords.filter(o => o.status === 'pending' || o.status === 'processing');
  const low = mine.filter(p => p.stock <= 20).sort((a, b) => a.stock - b.stock);
  const top = [...mine].sort((a, b) => b.sold * b.price - a.sold * a.price).slice(0, 5);
  const maxRev = top[0] ? top[0].sold * top[0].price : 1;
  const byStatus = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s, i) => ({ label: s[0].toUpperCase() + s.slice(1), value: ords.filter(o => o.status === s).length, color: ['#d98a00', '#0f7fbf', '#2457ff', '#12a150', '#e0262f'][i] }));
  return (
    <DashboardLayout role="vendor" title={`Welcome back, ${user?.name?.split(' ')[0]}`} sub={`${v.name} · here’s your store at a glance`}
      actions={<><Link href={url.vendor(v.slug)} className="btn ghost"><Icon name="external" size="sm" />View store</Link><Link href={url.vendorProductNew()} className="btn"><Icon name="plus" size="sm" />Add product</Link></>}>
      <div className="stats">
        <StatCard label="Revenue this month" value={money(thisM)} icon="wallet" delta={Math.round(((thisM - lastM) / lastM) * 100)} />
        <StatCard label="Orders to fulfil" value={pending.length} icon="box" tone="warn" />
        <StatCard label="Active products" value={mine.filter(p => p.status === 'active').length} icon="tag" tone="info" />
        <StatCard label="Store rating" value={`${v.rating} ★`} icon="star" tone="ok" />
      </div>
      <div className="dgrid">
        <div className="card"><div className="card-h"><h3>Sales — last 12 months</h3><span className="muted small">Total {money(series.reduce((s, d) => s + d.value, 0))}</span></div><AreaChart data={series} format={v => '$' + compact(v)} /></div>
        <div className="card"><h3>Orders by status</h3><Donut data={byStatus} center={ords.length} sub="orders" /></div>
      </div>
      <div className="dgrid">
        <div className="card">
          <div className="card-h"><h3>Orders needing action</h3><Link href={url.vendorOrders()} className="link small">All orders</Link></div>
          {pending.length ? <div className="tbl-wrap" style={{ border: 0 }}><table className="tbl stackable"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Status</th><th className="num">Amount</th></tr></thead><tbody>
            {pending.slice(0, 6).map(o => <tr key={o.number}><td data-l="Order"><Link href={url.vendorOrder(o.number)} className="link">{o.number}</Link></td><td data-l="Customer">{o.customer.name}</td><td data-l="Date">{date(o.date)}</td><td data-l="Status"><Status value={o.status} /></td><td data-l="Amount" className="num">{money(o.subtotal)}</td></tr>)}
          </tbody></table></div> : <p className="muted">You’re all caught up.</p>}
        </div>
        <div className="card">
          <div className="card-h"><h3>Low stock</h3><Link href={url.vendorProducts()} className="link small">Manage</Link></div>
          {low.length ? low.slice(0, 5).map(p => <div key={p.id} className="cell-prod" style={{ padding: '8px 0', minWidth: 0 }}><span className="art"><ProductArt product={p} label={false} /></span><div className="grow"><Link href={url.vendorProductEdit(p.id)} className="small" style={{ fontWeight: 600 }}>{p.name}</Link><div className="small" style={{ color: p.stock <= 10 ? 'var(--bad)' : 'var(--warn)' }}>{p.stock} left</div></div></div>) : <p className="muted small">All products are well stocked.</p>}
        </div>
      </div>
      <div className="card">
        <h3>Top products by revenue</h3>
        {top.map(p => <div key={p.id} className="hbar"><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span><span className="bar"><i style={{ width: `${(p.sold * p.price / maxRev) * 100}%` }} /></span><b className="num">{'$' + compact(p.sold * p.price)}</b></div>)}
      </div>
    </DashboardLayout>
  );
}
