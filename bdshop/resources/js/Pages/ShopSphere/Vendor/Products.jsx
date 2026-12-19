import { Link } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, Confirm } from '@/Components/ShopSphere/ui';
import { products, categoryBySlug } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { saveProduct, deleteProduct, toast } from '@/ShopSphere/lib/actions';
import { money } from '@/ShopSphere/lib/format';

function StockCell({ p }) {
  const [v, setV] = useState(p.stock);
  const commit = () => { const n = Math.max(0, parseInt(v, 10) || 0); if (n !== p.stock) saveProduct({ id: p.id, stock: n }); setV(n); };
  return <input className="input" type="number" min="0" value={v} onChange={e => setV(e.target.value)} onBlur={commit} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()} aria-label={`Stock for ${p.name}`} style={{ width: 86, minHeight: 36, padding: '4px 10px', fontSize: 14, borderColor: p.stock <= 10 ? 'var(--bad)' : undefined }} />;
}

export default function VendorProducts({ products: given }) {
  useVersion();
  const user = useUser();
  const vid = user?.vendorId || 1;
  const rows = given || products.filter(p => p.vendorId === vid);
  const [del, setDel] = useState(null);
  const duplicate = p => { const { id, slug, sku, ...rest } = p; saveProduct({ ...rest, name: `${p.name} (copy)`, slug: `${p.slug}-copy-${Date.now() % 1000}`, status: 'draft', sold: 0 }); };
  return (
    <DashboardLayout role="vendor" title="Products" sub={`${rows.length} listings`} actions={<Link href={url.vendorProductNew()} className="btn"><Icon name="plus" size="sm" />Add product</Link>}>
      <DataTable rows={rows} searchKeys={['name', 'sku', 'sub']}
        filters={[['active', 'Active'], ['draft', 'Draft'], ['pending', 'In review']]}
        bulk={[['Set active', ids => { ids.forEach(id => saveProduct({ id, status: 'active' })); }], ['Set draft', ids => ids.forEach(id => saveProduct({ id, status: 'draft' }))], ['Delete', ids => { ids.forEach(deleteProduct); toast(`${ids.length} products deleted`); }, true]]}
        columns={[
          { key: 'name', label: 'Product', render: p => <div className="cell-prod"><span className="art"><ProductArt product={p} label={false} /></span><div><Link href={url.vendorProductEdit(p.id)} style={{ fontWeight: 600 }}>{p.name}</Link><div className="muted small">{p.sku}</div></div></div> },
          { key: 'category', label: 'Category', render: p => <span className="small">{categoryBySlug(p.category)?.name} › {p.sub}</span> },
          { key: 'price', label: 'Price', num: true, render: p => <>{money(p.price)}{p.compareAt && <div className="strike small">{money(p.compareAt)}</div>}</> },
          { key: 'stock', label: 'Stock', render: p => <StockCell key={p.id + ':' + p.stock} p={p} /> },
          { key: 'sold', label: 'Sold', num: true, render: p => p.sold.toLocaleString() },
          { key: 'status', label: 'Status', render: p => <Status value={p.status === 'pending' ? 'review' : p.status} /> },
          { key: 'act', label: '', sort: false, csv: false, render: p => <div className="row" style={{ gap: 2, flexWrap: 'nowrap' }}>
            <Link href={url.vendorProductEdit(p.id)} className="icon-btn" aria-label="Edit"><Icon name="edit" size="sm" /></Link>
            <Link href={url.product(p.slug)} className="icon-btn" aria-label="View in store"><Icon name="eye" size="sm" /></Link>
            <button className="icon-btn" onClick={() => duplicate(p)} aria-label="Duplicate"><Icon name="copy" size="sm" /></button>
            <button className="icon-btn" onClick={() => setDel(p)} aria-label="Delete" style={{ color: 'var(--bad)' }}><Icon name="trash" size="sm" /></button>
          </div> },
        ]} />
      <Confirm open={!!del} onClose={() => setDel(null)} danger title="Delete product?" body={del ? `“${del.name}” will be removed from your store and from shoppers’ carts.` : ''} confirmLabel="Delete" onConfirm={() => deleteProduct(del.id)} />
    </DashboardLayout>
  );
}
