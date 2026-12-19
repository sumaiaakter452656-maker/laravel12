import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, Avatar, Drawer } from '@/Components/ShopSphere/ui';
import { customers, orders } from '@/ShopSphere/data/ops';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { money, date } from '@/ShopSphere/lib/format';

export default function AdminCustomers({ customers: given }) {
  useVersion();
  const rows = given || customers;
  const [open, setOpen] = useState(null);
  const c = open && rows.find(x => x.id === open);
  const setStatus = (cust, status) => submit(`/admin/customers/${cust.id}`, { status }, () => { cust.status = status; bump(); toast(`${cust.name} ${status === 'blocked' ? 'blocked' : 'reactivated'}`); });
  return (
    <DashboardLayout role="admin" title="Customers" sub={`${rows.length} registered shoppers`}>
      <DataTable rows={rows} searchKeys={['name', 'email', 'phone', c => c.address.city]} filters={[['active', 'Active'], ['blocked', 'Blocked']]}
        bulk={[['Block', ids => ids.forEach(id => setStatus(rows.find(x => x.id === id), 'blocked')), true]]}
        columns={[
          { key: 'name', label: 'Customer', render: c => <button className="cell-prod" style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', textAlign: 'left' }} onClick={() => setOpen(c.id)}><Avatar name={c.name} size={36} /><div><b className="small">{c.name}</b><div className="muted small">{c.email}</div></div></button> },
          { key: 'city', label: 'Location', sort: c => c.address.city, csv: c => c.address.city, render: c => `${c.address.city}, ${c.address.state}` },
          { key: 'joined', label: 'Joined', render: c => date(c.joined), csv: c => date(c.joined) },
          { key: 'orders', label: 'Orders', num: true },
          { key: 'spent', label: 'Spent', num: true, render: c => money(c.spent) },
          { key: 'status', label: 'Status', render: c => <Status value={c.status} /> },
          { key: 'act', label: '', sort: false, csv: false, render: c => <button className="btn ghost sm" onClick={() => setStatus(c, c.status === 'blocked' ? 'active' : 'blocked')}>{c.status === 'blocked' ? 'Unblock' : 'Block'}</button> },
        ]} />
      <Drawer open={!!c} onClose={() => setOpen(null)} title="Customer">
        {c && <div className="stack">
          <div className="row"><Avatar name={c.name} size={56} /><div><h3 style={{ margin: 0 }}>{c.name}</h3><span className="muted small">Customer since {date(c.joined)}</span></div></div>
          <div className="card flat small">{c.email}<br />{c.phone}<br />{c.address.line1}, {c.address.city}, {c.address.state} {c.address.zip}</div>
          <div className="grid-2"><div className="stat"><span className="muted small">Orders</span><b>{c.orders}</b></div><div className="stat"><span className="muted small">Lifetime spend</span><b style={{ fontSize: 22 }}>{money(c.spent)}</b></div></div>
          <h4>Recent orders</h4>
          {orders.filter(o => o.customer.id === c.id).slice(0, 6).map(o => <div key={o.number} className="row between small" style={{ padding: '8px 0', borderBottom: '1px solid var(--line)' }}><span><b>{o.number}</b> · {date(o.date)}</span><span className="row" style={{ gap: 8 }}><Status value={o.status} />{money(o.total)}</span></div>)}
        </div>}
      </Drawer>
    </DashboardLayout>
  );
}
