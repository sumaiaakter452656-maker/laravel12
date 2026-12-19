import { Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status } from '@/Components/ShopSphere/ui';
import { products, vendorById, categoryBySlug, vendors } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { setProductStatus } from '@/ShopSphere/lib/actions';
import { money } from '@/ShopSphere/lib/format';
import { useState } from 'react';

export default function AdminProducts({ products: given }) {
  useVersion();
  const [vendor, setVendor] = useState('');
  const rows = (given || products).filter(p => !vendor || p.vendorId === Number(vendor));
  return (
    <DashboardLayout role="admin" title="Products" sub="Moderate listings from every store">
      <DataTable rows={rows} searchKeys={['name', 'sku', p => vendorById(p.vendorId).name]}
        filters={[['pending', 'Awaiting approval'], ['active', 'Active'], ['draft', 'Draft'], ['rejected', 'Rejected']]}
        toolbar={<select className="input" value={vendor} onChange={e => setVendor(e.target.value)} aria-label="Filter by vendor"><option value="">All vendors</option>{vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}</select>}
        bulk={[['Approve', ids => ids.forEach(id => setProductStatus(id, 'active'))], ['Reject', ids => ids.forEach(id => setProductStatus(id, 'rejected')), true]]}
        columns={[
          { key: 'name', label: 'Product', render: p => <div className="cell-prod"><span className="art"><ProductArt product={p} label={false} /></span><div><Link href={url.product(p.slug)} style={{ fontWeight: 600 }}>{p.name}</Link><div className="muted small">{p.sku}</div></div></div> },
          { key: 'vendor', label: 'Vendor', sort: p => vendorById(p.vendorId).name, csv: p => vendorById(p.vendorId).name, render: p => <span className="small">{vendorById(p.vendorId).name}</span> },
          { key: 'category', label: 'Category', render: p => <span className="small">{categoryBySlug(p.category)?.name}</span> },
          { key: 'price', label: 'Price', num: true, render: p => money(p.price) },
          { key: 'stock', label: 'Stock', num: true },
          { key: 'status', label: 'Status', render: p => <Status value={p.status === 'pending' ? 'review' : p.status} /> },
          { key: 'act', label: '', sort: false, csv: false, render: p => p.status === 'pending' || p.status === 'rejected'
            ? <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}><button className="btn sm" onClick={() => setProductStatus(p.id, 'active')}><Icon name="check" size="sm" />Approve</button>{p.status === 'pending' && <button className="btn ghost sm" onClick={() => setProductStatus(p.id, 'rejected')}>Reject</button>}</div>
            : <button className="btn ghost sm" onClick={() => setProductStatus(p.id, p.status === 'active' ? 'draft' : 'active')}>{p.status === 'active' ? 'Unpublish' : 'Publish'}</button> },
        ]} />
    </DashboardLayout>
  );
}
