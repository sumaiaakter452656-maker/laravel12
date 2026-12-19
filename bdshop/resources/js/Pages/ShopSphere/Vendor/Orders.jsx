import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status } from '@/Components/ShopSphere/ui';
import { vendorOrders } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { updateOrderStatus } from '@/ShopSphere/lib/actions';
import { money, date } from '@/ShopSphere/lib/format';

export const NEXT = { pending: ['processing', 'Accept'], processing: ['shipped', 'Mark shipped'], shipped: ['delivered', 'Mark delivered'] };

export default function VendorOrders({ orders: given }) {
  useVersion();
  const user = useUser();
  const rows = given || vendorOrders(user?.vendorId || 1);
  return (
    <DashboardLayout role="vendor" title="Orders" sub="Orders containing your products">
      <DataTable rows={rows} rowKey="number" searchKeys={['number', o => o.customer.name, o => o.items.map(i => i.name).join(' ')]}
        filters={[['pending', 'New'], ['processing', 'Processing'], ['shipped', 'Shipped'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']]}
        bulk={[['Accept selected', ns => ns.forEach(n => rows.find(o => o.number === n)?.status === 'pending' && updateOrderStatus(n, 'processing'))], ['Mark shipped', ns => ns.forEach(n => rows.find(o => o.number === n)?.status === 'processing' && updateOrderStatus(n, 'shipped'))]]}
        columns={[
          { key: 'number', label: 'Order', render: o => <Link href={url.vendorOrder(o.number)} className="link">{o.number}</Link> },
          { key: 'date', label: 'Date', render: o => date(o.date), csv: o => date(o.date) },
          { key: 'customer', label: 'Customer', sort: o => o.customer.name, csv: o => o.customer.name, render: o => <><b className="small">{o.customer.name}</b><div className="muted small">{o.address.city}</div></> },
          { key: 'items', label: 'Items', sort: o => o.items.length, csv: o => o.items.map(i => `${i.qty}× ${i.name}`).join('; '), render: o => <span className="small">{o.items.map(i => `${i.qty}× ${i.name}`).join(', ')}</span> },
          { key: 'subtotal', label: 'Amount', num: true, render: o => money(o.subtotal) },
          { key: 'status', label: 'Status', render: o => <Status value={o.status} /> },
          { key: 'act', label: '', sort: false, csv: false, render: o => NEXT[o.status] ? <button className="btn sm" onClick={() => updateOrderStatus(o.number, NEXT[o.status][0])}>{NEXT[o.status][1]}</button> : <Link href={url.vendorOrder(o.number)} className="btn ghost sm">View</Link> },
        ]} />
    </DashboardLayout>
  );
}
