import { Link } from '@inertiajs/react';
import { useState } from 'react';
import AuthLayout from '@/Layouts/ShopSphere/AuthLayout';
import { Title } from '@/Layouts/ShopSphere/StoreLayout';
import { Input } from '@/Components/ShopSphere/ui';
import { url } from '@/ShopSphere/lib/routes';
import { register } from '@/ShopSphere/lib/actions';
import { cx } from '@/ShopSphere/lib/format';

const strength = pw => [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter(r => r.test(pw)).length;

export default function Register({ errors: serverErrors = {} }) {
  const [f, setF] = useState({ role: 'customer', name: '', email: '', password: '', password_confirmation: '', store: '', terms: false });
  const [errors, setErrors] = useState(serverErrors);
  const [busy, setBusy] = useState(false);
  const set = k => e => setF(x => ({ ...x, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const s = strength(f.password);
  const go = e => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email';
    if (f.password.length < 8) er.password = 'Use at least 8 characters';
    if (f.password !== f.password_confirmation) er.password_confirmation = 'Passwords don’t match';
    if (f.role === 'vendor' && !f.store.trim()) er.store = 'Enter your store name';
    if (!f.terms) er.terms = 'Please accept the terms';
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    register(f, { onError: x => { setErrors(x); setBusy(false); } });
  };
  return (
    <AuthLayout heading="Join thousands of shoppers and independent sellers.">
      <Title>Create account</Title>
      <h1 style={{ fontSize: 32 }}>Create your account</h1>
      <div className="seg" style={{ margin: '14px 0 20px', width: '100%' }} role="group" aria-label="Account type">
        {[['customer', 'I want to shop'], ['vendor', 'I want to sell']].map(([k, l]) => <button key={k} type="button" className={cx(f.role === k && 'on')} style={{ width: '50%', fontWeight: 600 }} onClick={() => setF({ ...f, role: k })}>{l}</button>)}
      </div>
      <form onSubmit={go} className="stack" noValidate>
        <Input label="Full name" autoComplete="name" value={f.name} onChange={set('name')} error={errors.name} />
        {f.role === 'vendor' && <Input label="Store name" value={f.store} onChange={set('store')} error={errors.store} />}
        <Input label="Email" type="email" autoComplete="email" value={f.email} onChange={set('email')} error={errors.email} />
        <div>
          <Input label="Password" type="password" autoComplete="new-password" value={f.password} onChange={set('password')} error={errors.password} />
          {f.password && <div className="row" style={{ gap: 4, marginTop: 8 }}>{[0, 1, 2, 3].map(i => <span key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < s ? ['var(--bad)', 'var(--warn)', 'var(--info)', 'var(--ok)'][s - 1] : 'var(--bg-sunk)' }} />)}<small className="muted" style={{ marginLeft: 8 }}>{['Weak', 'Weak', 'Fair', 'Good', 'Strong'][s]}</small></div>}
        </div>
        <Input label="Confirm password" type="password" autoComplete="new-password" value={f.password_confirmation} onChange={set('password_confirmation')} error={errors.password_confirmation} />
        <label className="check"><input type="checkbox" checked={f.terms} onChange={set('terms')} />I agree to the Terms and Privacy Policy</label>
        {errors.terms && <small className="err-text">{errors.terms}</small>}
        <button className="btn lg block" disabled={busy}>{busy ? 'Creating account…' : f.role === 'vendor' ? 'Create seller account' : 'Create account'}</button>
      </form>
      <p style={{ marginTop: 22 }}>Already have an account? <Link href={url.login()} className="link">Sign in</Link></p>
    </AuthLayout>
  );
}
