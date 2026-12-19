import { Link, router } from '@inertiajs/react';
import { useRef, useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { Input, Field, Empty } from '@/Components/ShopSphere/ui';
import { categories, productById, categoryBySlug } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useUser } from '@/ShopSphere/lib/auth';
import { saveProduct, toast } from '@/ShopSphere/lib/actions';
import { slugify, money, pct } from '@/ShopSphere/lib/format';

const ARTS = ['bag', 'headphones', 'earbuds', 'speaker', 'phone', 'laptop', 'watch', 'camera', 'keyboard', 'mouse', 'tshirt', 'jacket', 'sunglasses', 'cap', 'sneaker', 'boot', 'lamp', 'chair', 'plant', 'vase', 'pillow', 'lipstick', 'perfume', 'serum', 'palette', 'dumbbell', 'bottle', 'ball', 'helmet', 'mat', 'kettle', 'mug', 'pan', 'knife', 'book', 'notebook', 'pen', 'robot', 'blocks'];

// Downscale an uploaded image to a ≤800px JPEG data URL (demo storage).
// In server mode, send the File objects with Inertia's forceFormData instead.
const shrink = file => new Promise((res, rej) => {
  const fr = new FileReader();
  fr.onload = () => { const img = new Image(); img.onload = () => { const s = Math.min(1, 800 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', 0.82)); }; img.onerror = rej; img.src = fr.result; };
  fr.onerror = rej; fr.readAsDataURL(file);
});

export default function ProductForm({ id, product: given }) {
  const user = useUser();
  const existing = given || (id ? productById(id) : null);
  if (id && !existing) return <DashboardLayout role="vendor" title="Product not found"><Empty icon="tag" title="This product no longer exists" action={<Link href={url.vendorProducts()} className="btn">Back to products</Link>} /></DashboardLayout>;
  return <Form key={id || 'new'} existing={existing} vendorId={user?.vendorId || 1} />;
}

function Form({ existing, vendorId }) {
  const [f, setF] = useState(() => existing ? {
    ...existing, compareAt: existing.compareAt ?? '', colorsText: existing.colors.map(c => c[0]).join(', '), sizesText: existing.sizes.join(', '),
    specRows: Object.entries(existing.specs || {}),
  } : { name: '', category: categories[0].slug, sub: categories[0].subs[0], description: '', price: '', compareAt: '', stock: 10, sku: '', art: 'bag', color: '#2457ff', images: [], colorsText: '', sizesText: '', specRows: [['Material', '']], status: 'active', tags: [] });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);
  const set = k => e => setF(x => ({ ...x, [k]: e.target.value }));
  const cat = categoryBySlug(f.category);

  const onFiles = async files => {
    const list = [...files].filter(x => x.type.startsWith('image/')).slice(0, 6 - f.images.length);
    if (!list.length) return;
    try { const urls = await Promise.all(list.map(shrink)); setF(x => ({ ...x, images: [...x.images, ...urls] })); }
    catch { toast('Could not read that image', { type: 'err' }); }
  };

  const build = () => ({
    ...(existing ? { id: existing.id } : {}),
    vendorId, name: f.name.trim(), slug: existing?.slug || slugify(f.name), category: f.category, sub: f.sub, description: f.description.trim(),
    price: Number(f.price), compareAt: f.compareAt ? Number(f.compareAt) : null, stock: Number(f.stock) || 0, sku: f.sku, art: f.art, color: f.color, images: f.images,
    colors: f.colorsText.split(',').map(s => s.trim()).filter(Boolean).map((n, i) => [n, existing?.colors.find(c => c[0] === n)?.[1] || ['#151515', '#f4f4f4', '#2457ff', '#12a150', '#ff3d68', '#ff8a00'][i % 6]]),
    sizes: f.sizesText.split(',').map(s => s.trim()).filter(Boolean),
    specs: Object.fromEntries(f.specRows.filter(([k, v]) => k.trim() && v.trim())),
    status: f.status, tags: f.compareAt ? [...new Set([...(f.tags || []).filter(t => t !== 'deal'), 'deal'])] : (f.tags || []).filter(t => t !== 'deal'),
    rating: existing?.rating ?? 0, reviewsCount: existing?.reviewsCount ?? 0, sold: existing?.sold ?? 0,
  });
  const preview = { ...build(), id: existing?.id || 0, slug: existing?.slug || 'preview', price: Number(f.price) || 0, name: f.name || 'Product name', tags: [], dealEndsAt: null, createdAt: new Date().toISOString() };

  const save = (status) => {
    const er = {};
    if (f.name.trim().length < 3) er.name = 'Give your product a clear name (3+ characters)';
    if (!(Number(f.price) > 0)) er.price = 'Enter a price above zero';
    if (f.compareAt && Number(f.compareAt) <= Number(f.price)) er.compareAt = 'Compare-at price must be higher than the price';
    if (Number(f.stock) < 0) er.stock = 'Stock can’t be negative';
    if (f.description.trim().length < 20) er.description = 'Describe the product in at least 20 characters';
    setErrors(er);
    if (Object.keys(er).length) { toast('Please fix the highlighted fields', { type: 'err' }); return; }
    setBusy(true);
    saveProduct({ ...build(), status: status || f.status });
    setTimeout(() => router.visit(url.vendorProducts()), 200);
  };

  return (
    <DashboardLayout role="vendor" title={existing ? 'Edit product' : 'Add a product'} sub={<Link href={url.vendorProducts()} className="link small">← Products</Link>}
      actions={<><button className="btn ghost" onClick={() => save('draft')} disabled={busy}>Save as draft</button><button className="btn" onClick={() => save('active')} disabled={busy}><Icon name="check" size="sm" />{existing ? 'Save & publish' : 'Publish product'}</button></>}>
      <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1fr) 320px' }}>
        <div className="stack" style={{ gap: 20 }}>
          <div className="card stack">
            <h3>Basic information</h3>
            <Input label="Product name" value={f.name} onChange={set('name')} error={errors.name} placeholder="e.g. Organic Heavyweight Tee" />
            <div className="grid-2">
              <Field label="Category"><select className="input" value={f.category} onChange={e => { const c = categoryBySlug(e.target.value); setF(x => ({ ...x, category: c.slug, sub: c.subs[0] })); }}>{categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></Field>
              <Field label="Subcategory"><select className="input" value={f.sub} onChange={set('sub')}>{cat.subs.map(s => <option key={s}>{s}</option>)}</select></Field>
            </div>
            <Field label="Description" error={errors.description} hint={`${f.description.length} characters`}><textarea className={`input ${errors.description ? 'err' : ''}`} rows={5} value={f.description} onChange={set('description')} /></Field>
          </div>

          <div className="card stack">
            <h3>Images</h3>
            <div className="upload" role="button" tabIndex={0} onClick={() => fileRef.current?.click()} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && fileRef.current?.click()}
              onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); onFiles(e.dataTransfer.files); }}>
              <Icon name="upload" size="lg" /><b>Drop images here or click to upload</b><span className="small">JPG or PNG, up to 6 images. The first one is the cover.</span>
              <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={e => { onFiles(e.target.files); e.target.value = ''; }} />
            </div>
            {f.images.length > 0 && <div className="thumbs-row">{f.images.map((src, i) => <div key={i}><img src={src} alt={`Product image ${i + 1}`} /><button type="button" onClick={() => setF(x => ({ ...x, images: x.images.filter((_, k) => k !== i) }))} aria-label="Remove image"><Icon name="x" size="sm" /></button></div>)}</div>}
            {!f.images.length && <div className="grid-2">
              <Field label="Placeholder illustration" hint="Used until you upload photos"><select className="input" value={f.art} onChange={set('art')}>{ARTS.map(a => <option key={a}>{a}</option>)}</select></Field>
              <Field label="Illustration colour"><input type="color" className="input" style={{ padding: 4 }} value={f.color} onChange={set('color')} /></Field>
            </div>}
          </div>

          <div className="card stack">
            <h3>Pricing & inventory</h3>
            <div className="grid-3">
              <Input label="Price" type="number" min="0" step="0.01" value={f.price} onChange={set('price')} error={errors.price} />
              <Input label="Compare-at price" type="number" min="0" step="0.01" value={f.compareAt} onChange={set('compareAt')} error={errors.compareAt} hint={f.compareAt && Number(f.compareAt) > Number(f.price) ? `${pct(Number(f.price), Number(f.compareAt))}% off — shows as a deal` : 'Optional, for sales'} />
              <Input label="Stock quantity" type="number" min="0" value={f.stock} onChange={set('stock')} error={errors.stock} />
            </div>
            <div className="grid-2">
              <Input label="SKU" value={f.sku} onChange={set('sku')} placeholder="Auto-generated if empty" />
              <div className="field"><span className="lbl">You earn per sale</span><div className="input" style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-soft)' }}>{money((Number(f.price) || 0) * 0.9)} <span className="muted small" style={{ marginLeft: 8 }}>after 10% commission</span></div></div>
            </div>
          </div>

          <div className="card stack">
            <h3>Variants</h3>
            <Input label="Colours" value={f.colorsText} onChange={set('colorsText')} placeholder="Black, White, Navy" hint="Comma-separated" />
            <Input label="Sizes" value={f.sizesText} onChange={set('sizesText')} placeholder="S, M, L, XL" hint="Comma-separated. Shoppers must pick one before adding to cart." />
          </div>

          <div className="card stack">
            <div className="card-h" style={{ margin: 0 }}><h3>Specifications</h3><button type="button" className="btn ghost sm" onClick={() => setF(x => ({ ...x, specRows: [...x.specRows, ['', '']] }))}><Icon name="plus" size="sm" />Add row</button></div>
            {f.specRows.map(([k, v], i) => (
              <div key={i} className="row" style={{ flexWrap: 'nowrap' }}>
                <input className="input" placeholder="Name" value={k} aria-label="Specification name" onChange={e => setF(x => ({ ...x, specRows: x.specRows.map((r, j) => j === i ? [e.target.value, r[1]] : r) }))} />
                <input className="input" placeholder="Value" value={v} aria-label="Specification value" onChange={e => setF(x => ({ ...x, specRows: x.specRows.map((r, j) => j === i ? [r[0], e.target.value] : r) }))} />
                <button type="button" className="icon-btn" onClick={() => setF(x => ({ ...x, specRows: x.specRows.filter((_, j) => j !== i) }))} aria-label="Remove row"><Icon name="trash" size="sm" /></button>
              </div>
            ))}
          </div>
        </div>
        <div className="stack sticky" style={{ alignSelf: 'start' }}>
          <div className="card"><h4>Status</h4><select className="input" value={f.status} onChange={set('status')} aria-label="Status"><option value="active">Active — visible in store</option><option value="draft">Draft — hidden</option></select></div>
          <div><h4>Live preview</h4><div style={{ pointerEvents: 'none' }}><ProductCard product={preview} /></div></div>
        </div>
      </div>
    </DashboardLayout>
  );
}
