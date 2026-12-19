import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { PageHead, Empty, Stars, Price } from '@/Components/ShopSphere/ui';
import { productById, vendorById, categoryBySlug } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore, setState } from '@/ShopSphere/lib/store';
import { addToCart, toggleCompare } from '@/ShopSphere/lib/actions';

export default function Compare() {
  const items = useStore(s => s.compare).map(productById).filter(Boolean);
  const specKeys = [...new Set(items.flatMap(p => Object.keys(p.specs || {})))];
  const best = k => { const vals = items.map(p => p[k]); return k === 'price' ? Math.min(...vals) : Math.max(...vals); };
  const rows = [
    ['Price', p => <span style={{ fontWeight: p.price === best('price') && items.length > 1 ? 800 : 400, color: p.price === best('price') && items.length > 1 ? 'var(--ok)' : undefined }}><Price price={p.price} compareAt={p.compareAt} /></span>],
    ['Rating', p => <Stars value={p.rating} count={p.reviewsCount} />],
    ['Seller', p => <Link href={url.vendor(vendorById(p.vendorId).slug)} className="link">{vendorById(p.vendorId).name}</Link>],
    ['Category', p => `${categoryBySlug(p.category).name} › ${p.sub}`],
    ['Availability', p => p.stock > 0 ? <span className="badge ok">In stock ({p.stock})</span> : <span className="badge bad">Out of stock</span>],
    ['Colours', p => p.colors.map(c => c[0]).join(', ') || '—'],
    ['Sizes', p => p.sizes.join(', ') || '—'],
    ...specKeys.map(k => [k, p => p.specs?.[k] || '—']),
  ];
  return (
    <>
      <Title>Compare products</Title>
      <PageHead title="Compare products" sub="Side-by-side, up to 4 products" crumbs={[{ label: 'Compare' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        {items.length ? <>
          <div className="row" style={{ marginBottom: 16 }}><button className="btn ghost sm" onClick={() => setState({ compare: [] })}>Clear all</button><span className="muted small">Best price highlighted in green</span></div>
          <div className="tbl-wrap">
            <table className="specs compare-tbl">
              <thead><tr><th style={{ background: 'var(--card)' }} />{items.map(p => <td key={p.id}>
                <div style={{ position: 'relative' }}>
                  <button className="tool" style={{ position: 'absolute', right: 6, top: 6 }} onClick={() => toggleCompare(p.id)} aria-label="Remove"><Icon name="x" size="sm" /></button>
                  <Link href={url.product(p.slug)} style={{ display: 'block', borderRadius: 12, overflow: 'hidden', aspectRatio: '1', maxWidth: 200 }}><ProductArt product={p} label={false} /></Link>
                </div>
                <Link href={url.product(p.slug)} style={{ fontWeight: 700, display: 'block', margin: '10px 0' }}>{p.name}</Link>
                {p.sizes.length ? <Link href={url.product(p.slug)} className="btn sm block">Choose size</Link> : <button className="btn sm block" disabled={!p.stock} onClick={() => addToCart(p)}>Add to cart</button>}
              </td>)}</tr></thead>
              <tbody>{rows.map(([label, fn]) => <tr key={label}><th>{label}</th>{items.map(p => <td key={p.id}>{fn(p)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </> : <Empty icon="compare" title="Nothing to compare yet" text="Use the compare button on any product card to add it here." action={<Link href={url.shop()} className="btn">Browse products</Link>} />}
      </div>
    </>
  );
}
Compare.layout = page => <StoreLayout>{page}</StoreLayout>;
