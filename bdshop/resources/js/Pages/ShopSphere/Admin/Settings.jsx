import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import { Input, Field, Switch, Tabs } from '@/Components/ShopSphere/ui';
import config from '@/ShopSphere/config';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { bump } from '@/ShopSphere/lib/store';

export default function AdminSettings() {
  const [tab, setTab] = useState('general');
  const [f, setF] = useState({ appName: config.appName, tagline: config.tagline, supportEmail: config.supportEmail, supportPhone: config.supportPhone, currency: config.currency.code, commission: Math.round(config.commissionRate * 100), tax: Math.round(config.taxRate * 100), freeShip: config.freeShippingThreshold, autoApproveProducts: false, autoApproveVendors: false, cod: true, wallets: true, maintenance: false, reviewsModeration: true });
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const save = () => submit('/admin/settings', f, () => {
    Object.assign(config, { appName: f.appName, tagline: f.tagline, supportEmail: f.supportEmail, supportPhone: f.supportPhone, commissionRate: Number(f.commission) / 100, taxRate: Number(f.tax) / 100, freeShippingThreshold: Number(f.freeShip) });
    bump(); toast('Settings saved');
  });
  return (
    <DashboardLayout role="admin" title="Settings" actions={<button className="btn" onClick={save}>Save settings</button>}>
      <Tabs tabs={[['general', 'General'], ['commerce', 'Commerce'], ['moderation', 'Moderation'], ['payments', 'Payments']]} value={tab} onChange={setTab} />
      <div className="card stack" style={{ maxWidth: 760 }}>
        {tab === 'general' && <>
          <Input label="Marketplace name" value={f.appName} onChange={set('appName')} />
          <Input label="Tagline" value={f.tagline} onChange={set('tagline')} />
          <div className="grid-2"><Input label="Support email" value={f.supportEmail} onChange={set('supportEmail')} /><Input label="Support phone" value={f.supportPhone} onChange={set('supportPhone')} /></div>
          <Switch checked={f.maintenance} onChange={v => setF({ ...f, maintenance: v })} label="Maintenance mode (storefront shows a holding page)" />
        </>}
        {tab === 'commerce' && <div className="grid-2">
          <Field label="Currency" hint="Set CURRENCY in .env for the backend too"><select className="input" value={f.currency} onChange={set('currency')}>{['USD', 'EUR', 'GBP', 'BDT', 'INR', 'AUD'].map(c => <option key={c}>{c}</option>)}</select></Field>
          <Input label="Default commission (%)" type="number" min="0" max="50" value={f.commission} onChange={set('commission')} />
          <Input label="Tax rate (%)" type="number" min="0" max="30" value={f.tax} onChange={set('tax')} />
          <Input label="Free shipping threshold" type="number" min="0" value={f.freeShip} onChange={set('freeShip')} />
        </div>}
        {tab === 'moderation' && <>
          <Switch checked={f.autoApproveVendors} onChange={v => setF({ ...f, autoApproveVendors: v })} label="Auto-approve new seller applications" />
          <Switch checked={f.autoApproveProducts} onChange={v => setF({ ...f, autoApproveProducts: v })} label="Publish new products without review" />
          <Switch checked={f.reviewsModeration} onChange={v => setF({ ...f, reviewsModeration: v })} label="Hold 1–2 star reviews for moderation" />
        </>}
        {tab === 'payments' && <>
          <div className="notice">Gateway keys live in your Laravel .env (e.g. STRIPE_KEY / STRIPE_SECRET) — never in the frontend.</div>
          <Switch checked={f.wallets} onChange={v => setF({ ...f, wallets: v })} label="Digital wallets (PayPal, Apple Pay, Google Pay)" />
          <Switch checked={f.cod} onChange={v => setF({ ...f, cod: v })} label="Cash on delivery" />
        </>}
      </div>
    </DashboardLayout>
  );
}
