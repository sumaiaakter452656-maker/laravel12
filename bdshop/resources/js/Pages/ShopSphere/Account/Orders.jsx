import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import DataTable from '@/Components/ShopSphere/DataTable';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { Status } from '@/Components/ShopSphere/ui';
import { productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { money, date } from '@/ShopSphere/lib/format';
import { myOrders } from '@/ShopSphere/lib/customer';

export default function Orders({ orders: given }) {
  useVersion();
  const user = useUser();
  const rows = given || myOrders(user);
  return (
    <DashboardLayout role="customer" title="My orders" sub="Track, return or buy again">
      <DataTable rows={rows} rowKey="number" searchKeys={['number', o => o.items.map(i => i.name).join(' ')]}
        filters={[['pending', 'Pending'], ['processing', 'Processing'], ['shipped', 'Shipped'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']]}
        empty="You haven’t placed any orders yet"
        columns={[
          { key: 'number', label: 'Order', render: o => <Link href={url.order(o.number)} className="link">{o.number}</Link> },
          { key: 'items', label: 'Items', sort: false, csv: o => o.items.map(i => i.name).join('; '), render: o => <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>{o.items.slice(0, 3).map(i => <span key={i.productId} style={{ width: 38, height: 38, borderRadius: 8, overflow: 'hidden', flex: 'none' }}><ProductArt product={productById(i.productId) || { ...i, images: [] }} label={false} /></span>)}{o.items.length > 3 && <span className="muted small">+{o.items.length - 3}</span>}</div> },
          { key: 'date', label: 'Date', render: o => date(o.date), csv: o => date(o.date) },
          { key: 'status', label: 'Status', render: o => <Status value={o.status} /> },
          { key: 'total', label: 'Total', num: true, render: o => money(o.total) },
          { key: 'go', label: '', sort: false, csv: false, render: o => <Link href={url.order(o.number)} className="btn ghost sm">Details</Link> },
        ]} />
    </DashboardLayout>
  );
}
