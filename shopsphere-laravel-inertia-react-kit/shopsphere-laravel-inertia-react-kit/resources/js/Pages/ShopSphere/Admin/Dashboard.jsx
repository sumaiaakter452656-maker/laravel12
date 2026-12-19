import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { AreaChart, Donut } from '@/Components/ShopSphere/Charts';
import { StatCard, Status, VendorLogo } from '@/Components/ShopSphere/ui';
import { products, vendors, categories } from '@/ShopSphere/data/catalog';
import { orders, customers, monthlySeries, vendorApplications } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { money, date, compact } from '@/ShopSphere/lib/format';

export default function AdminDashboard() {
  useVersion();
  const series = monthlySeries();
  const prev = series.map((d, i) => ({ ...d, value: Math.round(d.value * (0.78 + (i % 3) * 0.04)) }));
  const thisM = series.at(-1).value, lastM = series.at(-2).value;
  const gmv = series.reduce((s, d) => s + d.value, 0);
  const catShare = categories.map(c => ({ label: c.name, value: products.filter(p => p.category === c.slug).reduce((s, p) => s + p.sold * p.price, 0), color: c.color })).sort((a, b) => b.value - a.value);
  const topV = [...vendors].sort((a, b) => b.sales - a.sales).slice(0, 5);
  const pendingProducts = products.filter(p => p.status === 'pending');
  return (
    <DashboardLayout role="admin" title="Marketplace overview" sub={`Updated ${date(new Date(), { month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })}`}
      actions={<Link href={url.adminOrders()} className="btn"><Icon name="box" size="sm" />Manage orders</Link>}>
      <div className="stats">
        <StatCard label="GMV this month" value={'$' + compact(thisM)} icon="trend" delta={Math.round(((thisM - lastM) / lastM) * 100)} />
        <StatCard label="Commission earned" value={'$' + compact(thisM * 0.11)} icon="percent" tone="ok" delta={Math.round(((thisM - lastM) / lastM) * 100)} />
        <StatCard label="Orders (30 days)" value={orders.filter(o => Date.now() - new Date(o.date) < 30 * 864e5).length} icon="box" tone="info" />
        <StatCard label="Customers" value={customers.length} icon="users" tone="warn" />
      </div>
      <div className="dgrid">
        <div className="card">
          <div className="card-h"><h3>Gross merchandise value</h3><div className="legend"><span><i style={{ background: 'var(--brand)' }} />This year · {'$' + compact(gmv)}</span><span><i style={{ background: 'var(--ink-3)' }} />Last year</span></div></div>
          <AreaChart data={series} compare={prev} format={v => '$' + compact(v)} />
        </div>
        <div className="card"><h3>Sales by category</h3><Donut data={catShare.slice(0, 6)} center={'$' + compact(catShare.reduce((s, c) => s + c.value, 0))} sub="all-time" /></div>
      </div>
      <div className="dgrid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <div className="card">
          <div className="card-h"><h3>Needs your attention</h3></div>
          <div className="stack" style={{ gap: 10 }}>
            <Link href={url.adminVendors()} className="row between card flat" style={{ padding: 14 }}><span className="row"><Icon name="store" />Seller applications to review</span><span className="badge warn">{vendorApplications.filter(a => a.status === 'review').length}</span></Link>
            <Link href={url.adminProducts()} className="row between card flat" style={{ padding: 14 }}><span className="row"><Icon name="tag" />Products awaiting approval</span><span className="badge warn">{pendingProducts.length}</span></Link>
            <Link href={url.adminOrders()} className="row between card flat" style={{ padding: 14 }}><span className="row"><Icon name="box" />Orders pending fulfilment</span><span className="badge info">{orders.filter(o => o.status === 'pending').length}</span></Link>
            <Link href={url.adminPayouts()} className="row between card flat" style={{ padding: 14 }}><span className="row"><Icon name="wallet" />Payouts to approve</span><span className="badge info">{vendors.length}</span></Link>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><h3>Top sellers</h3><Link href={url.adminVendors()} className="link small">All vendors</Link></div>
          {topV.map(v => <div key={v.id} className="row" style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}><VendorLogo vendor={v} /><div className="grow"><b className="small">{v.name}</b><div className="muted small">{v.products} products · {v.rating} ★</div></div><b>{'$' + compact(v.sales * 92)}</b></div>)}
        </div>
      </div>
      <div className="card">
        <div className="card-h"><h3>Latest orders</h3><Link href={url.adminOrders()} className="link small">View all</Link></div>
        <div className="tbl-wrap" style={{ border: 0 }}><table className="tbl stackable"><thead><tr><th>Order</th><th>Customer</th><th>Stores</th><th>Date</th><th>Status</th><th className="num">Total</th></tr></thead><tbody>
          {orders.slice(0, 8).map(o => <tr key={o.number}><td data-l="Order"><b>{o.number}</b></td><td data-l="Customer">{o.customer.name}</td><td data-l="Stores">{new Set(o.items.map(i => i.vendorId)).size}</td><td data-l="Date">{date(o.date)}</td><td data-l="Status"><Status value={o.status} /></td><td data-l="Total" className="num">{money(o.total)}</td></tr>)}
        </tbody></table></div>
      </div>
    </DashboardLayout>
  );
}
