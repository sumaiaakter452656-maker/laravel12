import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AuthLayout from '@/Layouts/ShopSphere/AuthLayout';
import { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Input } from '@/Components/ShopSphere/ui';
import { isDemo } from '@/ShopSphere/config';
import { url, parseQuery } from '@/ShopSphere/lib/routes';
import { login, DEMO_ACCOUNTS, toast } from '@/ShopSphere/lib/actions';

export default function Login({ errors: serverErrors = {}, status }) {
  const { url: cur } = usePage();
  const redirect = parseQuery(cur).redirect;
  const [f, setF] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState(serverErrors);
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const go = (data = f) => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = 'Enter the email you registered with';
    if (!data.password) e.password = 'Enter your password';
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    login(data, { redirect, onError: er => { setErrors(er); setBusy(false); } });
  };
  return (
    <AuthLayout>
      <Title>Sign in</Title>
      <h1 style={{ fontSize: 32 }}>Welcome back</h1>
      <p className="muted">Sign in to track orders, save favourites and check out faster.</p>
      {status && <div className="notice ok">{status}</div>}
      {isDemo() && (
        <div className="card flat" style={{ padding: 16, margin: '18px 0' }}>
          <b className="small">Demo accounts — any password works</b>
          <div className="stack" style={{ gap: 8, marginTop: 10 }}>
            {DEMO_ACCOUNTS.map(a => <button key={a.role} type="button" className="btn ghost sm block" style={{ justifyContent: 'space-between' }} onClick={() => { const d = { email: a.email, password: 'demo', remember: true }; setF(d); go(d); }}><span style={{ textTransform: 'capitalize' }}><Icon name={a.role === 'admin' ? 'shield' : a.role === 'vendor' ? 'store' : 'user'} size="sm" /> {a.role === 'vendor' ? 'Seller' : a.role}</span><span className="muted">{a.email}</span></button>)}
          </div>
        </div>
      )}
      <form onSubmit={e => { e.preventDefault(); go(); }} className="stack" noValidate>
        <Input label="Email" type="email" autoComplete="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} error={errors.email} />
        <div className="field">
          <div className="row between"><label className="lbl" htmlFor="pw">Password</label><Link href={url.forgot()} className="link small">Forgot password?</Link></div>
          <div className="rel"><input id="pw" className={`input ${errors.password ? 'err' : ''}`} type={show ? 'text' : 'password'} autoComplete="current-password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} style={{ paddingRight: 50 }} />
            <button type="button" className="icon-btn" style={{ position: 'absolute', right: 2, top: 1 }} onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}><Icon name="eye" size="sm" /></button></div>
          {errors.password && <small className="err-text">{errors.password}</small>}
        </div>
        <label className="check"><input type="checkbox" checked={f.remember} onChange={e => setF({ ...f, remember: e.target.checked })} />Keep me signed in</label>
        <button className="btn lg block" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <div className="or">or continue with</div>
      <div className="social">
        <button className="btn ghost" type="button" onClick={() => toast('Connect Laravel Socialite to enable Google sign-in', { type: 'err' })}><Icon name="google" size="sm" />Google</button>
        <button className="btn ghost" type="button" onClick={() => toast('Connect Laravel Socialite to enable Apple sign-in', { type: 'err' })}><Icon name="apple" size="sm" />Apple</button>
      </div>
      <p style={{ marginTop: 22 }}>New to ShopSphere? <Link href={url.register()} className="link">Create an account</Link></p>
    </AuthLayout>
  );
}
