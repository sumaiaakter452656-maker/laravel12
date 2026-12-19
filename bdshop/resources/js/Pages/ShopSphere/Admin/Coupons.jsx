import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, Modal, Input, Field, Switch } from '@/Components/ShopSphere/ui';
import { coupons } from '@/ShopSphere/data/catalog';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { money, date } from '@/ShopSphere/lib/format';

export default function AdminCoupons() {
  useVersion();
  const [edit, setEdit] = useState(null);
  const describe = c => c.type === 'percent' ? `${c.value}% off` : c.type === 'fixed' ? `${money(c.value)} off` : 'Free shipping';
  const save = f => {
    const code = f.code.trim().toUpperCase();
    if (!/^[A-Z0-9]{3,20}$/.test(code)) return toast('Code must be 3–20 letters or numbers', { type: 'err' });
    if (f.type !== 'shipping' && !(Number(f.value) > 0)) return toast('Enter a discount value', { type: 'err' });
    if (!f.original && coupons.some(c => c.code === code)) return toast('That code already exists', { type: 'err' });
    submit('/admin/coupons', f, () => {
      const data = { code, type: f.type, value: Number(f.value) || 0, min: Number(f.min) || 0, active: f.active, expires: new Date(f.expires).toISOString(), description: `${f.type === 'percent' ? `${f.value}% off` : f.type === 'fixed' ? `${money(f.value)} off` : 'Free shipping'}${Number(f.min) ? ` orders over ${money(f.min)}` : ''}` };
      const ex = coupons.find(c => c.code === f.original);
      if (ex) Object.assign(ex, data); else coupons.unshift({ ...data, uses: 0 });
      bump(); setEdit(null); toast('Coupon saved');
    });
  };
  const blank = { code: '', type: 'percent', value: 10, min: 0, active: true, expires: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10) };
  return (
    <DashboardLayout role="admin" title="Coupons" sub="Marketplace-wide promo codes" actions={<button className="btn" onClick={() => setEdit(blank)}><Icon name="plus" size="sm" />New coupon</button>}>
      <DataTable rows={coupons} rowKey="code" searchKeys={['code', 'description']} filters={[[true, 'Active'], [false, 'Inactive']]} filterKey="active"
        columns={[
          { key: 'code', label: 'Code', render: c => <b style={{ fontFamily: 'monospace', fontSize: 14 }}>{c.code}</b> },
          { key: 'type', label: 'Discount', render: describe, csv: describe },
          { key: 'min', label: 'Min. spend', num: true, render: c => (c.min ? money(c.min) : '—') },
          { key: 'uses', label: 'Uses', num: true, render: c => c.uses.toLocaleString() },
          { key: 'expires', label: 'Expires', render: c => date(c.expires), csv: c => date(c.expires) },
          { key: 'active', label: 'Status', render: c => <Status value={c.active && new Date(c.expires) > new Date() ? 'active' : 'draft'} /> },
          { key: 'act', label: '', sort: false, csv: false, render: c => <button className="btn ghost sm" onClick={() => setEdit({ ...c, original: c.code, expires: c.expires.slice(0, 10) })}>Edit</button> },
        ]} />
      <Modal open={!!edit} onClose={() => setEdit(null)} size="sm" label="Coupon">{edit && <CouponForm initial={edit} onSave={save} onCancel={() => setEdit(null)} />}</Modal>
    </DashboardLayout>
  );
}

function CouponForm({ initial, onSave, onCancel }) {
  const [f, setF] = useState(initial);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  return (
    <form style={{ padding: 28 }} className="stack" onSubmit={e => { e.preventDefault(); onSave(f); }}>
      <h3>{initial.original ? `Edit ${initial.original}` : 'New coupon'}</h3>
      <Input label="Code" value={f.code} onChange={set('code')} disabled={!!initial.original} placeholder="SPRING15" />
      <div className="grid-2">
        <Field label="Type"><select className="input" value={f.type} onChange={set('type')}><option value="percent">Percentage</option><option value="fixed">Fixed amount</option><option value="shipping">Free shipping</option></select></Field>
        {f.type !== 'shipping' && <Input label={f.type === 'percent' ? 'Percent off' : 'Amount off ($)'} type="number" min="0" value={f.value} onChange={set('value')} />}
        <Input label="Minimum spend ($)" type="number" min="0" value={f.min} onChange={set('min')} />
        <Input label="Expires" type="date" value={f.expires} onChange={set('expires')} />
      </div>
      <Switch checked={f.active} onChange={v => setF({ ...f, active: v })} label="Active" />
      <div className="row" style={{ justifyContent: 'flex-end' }}><button type="button" className="btn ghost" onClick={onCancel}>Cancel</button><button className="btn">Save coupon</button></div>
    </form>
  );
}
