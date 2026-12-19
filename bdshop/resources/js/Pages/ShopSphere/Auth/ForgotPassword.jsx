import { Link } from '@inertiajs/react';
import { useState } from 'react';
import AuthLayout from '@/Layouts/ShopSphere/AuthLayout';
import { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Input } from '@/Components/ShopSphere/ui';
import { url } from '@/ShopSphere/lib/routes';
import { submit } from '@/ShopSphere/lib/actions';

export default function ForgotPassword({ status }) {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(!!status);
  const [busy, setBusy] = useState(false);
  const go = e => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email');
    setErr(''); setBusy(true);
    submit('/forgot-password', { email }, () => { setBusy(false); setSent(true); }, { onError: x => { setErr(x.email); setBusy(false); } });
  };
  return (
    <AuthLayout>
      <Title>Reset password</Title>
      <h1 style={{ fontSize: 32 }}>Forgot your password?</h1>
      <p className="muted">Enter your email and we’ll send you a link to choose a new one.</p>
      {sent ? <div className="notice ok"><Icon name="mail" size="sm" />{status || `If an account exists for ${email}, a reset link is on its way.`}</div> : (
        <form onSubmit={go} className="stack" noValidate>
          <Input label="Email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} error={err} />
          <button className="btn lg block" disabled={busy}>{busy ? 'Sending…' : 'Email reset link'}</button>
        </form>
      )}
      <p style={{ marginTop: 22 }}><Link href={url.login()} className="link">← Back to sign in</Link></p>
    </AuthLayout>
  );
}
