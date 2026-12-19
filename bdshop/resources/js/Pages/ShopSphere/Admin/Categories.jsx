import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Modal, Input, Confirm } from '@/Components/ShopSphere/ui';
import { categories, products } from '@/ShopSphere/data/catalog';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { slugify } from '@/ShopSphere/lib/format';

const ICONS = ['cpu', 'shirt', 'shoe', 'sofa', 'sparkle', 'dumbbell', 'cup', 'book', 'gift', 'tag', 'home', 'zap'];

export default function AdminCategories() {
  useVersion();
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const count = slug => products.filter(p => p.category === slug).length;
  const save = f => {
    const subs = f.subsText.split(',').map(s => s.trim()).filter(Boolean);
    if (!f.name.trim()) return toast('Name is required', { type: 'err' });
    submit('/admin/categories', f, () => {
      if (f.slug && categories.some(c => c.slug === f.slug)) Object.assign(categories.find(c => c.slug === f.slug), { name: f.name, icon: f.icon, color: f.color, tint: f.tint, subs });
      else categories.push({ slug: slugify(f.name), name: f.name, icon: f.icon, color: f.color, tint: f.tint, subs: subs.length ? subs : ['General'] });
      bump(); setEdit(null); toast('Category saved');
    });
  };
  return (
    <DashboardLayout role="admin" title="Categories" sub="Shown in the menu, filters and homepage" actions={<button className="btn" onClick={() => setEdit({ name: '', icon: 'tag', color: '#2457ff', tint: '#e7edff', subsText: '' })}><Icon name="plus" size="sm" />New category</button>}>
      <div className="v-grid">{categories.map(c => (
        <div key={c.slug} className="card stack" style={{ gap: 10 }}>
          <div className="row"><span className="cat-dot" style={{ width: 44, height: 44, background: c.tint, color: c.color, borderRadius: 12 }}><Icon name={c.icon} /></span><div className="grow"><b>{c.name}</b><div className="muted small">/{c.slug} · {count(c.slug)} products</div></div></div>
          <div className="row" style={{ gap: 6 }}>{c.subs.map(s => <span key={s} className="badge">{s}</span>)}</div>
          <div className="row" style={{ gap: 14 }}><button className="link small" onClick={() => setEdit({ ...c, subsText: c.subs.join(', ') })}>Edit</button><button className="link small" style={{ color: 'var(--bad)' }} onClick={() => setDel(c)}>Delete</button></div>
        </div>
      ))}</div>
      <Modal open={!!edit} onClose={() => setEdit(null)} size="sm" label="Category">{edit && <CatForm initial={edit} onSave={save} onCancel={() => setEdit(null)} />}</Modal>
      <Confirm open={!!del} onClose={() => setDel(null)} danger title={`Delete ${del?.name}?`} body={del && count(del.slug) ? `${count(del.slug)} products use this category. Move them first in production; in the demo they will just lose their menu link.` : 'This category has no products.'} confirmLabel="Delete" onConfirm={() => { categories.splice(categories.indexOf(del), 1); bump(); toast('Category deleted'); }} />
    </DashboardLayout>
  );
}

function CatForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial);
  return (
    <form style={{ padding: 28 }} onSubmit={e => { e.preventDefault(); onSave(f); }} className="stack">
      <h3>{initial.slug ? 'Edit category' : 'New category'}</h3>
      <Input label="Name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <Input label="Subcategories" value={f.subsText} onChange={e => setF({ ...f, subsText: e.target.value })} hint="Comma-separated" />
      <div><span className="lbl">Icon</span><div className="row" style={{ gap: 6, marginTop: 6 }}>{ICONS.map(i => <button type="button" key={i} className={`icon-btn ${f.icon === i ? 'on' : ''}`} style={{ border: '1px solid var(--line)', borderRadius: 10, background: f.icon === i ? 'var(--brand-soft)' : undefined }} onClick={() => setF({ ...f, icon: i })} aria-label={i}><Icon name={i} size="sm" /></button>)}</div></div>
      <div className="grid-2"><label className="field"><span>Colour</span><input type="color" className="input" style={{ padding: 4 }} value={f.color} onChange={e => setF({ ...f, color: e.target.value })} /></label><label className="field"><span>Tint</span><input type="color" className="input" style={{ padding: 4 }} value={f.tint} onChange={e => setF({ ...f, tint: e.target.value })} /></label></div>
      <div className="row" style={{ justifyContent: 'flex-end' }}><button type="button" className="btn ghost" onClick={onCancel}>Cancel</button><button className="btn">Save</button></div>
    </form>
  );
}
