import { Link, router, usePage } from '@inertiajs/react';
import { useMemo, useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { Crumbs, Pagination, Empty, Drawer, Stars } from '@/Components/ShopSphere/ui';
import { categories, vendors, products as all, queryProducts, paginate, categoryBySlug, SORTS, vendorById } from '@/ShopSphere/data/catalog';
import { url, parseQuery, pathOf } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { money, cx } from '@/ShopSphere/lib/format';

// Handles /shop, /category/{category} and /search?q=
// Server mode props: products (Laravel paginator: data,total,current_page,last_page), filters, facets
export default function Shop(props) {
  useVersion();
  const { url: cur } = usePage();
  const path = pathOf(cur);
  const qs = { ...parseQuery(cur), ...(props.filters || {}) };
  const catSlug = props.category?.slug || props.category || (path.startsWith('/search') ? qs.category : undefined);
  const cat = catSlug ? categoryBySlug(catSlug) : null;
  const isSearch = path.startsWith('/search');
  const view = qs.view === 'list' ? 'list' : 'grid';
  const per = Number(qs.per) || 12;
  const [drawer, setDrawer] = useState(false);

  const filters = { ...qs, category: catSlug };
  const list = useMemo(() => queryProducts(filters), [cur, catSlug]); // eslint-disable-line
  const page = props.products?.data
    ? { data: props.products.data, total: props.products.total, current: props.products.current_page, last: props.products.last_page, from: props.products.from, to: props.products.to }
    : paginate(list, qs.page, per);

  const base = isSearch ? '/search' : cat && !isSearch ? `/category/${cat.slug}` : '/shop';
  const apply = (patch, opts = {}) => {
    const next = { ...qs, ...patch };
    if (!('page' in patch)) delete next.page;
    Object.keys(next).forEach(k => (next[k] === '' || next[k] == null) && delete next[k]);
    if (!isSearch) delete next.category;
    router.get(base, next, { preserveState: true, preserveScroll: opts.scroll !== true, replace: true });
    if (opts.scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const toggleIn = (key, val) => {
    const set = new Set((qs[key] || '').split(',').filter(Boolean));
    set.has(val) ? set.delete(val) : set.add(val);
    apply({ [key]: [...set].join(',') });
  };

  // Facet counts from the category/search scope (ignoring the facet's own filter).
  const scope = queryProducts({ category: catSlug, q: qs.q });
  const facetCount = (key, val) => scope.filter(p => (key === 'sub' ? p.sub === val : key === 'vendor' ? vendorById(p.vendorId).slug === val : p.category === val)).length;
  const subs = cat ? cat.subs : [];
  const vendorOpts = vendors.filter(v => scope.some(p => p.vendorId === v.id));
  const maxPrice = Math.max(...all.map(p => p.price));

  const chips = [];
  if (qs.q) chips.push([`“${qs.q}”`, () => router.get(cat ? url.category(cat.slug) : url.shop())]);
  (qs.sub || '').split(',').filter(Boolean).forEach(s => chips.push([s, () => toggleIn('sub', s)]));
  (qs.vendor || '').split(',').filter(Boolean).forEach(s => chips.push([vendors.find(v => v.slug === s)?.name || s, () => toggleIn('vendor', s)]));
  if (qs.min || qs.max) chips.push([`${money(qs.min || 0)} – ${qs.max ? money(qs.max) : 'any'}`, () => apply({ min: '', max: '' })]);
  if (qs.rating) chips.push([`${qs.rating}★ & up`, () => apply({ rating: '' })]);
  if (qs.deal) chips.push(['On sale', () => apply({ deal: '' })]);
  if (qs.stock) chips.push(['In stock', () => apply({ stock: '' })]);

  const title = isSearch ? (qs.q ? `Results for “${qs.q}”` : 'Search') : cat ? cat.name : qs.sort === 'newest' ? 'New arrivals' : 'Shop all products';
  const filterPanel = (
    <Filters {...{ qs, cat, subs, vendorOpts, facetCount, toggleIn, apply, maxPrice, isSearch }} />
  );

  return (
    <>
      <Title>{title}</Title>
      <div className="wrap">
        <Crumbs items={cat ? [{ label: 'Shop', href: url.shop() }, { label: cat.name }] : [{ label: isSearch ? 'Search' : 'Shop' }]} />
        {cat && !isSearch ? (
          <div className="cat-banner" style={{ background: cat.tint, color: cat.color }}>
            <div><h1 style={{ color: 'inherit' }}>{cat.name}</h1><p style={{ margin: 0, color: 'var(--ink-2)' }}>{scope.length} products from {vendorOpts.length} stores</p></div>
            {scope[0] && <ProductArt product={scope[0]} label={false} style={{ background: 'transparent' }} />}
          </div>
        ) : (
          <div style={{ marginBottom: 20 }}><h1 style={{ fontSize: 'clamp(26px,3vw,36px)' }}>{title}</h1>{isSearch && <p className="muted">{page.total} products match your search</p>}</div>
        )}
        <div className="shop">
          <aside className="filters-desk">{filterPanel}</aside>
          <div>
            <div className="toolbar">
              <button className="btn ghost sm filter-btn" onClick={() => setDrawer(true)}><Icon name="sliders" size="sm" />Filters{chips.length ? ` (${chips.length})` : ''}</button>
              <span className="small muted hide-sm">Showing {page.from}–{page.to} of {page.total} products</span>
              <div className="row" style={{ gap: 8 }}>
                <label className="sr" htmlFor="sort">Sort by</label>
                <select id="sort" value={qs.sort || 'featured'} onChange={e => apply({ sort: e.target.value })}>{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                <select aria-label="Products per page" className="hide-sm" value={per} onChange={e => apply({ per: e.target.value })}>{[12, 24, 48].map(n => <option key={n} value={n}>{n} per page</option>)}</select>
                <div className="seg" role="group" aria-label="Layout">
                  <button className={view === 'grid' ? 'on' : ''} onClick={() => apply({ view: '' })} aria-label="Grid view"><Icon name="grid" size="sm" /></button>
                  <button className={view === 'list' ? 'on' : ''} onClick={() => apply({ view: 'list' })} aria-label="List view"><Icon name="list" size="sm" /></button>
                </div>
              </div>
            </div>
            {chips.length > 0 && (
              <div className="active-filters">
                {chips.map(([l, fn]) => <button key={l} className="chip on" onClick={fn}>{l}<Icon name="x" size="sm" /></button>)}
                <button className="link small" onClick={() => router.get(isSearch ? url.search(qs.q) : base, qs.sort ? { sort: qs.sort } : {})}>Clear all</button>
              </div>
            )}
            {page.data.length ? (
              <div className={view === 'list' ? 'stack' : 'p-grid'} style={view === 'grid' ? { gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))' } : undefined}>
                {page.data.map(p => <ProductCard key={p.id} product={p} layout={view} />)}
              </div>
            ) : (
              <Empty icon="search" title="No products match" text={isSearch ? 'Check the spelling, try a more general term, or browse a category.' : 'Try removing a filter or widening the price range.'}
                action={<div className="row" style={{ justifyContent: 'center' }}>{categories.slice(0, 4).map(c => <Link key={c.slug} href={url.category(c.slug)} className="chip">{c.name}</Link>)}</div>} />
            )}
            <Pagination current={page.current} last={page.last} onPage={n => apply({ page: n }, { scroll: true })} />
          </div>
        </div>
      </div>
      <div style={{ height: 56 }} />
      <Drawer open={drawer} onClose={() => setDrawer(false)} title="Filters" side="left" footer={<button className="btn block" onClick={() => setDrawer(false)}>Show {page.total} products</button>}>{filterPanel}</Drawer>
    </>
  );
}
Shop.layout = page => <StoreLayout>{page}</StoreLayout>;

function Group({ title, children, open: o = true }) {
  const [open, setOpen] = useState(o);
  return (
    <div className="fgroup">
      <button onClick={() => setOpen(!open)} aria-expanded={open}>{title}<Icon name={open ? 'minus' : 'plus'} size="sm" /></button>
      {open && <div className="opts">{children}</div>}
    </div>
  );
}

function Filters({ qs, cat, subs, vendorOpts, facetCount, toggleIn, apply, maxPrice, isSearch }) {
  const [min, setMin] = useState(qs.min || '');
  const [max, setMax] = useState(qs.max || '');
  const sel = k => (qs[k] || '').split(',').filter(Boolean);
  return (
    <div className="filters">
      <Group title="Category">
        {cat && !isSearch && <Link href={url.shop()} className="small link" style={{ padding: '4px 0' }}>← All categories</Link>}
        {cat && !isSearch ? subs.map(s => (
          <label key={s} className="check"><span className="row" style={{ gap: 10 }}><input type="checkbox" checked={sel('sub').includes(s)} onChange={() => toggleIn('sub', s)} />{s}</span><em>{facetCount('sub', s)}</em></label>
        )) : categories.map(c => (
          <Link key={c.slug} href={isSearch ? url.search(qs.q, { category: c.slug }) : url.category(c.slug)} className={cx('check', qs.category === c.slug && 'on')} style={{ justifyContent: 'space-between', fontWeight: qs.category === c.slug ? 700 : 400 }}>{c.name}<em className="muted small" style={{ fontStyle: 'normal' }}>{facetCount('category', c.slug)}</em></Link>
        ))}
      </Group>
      <Group title="Price">
        <div className="row" style={{ gap: 6 }}>{[[0, 50], [50, 100], [100, 250], [250, '']].map(([a, b]) => <button key={a} className={cx('chip', String(qs.min || 0) === String(a) && String(qs.max || '') === String(b) && 'on')} onClick={() => { setMin(a || ''); setMax(b); apply({ min: a || '', max: b }); }}>{b ? `${money(a).replace('.00', '')}–${money(b).replace('.00', '')}` : `${money(a).replace('.00', '')}+`}</button>)}</div>
        <form className="range" onSubmit={e => { e.preventDefault(); apply({ min, max }); }}>
          <input className="input" type="number" min="0" placeholder="Min" value={min} onChange={e => setMin(e.target.value)} aria-label="Minimum price" />
          <span className="muted">–</span>
          <input className="input" type="number" min="0" placeholder={`Max ${Math.ceil(maxPrice)}`} value={max} onChange={e => setMax(e.target.value)} aria-label="Maximum price" />
          <button className="btn sm dark" style={{ gridColumn: '1 / -1' }}>Apply price</button>
        </form>
      </Group>
      <Group title="Store">
        {vendorOpts.map(v => <label key={v.slug} className="check"><span className="row" style={{ gap: 10 }}><input type="checkbox" checked={sel('vendor').includes(v.slug)} onChange={() => toggleIn('vendor', v.slug)} />{v.name}</span><em>{facetCount('vendor', v.slug)}</em></label>)}
      </Group>
      <Group title="Customer rating">
        {[4.5, 4, 3].map(r => <label key={r} className="check"><span className="row" style={{ gap: 10 }}><input type="radio" name="rating" checked={String(qs.rating) === String(r)} onChange={() => apply({ rating: r })} /><Stars value={r} /> & up</span></label>)}
        {qs.rating && <button className="link small" onClick={() => apply({ rating: '' })} style={{ textAlign: 'left' }}>Any rating</button>}
      </Group>
      <Group title="Availability">
        <label className="check"><span className="row" style={{ gap: 10 }}><input type="checkbox" checked={!!qs.deal} onChange={e => apply({ deal: e.target.checked ? '1' : '' })} />On sale</span></label>
        <label className="check"><span className="row" style={{ gap: 10 }}><input type="checkbox" checked={!!qs.stock} onChange={e => apply({ stock: e.target.checked ? '1' : '' })} />In stock only</span></label>
      </Group>
    </div>
  );
}
