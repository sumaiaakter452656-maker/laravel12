import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, Drawer } from '@/Components/ShopSphere/ui';
import { Tracker, OrderItems, OrderTotals, OrderAddress } from '@/Components/ShopSphere/OrderView';
import { orders as all, ORDER_FLOW } from '@/ShopSphere/data/ops';
import { vendorById } from '@/ShopSphere/data/catalog';
import { useVersion } from '@/ShopSphere/lib/store';
import { updateOrderStatus } from '@/ShopSphere/lib/actions';
import { money, date } from '@/ShopSphere/lib/format';

export default function AdminOrders({ orders: given }) {
  useVersion();
  const rows = given || all;
  const [open, setOpen] = useState(null);
  const o = open && rows.find(x => x.number === open);
  return (
    <DashboardLayout role="admin" title="Orders" sub={`${rows.length} orders across all stores`}>
      <DataTable rows={rows} rowKey="number" searchKeys={['number', o => o.customer.name, o => o.customer.email]}
        filters={[['pending', 'Pending'], ['processing', 'Processing'], ['shipped', 'Shipped'], ['delivered', 'Delivered'], ['cancelled', 'Cancelled']]}
        bulk={[['Mark processing', ns => ns.forEach(n => updateOrderStatus(n, 'processing'))], ['Cancel & refund', ns => ns.forEach(n => updateOrderStatus(n, 'cancelled')), true]]}
        columns={[
          { key: 'number', label: 'Order', render: r => <button className="link" onClick={() => setOpen(r.number)}>{r.number}</button> },
          { key: 'date', label: 'Date', render: r => date(r.date), csv: r => date(r.date) },
          { key: 'customer', label: 'Customer', sort: r => r.customer.name, csv: r => r.customer.email, render: r => <><b className="small">{r.customer.name}</b><div className="muted small">{r.customer.email}</div></> },
          { key: 'stores', label: 'Stores', sort: false, csv: r => [...new Set(r.items.map(i => vendorById(i.vendorId).name))].join('; '), render: r => <span className="small">{[...new Set(r.items.map(i => vendorById(i.vendorId).name))].join(', ')}</span> },
          { key: 'payment', label: 'Payment', render: r => <Status value={r.payment} /> },
          { key: 'status', label: 'Status', render: r => <Status value={r.status} /> },
          { key: 'total', label: 'Total', num: true, render: r => money(r.total) },
        ]} />
      <Drawer open={!!o} onClose={() => setOpen(null)} title={o ? `Order ${o.number}` : ''}
        footer={o && <label className="field"><span>Update status</span><select className="input" value={o.status} onChange={e => updateOrderStatus(o.number, e.target.value)}>{[...ORDER_FLOW, 'cancelled'].map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}</select></label>}>
        {o && <div className="stack"><Tracker order={o} /><OrderItems order={o} /><OrderTotals order={o} /><OrderAddress order={o} /></div>}
      </Drawer>
    </DashboardLayout>
  );
}
