import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import { Input, Field, Switch, VendorLogo, Tabs } from '@/Components/ShopSphere/ui';
import { vendorById } from '@/ShopSphere/data/catalog';
import { useUser } from '@/ShopSphere/lib/auth';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { bump } from '@/ShopSphere/lib/store';

export default function VendorSettings() {
  const user = useUser();
  const v = vendorById(user?.vendorId || 1);
  const [tab, setTab] = useState('profile');
  const [f, setF] = useState({ name: v.name, tagline: v.tagline, email: v.email, city: v.city, color: v.color, cover0: v.cover[0], cover1: v.cover[1], shipsIn: v.shipsIn, freeOver: 75, handling: 2, vacation: false, returns: '30-day returns accepted on unused items in original packaging.', payout: 'bank', holder: v.owner, bankLast4: '4821', paypal: v.email });
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const save = e => {
    e?.preventDefault();
    if (!f.name.trim()) return toast('Store name is required', { type: 'err' });
    submit('/vendor/settings', f, () => { Object.assign(v, { name: f.name, tagline: f.tagline, email: f.email, city: f.city, color: f.color, cover: [f.cover0, f.cover1], shipsIn: f.shipsIn }); bump(); toast('Store settings saved'); });
  };
  return (
    <DashboardLayout role="vendor" title="Store settings" actions={<button className="btn" onClick={save}>Save changes</button>}>
      <Tabs tabs={[['profile', 'Store profile'], ['shipping', 'Shipping'], ['payouts', 'Payout method'], ['policies', 'Policies']]} value={tab} onChange={setTab} />
      <form onSubmit={save}>
        {tab === 'profile' && <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1fr) 340px' }}>
          <div className="card stack">
            <Input label="Store name" value={f.name} onChange={set('name')} />
            <Input label="Tagline" value={f.tagline} onChange={set('tagline')} />
            <div className="grid-2"><Input label="Contact email" type="email" value={f.email} onChange={set('email')} /><Input label="Ships from" value={f.city} onChange={set('city')} /></div>
            <div className="grid-3">
              <Field label="Logo colour"><input type="color" className="input" style={{ padding: 4 }} value={f.color} onChange={set('color')} /></Field>
              <Field label="Cover start"><input type="color" className="input" style={{ padding: 4 }} value={f.cover0} onChange={set('cover0')} /></Field>
              <Field label="Cover end"><input type="color" className="input" style={{ padding: 4 }} value={f.cover1} onChange={set('cover1')} /></Field>
            </div>
          </div>
          <div className="vcard" style={{ alignSelf: 'start' }}>
            <div className="cov" style={{ background: `linear-gradient(120deg, ${f.cover0}, ${f.cover1})` }} />
            <div className="in"><VendorLogo vendor={{ name: f.name || '?', color: f.color }} /><h3 style={{ margin: 0 }}>{f.name}</h3><p className="muted small" style={{ margin: 0 }}>{f.tagline}</p></div>
          </div>
        </div>}
        {tab === 'shipping' && <div className="card stack" style={{ maxWidth: 720 }}>
          <div className="grid-3">
            <Input label="Handling time (days)" type="number" min="0" value={f.handling} onChange={set('handling')} />
            <Input label="Delivery estimate shown" value={f.shipsIn} onChange={set('shipsIn')} />
            <Input label="Free shipping over ($)" type="number" min="0" value={f.freeOver} onChange={set('freeOver')} />
          </div>
          <Switch checked={f.vacation} onChange={x => setF({ ...f, vacation: x })} label="Vacation mode — pause new orders" />
        </div>}
        {tab === 'payouts' && <div className="card stack" style={{ maxWidth: 720 }}>
          <div className="row">{[['bank', 'Bank transfer'], ['paypal', 'PayPal']].map(([k, l]) => <label key={k} className={`opt-card ${f.payout === k ? 'on' : ''}`} style={{ flex: 1 }}><input type="radio" checked={f.payout === k} onChange={() => setF({ ...f, payout: k })} /><b>{l}</b></label>)}</div>
          {f.payout === 'bank' ? <>
            <Input label="Account holder" value={f.holder} onChange={set('holder')} />
            <p className="small" style={{ margin: 0 }}>Bank account on file: <b>•••• {f.bankLast4}</b></p>
            <div className="notice"><span>Bank details are collected and verified by your payout provider (e.g. Stripe Connect onboarding). Use its hosted form to change them.</span></div>
          </> : <Input label="PayPal email" type="email" value={f.paypal} onChange={set('paypal')} />}
        </div>}
        {tab === 'policies' && <div className="card stack" style={{ maxWidth: 720 }}>
          <Field label="Return policy"><textarea className="input" rows={5} value={f.returns} onChange={set('returns')} /></Field>
        </div>}
      </form>
    </DashboardLayout>
  );
}
