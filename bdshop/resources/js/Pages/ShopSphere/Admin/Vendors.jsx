import { Link } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, VendorLogo, Confirm, Tabs, Empty } from '@/Components/ShopSphere/ui';
import { vendors, products } from '@/ShopSphere/data/catalog';
import { vendorApplications } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { setVendorStatus, submit, toast } from '@/ShopSphere/lib/actions';
import { compact, date } from '@/ShopSphere/lib/format';

export default function AdminVendors() {
  useVersion();
  const [tab, setTab] = useState('vendors');
  const [suspend, setSuspend] = useState(null);
  const apps = vendorApplications.filter(a => a.status === 'review');
  const decide = (a, status) => submit(`/admin/vendor-applications/${a.id}`, { status }, () => { a.status = status; bump(); toast(status === 'approved' ? `${a.name} approved — welcome email sent` : `${a.name} rejected`); });
  return (
    <DashboardLayout role="admin" title="Vendors" sub={`${vendors.length} stores · ${apps.length} applications waiting`}>
      <Tabs tabs={[['vendors', 'Stores'], ['apps', `Applications (${apps.length})`]]} value={tab} onChange={setTab} />
      {tab === 'vendors' ? (
        <DataTable rows={vendors} searchKeys={['name', 'owner', 'email', 'city']} filters={[['active', 'Active'], ['suspended', 'Suspended']]}
          columns={[
            { key: 'name', label: 'Store', render: v => <div className="cell-prod"><VendorLogo vendor={v} /><div><Link href={url.vendor(v.slug)} style={{ fontWeight: 600 }}>{v.name}</Link>{v.verified && <Icon name="verified" size="sm" style={{ color: 'var(--brand)', marginLeft: 4 }} />}<div className="muted small">{v.owner} · {v.email}</div></div></div> },
            { key: 'city', label: 'Location' },
            { key: 'products', label: 'Products', num: true, sort: v => products.filter(p => p.vendorId === v.id).length, render: v => products.filter(p => p.vendorId === v.id).length },
            { key: 'sales', label: 'Orders', num: true, render: v => compact(v.sales) },
            { key: 'rating', label: 'Rating', num: true, render: v => `${v.rating} ★` },
            { key: 'commission', label: 'Fee', num: true, render: v => `${Math.round(v.commission * 100)}%` },
            { key: 'status', label: 'Status', render: v => <Status value={v.status} /> },
            { key: 'act', label: '', sort: false, csv: false, render: v => v.status === 'active' ? <button className="btn ghost sm" onClick={() => setSuspend(v)}>Suspend</button> : <button className="btn sm" onClick={() => setVendorStatus(v.id, 'active')}>Reactivate</button> },
          ]} />
      ) : apps.length ? (
        <div className="v-grid">{apps.map(a => (
          <div key={a.id} className="card stack" style={{ gap: 8 }}>
            <div className="row between"><b>{a.name}</b><Status value="review" /></div>
            <div className="small muted">{a.owner} · {a.email}</div>
            <div className="small"><Icon name="layers" size="sm" /> {a.category} · <Icon name="pin" size="sm" /> {a.city}</div>
            <div className="small muted">Submitted {date(a.submitted)} · {a.docs} documents</div>
            <div className="row" style={{ marginTop: 6 }}><button className="btn sm" onClick={() => decide(a, 'approved')}><Icon name="check" size="sm" />Approve</button><button className="btn ghost sm" onClick={() => decide(a, 'rejected')}>Reject</button></div>
          </div>
        ))}</div>
      ) : <div className="card"><Empty icon="store" title="No applications waiting" text="New seller applications from the Sell page appear here." /></div>}
      <Confirm open={!!suspend} onClose={() => setSuspend(null)} danger title={`Suspend ${suspend?.name}?`} body="Their products will be hidden and they won’t receive new orders until reactivated." confirmLabel="Suspend store" onConfirm={() => setVendorStatus(suspend.id, 'suspended')} />
    </DashboardLayout>
  );
}
