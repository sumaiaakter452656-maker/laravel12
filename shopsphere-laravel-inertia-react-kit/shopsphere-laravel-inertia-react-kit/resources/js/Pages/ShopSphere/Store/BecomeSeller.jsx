import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Input } from '@/Components/ShopSphere/ui';
import { categories } from '@/ShopSphere/data/catalog';
import { vendorApplications } from '@/ShopSphere/data/ops';
import { submit, toast } from '@/ShopSphere/lib/actions';
import config from '@/ShopSphere/config';

export default function BecomeSeller() {
  const blank = { store: '', owner: '', email: '', phone: '', category: categories[0].name, city: '', website: '', about: '', agree: false };
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const send = e => {
    e.preventDefault();
    const er = {};
    if (f.store.trim().length < 2) er.store = 'Store name is required';
    if (!f.owner.trim()) er.owner = 'Your name is required';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email';
    if (!f.city.trim()) er.city = 'Where do you ship from?';
    if (!f.agree) er.agree = 'Please accept the seller agreement';
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    submit('/sell', f, () => {
      vendorApplications.unshift({ id: Date.now(), name: f.store, owner: f.owner, email: f.email, category: f.category, city: f.city, submitted: new Date().toISOString(), status: 'review', docs: 0 });
      setBusy(false); setDone(true); setF(blank); toast('Application submitted');
    });
  };
  return (
    <>
      <Title>Sell on ShopSphere</Title>
      <section className="hero"><div className="wrap hero-grid" style={{ minHeight: 380 }}>
        <div>
          <span className="tag"><Icon name="store" size="sm" />For sellers</span>
          <h1>Your shop, in front of every shopper.</h1>
          <p className="lead">List products in minutes, ship on your schedule and get paid every two weeks. No monthly fees — just {Math.round(config.commissionRate * 100)}% when you make a sale.</p>
        </div>
        <div className="stack">
          {[['tag', 'Simple listings', 'Variants, stock and pricing in one form.'], ['chart', 'Real-time dashboard', 'Sales, orders and payouts at a glance.'], ['wallet', 'Fast payouts', 'Bank transfer or PayPal, every 14 days.'], ['users', 'Built-in audience', 'Followers, deals and search placement.']].map(([i, t, s]) => (
            <div key={t} className="row" style={{ background: 'rgba(255,255,255,.08)', padding: 16, borderRadius: 14 }}><span className="ic" style={{ width: 42, height: 42, borderRadius: 10, background: '#fff', color: 'var(--brand)', display: 'grid', placeItems: 'center' }}><Icon name={i} /></span><span><b style={{ color: '#fff' }}>{t}</b><div style={{ color: '#c9d2ff', fontSize: 14 }}>{s}</div></span></div>
          ))}
        </div>
      </div></section>
      <div className="wrap section">
        <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)' }}>
          <form className="card" onSubmit={send} noValidate>
            <h2>Apply to open a store</h2>
            <p className="muted">Applications are reviewed by our team, usually within 2 business days.</p>
            {done && <div className="notice ok" style={{ marginBottom: 16 }}><Icon name="check" size="sm" />Thanks! Your application is in review. We’ll email you the next steps.</div>}
            <div className="grid-2">
              <Input label="Store name" value={f.store} onChange={set('store')} error={errors.store} />
              <Input label="Your full name" value={f.owner} onChange={set('owner')} error={errors.owner} autoComplete="name" />
              <Input label="Business email" type="email" value={f.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <Input label="Phone" type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" />
              <label className="field"><span>Main category</span><select className="input" value={f.category} onChange={set('category')}>{categories.map(c => <option key={c.slug}>{c.name}</option>)}</select></label>
              <Input label="Ships from (city, country)" value={f.city} onChange={set('city')} error={errors.city} />
            </div>
            <div className="stack" style={{ marginTop: 16 }}>
              <Input label="Website or social link (optional)" value={f.website} onChange={set('website')} placeholder="https://" />
              <label className="field"><span>Tell us about your products</span><textarea className="input" value={f.about} onChange={set('about')} /></label>
              <label className="check"><input type="checkbox" checked={f.agree} onChange={set('agree')} />I agree to the seller agreement and commission terms</label>
              {errors.agree && <span className="err-text">{errors.agree}</span>}
              <button className="btn lg" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button>
            </div>
          </form>
          <div className="stack">
            <div className="card"><h3>Fees at a glance</h3>
              <div className="kv"><span>Monthly fee</span><b>None</b></div>
              <div className="kv"><span>Listing fee</span><b>None</b></div>
              <div className="kv"><span>Commission per sale</span><b>{Math.round(config.commissionRate * 100)}%</b></div>
              <div className="kv"><span>Payouts</span><b>Every 14 days</b></div>
            </div>
            <div className="card flat"><h4>What you’ll need</h4><ul className="small" style={{ margin: 0, paddingLeft: 18 }}><li>A business or personal ID for verification</li><li>Bank or PayPal details for payouts</li><li>Photos and prices for at least 3 products</li></ul></div>
          </div>
        </div>
      </div>
    </>
  );
}
BecomeSeller.layout = page => <StoreLayout>{page}</StoreLayout>;
