import { Link } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { Crumbs, Empty, Input } from '@/Components/ShopSphere/ui';
import { Summary } from './Cart';
import { shippingMethods, paymentMethods } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { useCart, placeOrder } from '@/ShopSphere/lib/actions';
import { money, cx, date } from '@/ShopSphere/lib/format';

const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Bangladesh', 'India', 'Germany', 'Australia'];

export default function Checkout({ errors: serverErrors = {} }) {
  const user = useUser();
  const saved = useStore(s => s.addresses);
  const def = saved.find(a => a.default) || saved[0];
  const [step, setStep] = useState(0);
  const [f, setF] = useState(() => ({
    email: user?.email || '', phone: def?.phone || '', firstName: (def?.name || user?.name || '').split(' ')[0] || '', lastName: (def?.name || user?.name || '').split(' ').slice(1).join(' '),
    address: def?.line1 || '', city: def?.city || '', state: def?.state || '', zip: def?.zip || '', country: def?.country || 'United States',
    shipping: 'standard', payment: 'card', notes: '', saveAddress: true, terms: false,
  }));
  const [errors, setErrors] = useState(serverErrors);
  const [busy, setBusy] = useState(false);
  const { lines, totals, coupon } = useCart({ shippingId: f.shipping, payment: f.payment });
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  if (!lines.length) return <><Title>Checkout</Title><div className="wrap"><Empty icon="bag" title="Nothing to check out yet" text="Add a few items to your cart first." action={<Link href={url.shop()} className="btn">Browse products</Link>} /></div></>;

  const validate = s => {
    const e = {};
    if (s === 0) {
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address';
      if (f.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone number for the courier';
      ['firstName', 'lastName', 'address', 'city', 'zip'].forEach(k => { if (!f[k].trim()) e[k] = 'Required'; });
    }
    if (s === 2 && !f.terms) e.terms = 'Please accept the terms to place your order';
    setErrors(e);
    return !Object.keys(e).length;
  };
  const next = () => { if (validate(step)) { setStep(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  const submit = () => { if (!validate(2)) return; setBusy(true); placeOrder(f, { onError: e => { setErrors(e); setBusy(false); } }); };
  const eta = m => date(new Date(Date.now() + ({ standard: 6, express: 2, pickup: 5 }[m]) * 86400000), { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <>
      <Title>Checkout</Title>
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <Crumbs items={[{ label: 'Cart', href: url.cart() }, { label: 'Checkout' }]} />
        <div className="steps">{['Address', 'Delivery', 'Payment'].map((s, i) => <div key={s} className={cx(i === step && 'on', i < step && 'done')}><span>{s}</span></div>)}</div>
        <div className="two-col">
          <div className="stack" style={{ gap: 20 }}>
            {step === 0 && <div className="card">
              <div className="card-h"><h3>Contact & shipping address</h3>{!user && <Link href={url.login(url.checkout())} className="link small">Have an account? Sign in</Link>}</div>
              {saved.length > 0 && <div className="row" style={{ marginBottom: 16 }}>{saved.map(a => <button key={a.id} type="button" className="chip" onClick={() => setF(x => ({ ...x, firstName: a.name.split(' ')[0], lastName: a.name.split(' ').slice(1).join(' '), phone: a.phone, address: a.line1, city: a.city, state: a.state, zip: a.zip, country: a.country }))}><Icon name="pin" size="sm" />{a.label}: {a.line1}</button>)}</div>}
              <div className="grid-2">
                <Input label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} />
                <Input label="Phone" type="tel" autoComplete="tel" value={f.phone} onChange={set('phone')} error={errors.phone} />
                <Input label="First name" autoComplete="given-name" value={f.firstName} onChange={set('firstName')} error={errors.firstName} />
                <Input label="Last name" autoComplete="family-name" value={f.lastName} onChange={set('lastName')} error={errors.lastName} />
              </div>
              <div className="stack" style={{ marginTop: 16 }}>
                <Input label="Street address" autoComplete="street-address" value={f.address} onChange={set('address')} error={errors.address} />
                <div className="grid-3">
                  <Input label="City" autoComplete="address-level2" value={f.city} onChange={set('city')} error={errors.city} />
                  <Input label="State / region" autoComplete="address-level1" value={f.state} onChange={set('state')} />
                  <Input label="Postal code" autoComplete="postal-code" value={f.zip} onChange={set('zip')} error={errors.zip} />
                </div>
                <label className="field"><span>Country</span><select className="input" value={f.country} onChange={set('country')}>{COUNTRIES.map(c => <option key={c}>{c}</option>)}</select></label>
                <label className="check"><input type="checkbox" checked={f.saveAddress} onChange={set('saveAddress')} />Save this address for next time</label>
              </div>
            </div>}

            {step === 1 && <div className="card">
              <h3>Delivery method</h3>
              <p className="muted small">Your order ships in {totals.groups.length} parcel{totals.groups.length > 1 ? 's' : ''} — one from each store. Rates are per parcel.</p>
              <div className="stack">
                {shippingMethods.map(m => {
                  const free = m.id === 'standard' && totals.subtotal >= 75;
                  return <label key={m.id} className={cx('opt-card', f.shipping === m.id && 'on')}>
                    <input type="radio" name="ship" checked={f.shipping === m.id} onChange={() => setF(x => ({ ...x, shipping: m.id }))} />
                    <span className="grow"><b>{m.name}</b><div className="muted small">{m.eta} · arrives by {eta(m.id)}</div></span>
                    <b>{free ? 'Free' : `${money(m.price)}${totals.groups.length > 1 ? ` × ${totals.groups.length}` : ''}`}</b>
                  </label>;
                })}
              </div>
              <div className="stack" style={{ marginTop: 20 }}>
                {totals.groups.map(g => <div key={g.vendor.id} className="row small" style={{ background: 'var(--bg-soft)', padding: 12, borderRadius: 10 }}><Icon name="box" size="sm" /><b>{g.vendor.name}</b><span className="muted">· {g.lines.length} item{g.lines.length > 1 ? 's' : ''} · ships from {g.vendor.city}</span></div>)}
              </div>
              <label className="field" style={{ marginTop: 16 }}><span>Delivery notes (optional)</span><textarea className="input" value={f.notes} onChange={set('notes')} placeholder="Gate code, safe place, preferred time…" /></label>
            </div>}

            {step === 2 && <>
              <div className="card">
                <h3>Payment</h3>
                <div className="stack">
                  {paymentMethods.map(m => <label key={m.id} className={cx('opt-card', f.payment === m.id && 'on')}>
                    <input type="radio" name="pay" checked={f.payment === m.id} onChange={() => setF(x => ({ ...x, payment: m.id }))} />
                    <span className="grow"><b>{m.name}</b><div className="muted small">{m.note}</div></span>
                    <Icon name={m.id === 'card' ? 'card' : m.id === 'wallet' ? 'wallet' : 'truck'} />
                  </label>)}
                </div>
                {f.payment === 'card' && <div className="notice" style={{ marginTop: 16 }}><Icon name="lock" size="sm" />Card details are entered in your payment provider’s secure field (e.g. Stripe Elements), mounted here in production. ShopSphere never stores card numbers.</div>}
              </div>
              <div className="card">
                <div className="card-h"><h3>Review</h3><button className="link small" onClick={() => setStep(0)}>Edit address</button></div>
                <p className="small" style={{ margin: 0 }}><b>{f.firstName} {f.lastName}</b> · {f.phone}<br />{f.address}, {f.city} {f.state} {f.zip}, {f.country}<br /><span className="muted">{shippingMethods.find(m => m.id === f.shipping).name} · confirmation to {f.email}</span></p>
                <hr className="divider" />
                <label className="check"><input type="checkbox" checked={f.terms} onChange={set('terms')} />I agree to the terms of sale and return policy</label>
                {errors.terms && <p className="err-text">{errors.terms}</p>}
              </div>
            </>}

            <div className="row between">
              {step > 0 ? <button className="btn ghost" onClick={() => setStep(step - 1)}><Icon name="arrowLeft" size="sm" />Back</button> : <Link href={url.cart()} className="btn ghost"><Icon name="arrowLeft" size="sm" />Back to cart</Link>}
              {step < 2 ? <button className="btn lg" onClick={next}>Continue<Icon name="arrowRight" size="sm" /></button>
                : <button className="btn lg" onClick={submit} disabled={busy}><Icon name="lock" size="sm" />{busy ? 'Placing order…' : `Place order · ${money(totals.total)}`}</button>}
            </div>
          </div>

          <Summary totals={totals} coupon={coupon}>
            <hr className="divider" />
            <div style={{ maxHeight: 280, overflowY: 'auto' }}>
              {lines.map(l => <div key={l.key} className="mini-item" style={{ gridTemplateColumns: '52px minmax(0,1fr) auto' }}>
                <span className="art" style={{ position: 'relative' }}><ProductArt product={l.product} label={false} /></span>
                <span className="small"><b>{l.product.name}</b><div className="muted">Qty {l.qty}{l.size ? ` · ${l.size}` : ''}</div></span>
                <span className="small">{money(l.lineTotal)}</span>
              </div>)}
            </div>
          </Summary>
        </div>
      </div>
    </>
  );
}
Checkout.layout = page => <StoreLayout>{page}</StoreLayout>;
