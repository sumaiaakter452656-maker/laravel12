import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Modal, Empty, Input, Confirm } from '@/Components/ShopSphere/ui';
import { useStore } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { saveAddress, deleteAddress } from '@/ShopSphere/lib/actions';

export default function Addresses() {
  const list = useStore(s => s.addresses);
  const user = useUser();
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const blank = { label: 'Home', name: user?.name || '', phone: '', line1: '', city: '', state: '', zip: '', country: 'United States', default: !list.length };
  return (
    <DashboardLayout role="customer" title="Addresses" sub="Saved addresses for faster checkout" actions={<button className="btn" onClick={() => setEdit(blank)}><Icon name="plus" size="sm" />Add address</button>}>
      {list.length ? <div className="v-grid">{list.map(a => (
        <div key={a.id} className="card">
          <div className="row between"><b className="row" style={{ gap: 8 }}><Icon name="pin" size="sm" />{a.label}</b>{a.default && <span className="badge brand">Default</span>}</div>
          <p className="small" style={{ margin: '12px 0' }}>{a.name}<br />{a.line1}<br />{a.city}, {a.state} {a.zip}<br />{a.country}<br /><span className="muted">{a.phone}</span></p>
          <div className="row" style={{ gap: 14 }}>
            <button className="link small" onClick={() => setEdit(a)}>Edit</button>
            {!a.default && <button className="link small" onClick={() => saveAddress({ ...a, default: true })}>Set as default</button>}
            <button className="link small" style={{ color: 'var(--bad)' }} onClick={() => setDel(a)}>Delete</button>
          </div>
        </div>
      ))}</div> : <div className="card"><Empty icon="pin" title="No saved addresses" text="Add one now, or tick “save this address” at checkout." action={<button className="btn" onClick={() => setEdit(blank)}>Add address</button>} /></div>}
      <Modal open={!!edit} onClose={() => setEdit(null)} label="Address">{edit && <AddressForm initial={edit} onDone={() => setEdit(null)} />}</Modal>
      <Confirm open={!!del} onClose={() => setDel(null)} danger title="Delete address?" body={del ? `${del.line1}, ${del.city}` : ''} confirmLabel="Delete" onConfirm={() => deleteAddress(del.id)} />
    </DashboardLayout>
  );
}

function AddressForm({ initial, onDone }) {
  const [f, setF] = useState(initial);
  const [errors, setErrors] = useState({});
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const save = e => {
    e.preventDefault();
    const er = {};
    ['name', 'line1', 'city', 'zip'].forEach(k => !String(f[k]).trim() && (er[k] = 'Required'));
    setErrors(er);
    if (Object.keys(er).length) return;
    saveAddress(f); onDone();
  };
  return (
    <form style={{ padding: 28 }} onSubmit={save} noValidate>
      <h3>{initial.id ? 'Edit address' : 'New address'}</h3>
      <div className="grid-2" style={{ marginTop: 16 }}>
        <label className="field"><span>Label</span><select className="input" value={f.label} onChange={set('label')}>{['Home', 'Work', 'Other'].map(l => <option key={l}>{l}</option>)}</select></label>
        <Input label="Full name" value={f.name} onChange={set('name')} error={errors.name} />
        <Input label="Phone" value={f.phone} onChange={set('phone')} />
        <Input label="Street address" value={f.line1} onChange={set('line1')} error={errors.line1} />
        <Input label="City" value={f.city} onChange={set('city')} error={errors.city} />
        <Input label="State / region" value={f.state} onChange={set('state')} />
        <Input label="Postal code" value={f.zip} onChange={set('zip')} error={errors.zip} />
        <Input label="Country" value={f.country} onChange={set('country')} />
      </div>
      <label className="check" style={{ marginTop: 14 }}><input type="checkbox" checked={!!f.default} onChange={set('default')} />Use as default address</label>
      <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}><button type="button" className="btn ghost" onClick={onDone}>Cancel</button><button className="btn">Save address</button></div>
    </form>
  );
}
